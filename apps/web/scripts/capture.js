const http = require('http');
const fs = require('fs');
const { spawn } = require('child_process');

async function main() {
  const url = process.argv[2] || 'http://localhost:1351/image/noise-removal';
  const outPath = process.argv[3] || 'noise_removal_verified.png';

  console.log('Launching Edge for URL:', url);
  const edgePath = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
  const edge = spawn(edgePath, [
    '--headless=new',
    '--remote-debugging-port=9223',
    '--disable-gpu',
    '--window-size=1920,1200',
    url
  ]);

  // Wait 2.5s for page to render
  await new Promise(r => setTimeout(r, 2500));

  // Get WebSocket debugger URL
  http.get('http://127.0.0.1:9223/json', (res) => {
    let data = '';
    res.on('data', chunk => data += chunk);
    res.on('end', async () => {
      try {
        const pages = JSON.parse(data);
        const target = pages.find(p => p.type === 'page');
        if (!target) {
          console.error('No page target found');
          edge.kill();
          return;
        }

        const ws = new WebSocket(target.webSocketDebuggerUrl);
        ws.onopen = () => {
          // Scroll down to showcase
          ws.send(JSON.stringify({
            id: 1,
            method: 'Runtime.evaluate',
            params: {
              expression: 'window.scrollTo(0, 480);'
            }
          }));

          setTimeout(() => {
            ws.send(JSON.stringify({
              id: 2,
              method: 'Page.captureScreenshot',
              params: { format: 'png' }
            }));
          }, 800);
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
