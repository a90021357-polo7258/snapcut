const http = require('http');
const { spawn } = require('child_process');

async function check() {
  const edge = spawn('C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe', [
    '--headless=new',
    '--remote-debugging-port=9224',
    '--disable-gpu',
    'http://localhost:1351/image/noise-removal'
  ]);
  // Wait 5.0s for React SPA to fully download and render
  await new Promise(r => setTimeout(r, 5000));
  http.get('http://127.0.0.1:9224/json', (res) => {
    let d = '';
    res.on('data', c => d += c);
    res.on('end', () => {
      const p = JSON.parse(d).find(x => x.type === 'page');
      if (!p) {
        console.error('No page found');
        edge.kill();
        process.exit(1);
      }
      const ws = new WebSocket(p.webSocketDebuggerUrl);
      ws.onopen = () => {
        ws.send(JSON.stringify({
          id: 1,
          method: 'Runtime.evaluate',
          params: {
            expression: `(() => {
              const slider = document.querySelector('.cursor-col-resize');
              const h2s = Array.from(document.querySelectorAll('h2')).map(x => x.innerText);
              let sliderRect = null;
              if (slider) {
                const r = slider.getBoundingClientRect();
                sliderRect = { top: r.top, left: r.left, width: r.width, height: r.height };
              }
              return JSON.stringify({
                title: document.title,
                url: window.location.href,
                h2s,
                hasSlider: !!slider,
                sliderRect,
                scrollY: window.scrollY
              });
            })()`
          }
        }));
      };
      ws.onmessage = (e) => {
        const msg = JSON.parse(e.data);
        if (msg.id === 1) {
          console.log('DOM info:', JSON.parse(msg.result.result.value));
          ws.close();
          edge.kill();
          process.exit(0);
        }
      };
    });
  });
}
check();
