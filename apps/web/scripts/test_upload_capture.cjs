const http = require('http');
const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');

async function main() {
  const defaultDir = path.resolve(__dirname, '../../../../scratch/captures');
  const outPath = path.join(defaultDir, 'booklet_pdf_uploaded_verified.png');
  const samplePdf = path.resolve(__dirname, '../public/assets/showcase/sample_music.pdf');
  
  // Create dummy pdf if not exists
  let testFile = samplePdf;
  if (!fs.existsSync(samplePdf)) {
    testFile = path.join(__dirname, 'test_dummy.pdf');
    fs.writeFileSync(testFile, '%PDF-1.4\n1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] >>\nendobj\nxref\n0 4\n0000000000 65535 f \n0000000009 00000 n \n0000000058 00000 n \n0000000115 00000 n \ntrailer\n<< /Size 4 /Root 1 0 R >>\nstartxref\n190\n%%EOF');
  }

  const url = 'http://localhost:1351/?tool=booklet-pdf';
  console.log('Launching Edge for upload test:', url);
  const edgePath = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
  const edge = spawn(edgePath, [
    '--headless=new',
    '--remote-debugging-port=9226',
    '--disable-gpu',
    '--window-size=1920,1600',
    url
  ]);

  await new Promise(r => setTimeout(r, 4500));

  http.get('http://127.0.0.1:9226/json', (res) => {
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
          ws.send(JSON.stringify({ id: 1, method: 'DOM.enable' }));
          ws.send(JSON.stringify({ id: 2, method: 'Page.enable' }));

          // Upload file via DOM.setFileInputFiles
          setTimeout(() => {
            ws.send(JSON.stringify({
              id: 3,
              method: 'Runtime.evaluate',
              params: {
                expression: 'document.querySelector("input[type=file]") !== null'
              }
            }));
          }, 1000);

          ws.onmessage = async (evt) => {
            const msg = JSON.parse(evt.data);
            if (msg.id === 3 && msg.result && msg.result.result && msg.result.result.value) {
              // Found input[type=file], find its node
              ws.send(JSON.stringify({
                id: 4,
                method: 'DOM.getDocument'
              }));
            }
            if (msg.id === 4) {
              ws.send(JSON.stringify({
                id: 5,
                method: 'DOM.querySelector',
                params: {
                  nodeId: msg.result.root.nodeId,
                  selector: 'input[type=file]'
                }
              }));
            }
            if (msg.id === 5) {
              ws.send(JSON.stringify({
                id: 6,
                method: 'DOM.setFileInputFiles',
                params: {
                  files: [testFile],
                  nodeId: msg.result.nodeId
                }
              }));
              
              // Wait 3s after file upload for UI to transition
              setTimeout(() => {
                ws.send(JSON.stringify({
                  id: 7,
                  method: 'Page.captureScreenshot',
                  params: { format: 'png', captureBeyondViewport: true }
                }));
              }, 3000);
            }
            if (msg.id === 7 && msg.result && msg.result.data) {
              const buffer = Buffer.from(msg.result.data, 'base64');
              fs.writeFileSync(outPath, buffer);
              console.log('Uploaded screenshot saved successfully to:', outPath);
              ws.close();
              edge.kill();
              process.exit(0);
            }
          };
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
