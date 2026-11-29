const http = require('http');
const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');

async function main() {
  const url = 'http://localhost:1351/?tool=booklet-pdf';
  const edgePath = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
  const edge = spawn(edgePath, [
    '--headless=new',
    '--remote-debugging-port=9230',
    '--disable-gpu',
    '--window-size=1920,1200',
    url
  ]);

  await new Promise(r => setTimeout(r, 4500));

  http.get('http://127.0.0.1:9230/json', (res) => {
    let data = '';
    res.on('data', chunk => data += chunk);
    res.on('end', async () => {
      const pages = JSON.parse(data);
      const target = pages.find(p => p.type === 'page');
      const ws = new WebSocket(target.webSocketDebuggerUrl);

      ws.onopen = async () => {
        ws.send(JSON.stringify({ id: 1, method: 'Runtime.enable' }));

        // Simulate natural scroll events via wheel or dispatchEvent
        setTimeout(() => {
          ws.send(JSON.stringify({
            id: 2,
            method: 'Runtime.evaluate',
            params: {
              expression: `
                const el = document.getElementById("main-content");
                // Scroll down in steps
                el.scrollTop = 500;
                el.dispatchEvent(new Event('scroll'));
                el.scrollTop = 900;
                el.dispatchEvent(new Event('scroll'));
                // Now scroll UP in steps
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

        // Check after 600ms
        setTimeout(() => {
          ws.send(JSON.stringify({
            id: 3,
            method: 'Runtime.evaluate',
            params: {
              expression: `
                (function() {
                  const bar = document.querySelector('[class*="fixed left-0 right-0 z-50"]');
                  return bar ? bar.innerText : "STILL_NOT_FOUND";
                })()
              `,
              returnByValue: true
            }
          }));
        }, 2000);

        ws.onmessage = async (evt) => {
          const msg = JSON.parse(evt.data);
          if (msg.id === 3) {
            console.log('Dispatch Test Result:', JSON.stringify(msg.result.result.value, null, 2));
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
