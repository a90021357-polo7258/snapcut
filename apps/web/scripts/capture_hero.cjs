const http = require('http');
const fs = require('fs');
const { spawn } = require('child_process');
const path = require('path');

async function main() {
  const outPath = path.resolve(__dirname, '../../../../scratch/captures/barcode_generate_hero_verified.png');
  const edgePath = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
  const edge = spawn(edgePath, [
    '--headless=new',
    '--remote-debugging-port=9231',
    '--disable-gpu',
    '--window-size=1920,1200',
    'http://localhost:1351/image/barcode-generate'
  ]);

  await new Promise(r => setTimeout(r, 4500));

  http.get('http://127.0.0.1:9231/json', (res) => {
    let data = '';
    res.on('data', chunk => data += chunk);
    res.on('end', async () => {
      try {
        const pages = JSON.parse(data);
        const target = pages.find(p => p.type === 'page');
        const ws = new WebSocket(target.webSocketDebuggerUrl);
        ws.onopen = async () => {
          ws.send(JSON.stringify({ id: 10, method: 'Runtime.enable' }));

          // Scroll to top
          ws.send(JSON.stringify({
            id: 1,
            method: 'Runtime.evaluate',
            params: {
              expression: `(() => {
                window.scrollTo(0, 0);
                const scroller = document.querySelector('#main-content') || document.querySelector('#main-scroller');
                if (scroller) scroller.scrollTop = 0;
              })()`
            }
          }));

          setTimeout(() => {
            ws.send(JSON.stringify({
              id: 2,
              method: 'Page.captureScreenshot',
              params: { format: 'png' }
            }));
          }, 1500);
        };

        ws.onmessage = (event) => {
          const msg = JSON.parse(event.data);
          if (msg.id === 2 && msg.result && msg.result.data) {
            const buf = Buffer.from(msg.result.data, 'base64');
            fs.writeFileSync(outPath, buf);
            console.log('Saved hero screenshot to:', outPath);
            ws.close();
            edge.kill();
            process.exit(0);
          }
        };
      } catch (e) {
        console.error(e);
        edge.kill();
        process.exit(1);
      }
    });
  });
}

main();
