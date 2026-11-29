const http = require('http');
const fs = require('fs');
const { spawn } = require('child_process');

const path = require('path');

async function main() {
  const defaultDir = path.resolve(__dirname, '../../../../scratch/captures');
  if (!fs.existsSync(defaultDir)) {
    fs.mkdirSync(defaultDir, { recursive: true });
  }

  const url = process.argv[2] || 'http://localhost:1351/image/noise-removal';
  let outPath = process.argv[3] || 'noise_removal_verified.png';
  if (!path.isAbsolute(outPath)) {
    outPath = path.join(defaultDir, outPath);
  }

  console.log('Launching Edge for URL:', url);
  const edgePath = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
  const edge = spawn(edgePath, [
    '--headless=new',
    '--remote-debugging-port=9225',
    '--disable-gpu',
    '--window-size=1920,1200',
    url
  ]);

  // Wait 4.5s for React SPA to fully download and render
  await new Promise(r => setTimeout(r, 4500));

  http.get('http://127.0.0.1:9225/json', (res) => {
    let data = '';
    res.on('data', chunk => data += chunk);
    res.on('end', async () => {
      try {
        const pages = JSON.parse(data);
        const target = pages.find(p => p.type === 'page');
        if (!target) {
          console.error('No page target found');
          edge.kill();
          process.exit(1);
          return;
        }

        const ws = new WebSocket(target.webSocketDebuggerUrl);
        ws.onopen = async () => {
          ws.send(JSON.stringify({ id: 10, method: 'Runtime.enable' }));
          
          // Poll for .cursor-col-resize up to 15 seconds
          const checkReady = () => {
            return new Promise((resolve) => {
              let attempts = 0;
              const interval = setInterval(() => {
                attempts++;
                const reqId = 100 + attempts;
                const onMsg = (event) => {
                  const msg = JSON.parse(event.data);
                  if (msg.id === reqId && msg.result && msg.result.result) {
                    if (msg.result.result.value === true || attempts >= 30) {
                      clearInterval(interval);
                      ws.removeEventListener('message', onMsg);
                      resolve();
                    }
                  }
                };
                ws.addEventListener('message', onMsg);
                ws.send(JSON.stringify({
                  id: reqId,
                  method: 'Runtime.evaluate',
                  params: {
                    expression: '!!document.querySelector(".cursor-col-resize")',
                    returnByValue: true
                  }
                }));
              }, 500);
            });
          };

          await checkReady();

          // Scroll showcase into view
          ws.send(JSON.stringify({
            id: 1,
            method: 'Runtime.evaluate',
            params: {
              expression: `(() => {
                const el = document.querySelector('.cursor-col-resize');
                if (el) el.scrollIntoView({ behavior: 'instant', block: 'center' });
                else window.scrollTo(0, 1100);
              })()`
            }
          }));

          // Wait 1.5s for sweep animation and images to settle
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
            console.log('Screenshot saved successfully to:', outPath, 'size:', buf.length);
            ws.close();
            edge.kill();
            process.exit(0);
          }
        };
      } catch (err) {
        console.error('Error:', err);
        edge.kill();
        process.exit(1);
      }
    });
  }).on('error', (e) => {
    console.error('HTTP Error:', e);
    edge.kill();
    process.exit(1);
  });
}

main();
