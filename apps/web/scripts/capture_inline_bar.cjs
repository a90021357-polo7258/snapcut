const http = require('http');
const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');

async function main() {
  const defaultDir = path.resolve(__dirname, '../../../../scratch/captures');
  const outPath = path.join(defaultDir, 'inline_floating_bar_captured.png');
  const url = 'http://localhost:1351/?tool=booklet-pdf';

  const edgePath = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
  const edge = spawn(edgePath, [
    '--headless=new',
    '--remote-debugging-port=9231',
    '--disable-gpu',
    '--window-size=1920,1200',
    url
  ]);

  await new Promise(r => setTimeout(r, 4500));

  http.get('http://127.0.0.1:9231/json', (res) => {
    let data = '';
    res.on('data', chunk => data += chunk);
    res.on('end', async () => {
      const pages = JSON.parse(data);
      const target = pages.find(p => p.type === 'page');
      const ws = new WebSocket(target.webSocketDebuggerUrl);

      ws.onopen = async () => {
        ws.send(JSON.stringify({ id: 1, method: 'Runtime.enable' }));

        setTimeout(() => {
          ws.send(JSON.stringify({
            id: 2,
            method: 'Runtime.evaluate',
            params: {
              expression: `
                const el = document.getElementById("main-content");
                el.scrollTop = 500;
                el.dispatchEvent(new Event('scroll'));
                el.scrollTop = 900;
                el.dispatchEvent(new Event('scroll'));
                el.scrollTop = 880;
                el.dispatchEvent(new Event('scroll'));
                el.scrollTop = 850;
                el.dispatchEvent(new Event('scroll'));
                el.scrollTop = 800;
                el.dispatchEvent(new Event('scroll'));
              `
            }
          }));
        }, 1000);

        setTimeout(() => {
          ws.send(JSON.stringify({
            id: 3,
            method: 'Page.captureScreenshot',
            params: { format: 'png' }
          }));
        }, 2200);

        ws.onmessage = async (evt) => {
          const msg = JSON.parse(evt.data);
          if (msg.id === 3 && msg.result && msg.result.data) {
            const buffer = Buffer.from(msg.result.data, 'base64');
            fs.writeFileSync(outPath, buffer);
            console.log('Saved to:', outPath);
            ws.close();
            edge.kill();
            process.exit(0);
          }
        };
      };
    });
  });
}

main();
