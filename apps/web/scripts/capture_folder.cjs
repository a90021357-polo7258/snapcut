const http = require('http');
const fs = require('fs');
const { spawn } = require('child_process');
const path = require('path');

async function main() {
  const defaultDir = path.resolve(__dirname, '../../../../scratch/captures');
  if (!fs.existsSync(defaultDir)) {
    fs.mkdirSync(defaultDir, { recursive: true });
  }

  const url = process.argv[2] || 'http://localhost:1351/image/info';
  let outPath = process.argv[3] || 'info_folder_verified.png';
  if (!path.isAbsolute(outPath)) {
    outPath = path.join(defaultDir, outPath);
  }

  console.log('Launching Edge for URL:', url);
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
          console.error('No page target found');
          edge.kill();
          process.exit(1);
          return;
        }

        const ws = new WebSocket(target.webSocketDebuggerUrl);
        ws.onopen = async () => {
          ws.send(JSON.stringify({ id: 10, method: 'Runtime.enable' }));

          // Scroll to HumbleopsComSection_06
          ws.send(JSON.stringify({
            id: 1,
            method: 'Runtime.evaluate',
            params: {
              expression: `(() => {
                const el = document.querySelector('[data-module-id="humbleopscomsection_06"]') || document.querySelector('#card-0');
                if (el) el.scrollIntoView({ behavior: 'instant', block: 'start' });
              })()`
            }
          }));

          // Wait 2s for layout and sticky positioning to settle
          setTimeout(() => {
            ws.send(JSON.stringify({
              id: 2,
              method: 'Page.captureScreenshot',
              params: { format: 'png' }
            }));
          }, 2000);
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
