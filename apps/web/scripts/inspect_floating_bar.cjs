const http = require('http');
const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');

async function main() {
  const url = 'http://localhost:1351/?tool=booklet-pdf';
  const edgePath = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
  const edge = spawn(edgePath, [
    '--headless=new',
    '--remote-debugging-port=9229',
    '--disable-gpu',
    '--window-size=1920,1200',
    url
  ]);

  await new Promise(r => setTimeout(r, 4500));

  http.get('http://127.0.0.1:9229/json', (res) => {
    let data = '';
    res.on('data', chunk => data += chunk);
    res.on('end', async () => {
      const pages = JSON.parse(data);
      const target = pages.find(p => p.type === 'page');
      const ws = new WebSocket(target.webSocketDebuggerUrl);

      ws.onopen = async () => {
        ws.send(JSON.stringify({ id: 1, method: 'Runtime.enable' }));

        // Scroll down then up
        setTimeout(() => {
          ws.send(JSON.stringify({
            id: 2,
            method: 'Runtime.evaluate',
            params: {
              expression: `
                const el = document.getElementById("main-content");
                el.scrollTop = 900;
              `
            }
          }));
        }, 1000);

        setTimeout(() => {
          ws.send(JSON.stringify({
            id: 3,
            method: 'Runtime.evaluate',
            params: {
              expression: `
                const el = document.getElementById("main-content");
                el.scrollTop = 800;
              `
            }
          }));
        }, 2000);

        setTimeout(() => {
          ws.send(JSON.stringify({
            id: 4,
            method: 'Runtime.evaluate',
            params: {
              expression: `
                (function() {
                  const bar = document.querySelector('[class*="fixed left-0 right-0 z-50"]');
                  if (!bar) return { error: "No bar found in DOM" };
                  const rect = bar.getBoundingClientRect();
                  const style = window.getComputedStyle(bar);
                  const child = bar.firstElementChild ? bar.firstElementChild.getBoundingClientRect() : null;
                  return {
                    text: bar.innerText,
                    rect: { top: rect.top, left: rect.left, width: rect.width, height: rect.height },
                    childRect: child ? { top: child.top, left: child.left, width: child.width, height: child.height } : null,
                    opacity: style.opacity,
                    display: style.display,
                    visibility: style.visibility,
                    zIndex: style.zIndex,
                    top: style.top
                  };
                })()
              `,
              returnByValue: true
            }
          }));
        }, 3000);

        ws.onmessage = async (evt) => {
          const msg = JSON.parse(evt.data);
          if (msg.id === 4) {
            console.log('Result:', JSON.stringify(msg.result.result.value, null, 2));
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
