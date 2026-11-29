const http = require('http');
const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');

async function main() {
  const defaultDir = path.resolve(__dirname, '../../../../scratch/captures');
  const outPath = path.join(defaultDir, 'floating_bar_verified.png');
  const url = 'http://localhost:1351/image/sprite-sheet';

  console.log('Launching Edge for floating bar test:', url);
  const edgePath = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
  const edge = spawn(edgePath, [
    '--headless=new',
    '--remote-debugging-port=9227',
    '--disable-gpu',
    '--window-size=1920,1200',
    url
  ]);

  await new Promise(r => setTimeout(r, 4500));

  http.get('http://127.0.0.1:9227/json', (res) => {
    let data = '';
    res.on('data', chunk => data += chunk);
    res.on('end', async () => {
      try {
        const pages = JSON.parse(data);
        const target = pages.find(p => p.type === 'page');
        if (!target) {
          edge.kill();
          process.exit(1);
          return;
        }

        const ws = new WebSocket(target.webSocketDebuggerUrl);
        ws.onopen = async () => {
          ws.send(JSON.stringify({ id: 1, method: 'Runtime.enable' }));

          // Step 1: Scroll down on main-content past 600px
          setTimeout(() => {
            ws.send(JSON.stringify({
              id: 2,
              method: 'Runtime.evaluate',
              params: {
                expression: 'document.getElementById("main-content").scrollTo({ top: 800, behavior: "instant" })'
              }
            }));
          }, 1000);

          // Step 2: Scroll slightly UP (e.g. from 800 to 750) to trigger reverse scroll detection
          setTimeout(() => {
            ws.send(JSON.stringify({
              id: 3,
              method: 'Runtime.evaluate',
              params: {
                expression: 'document.getElementById("main-content").scrollTo({ top: 720, behavior: "instant" })'
              }
            }));
          }, 2000);

          // Step 3: Wait 800ms for spring animation, then check visibility of floating bar
          setTimeout(() => {
            ws.send(JSON.stringify({
              id: 4,
              method: 'Runtime.evaluate',
              params: {
                expression: `
                  (function() {
                    const el = document.querySelector('[class*="fixed left-0 right-0"]');
                    return el ? el.innerText : "NOT_FOUND";
                  })()
                `
              }
            }));
          }, 2800);

          ws.onmessage = async (evt) => {
            const msg = JSON.parse(evt.data);
            if (msg.id === 4) {
              console.log('Floating Bar detected:', msg.result.result.value);
              // Capture screenshot
              ws.send(JSON.stringify({
                id: 5,
                method: 'Page.captureScreenshot',
                params: { format: 'png' }
              }));
            }
            if (msg.id === 5 && msg.result && msg.result.data) {
              const buffer = Buffer.from(msg.result.data, 'base64');
              fs.writeFileSync(outPath, buffer);
              console.log('Screenshot saved to:', outPath);
              ws.close();
              edge.kill();
              process.exit(0);
            }
          };
        };
      } catch (e) {
        edge.kill();
        process.exit(1);
      }
    });
  });
}

main();
