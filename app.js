const http = require('node:http');
const { version } = require('./package.json');
const port = Number(process.env.PORT || 8080);
const server = http.createServer((req, res) => {
  const path = new URL(req.url, 'http://localhost').pathname;
  res.setHeader('Cache-Control', 'no-store');
  if (path === '/health' || path === '/version') {
    res.setHeader('Content-Type', 'application/json');
    return res.end(JSON.stringify(path === '/health' ? {status:'ok',version} : {version}));
  }
  if (path !== '/') { res.statusCode = 404; return res.end('Not found'); }
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.end(`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>AWS DevOps Lab</title><style>*{box-sizing:border-box}body{margin:0;background:#101c2d;color:#edf3fa;font:16px system-ui,sans-serif}main{max-width:850px;margin:70px auto;padding:24px}h1{font-size:clamp(32px,6vw,54px);margin:14px 0}p{color:#b9c9dc;line-height:1.6}.tag{color:#75e6aa}section{display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:16px;margin:30px 0}article{background:#1c2c40;border:1px solid #35475c;border-radius:12px;padding:22px}small{color:#b9c9dc}strong{display:block;font-size:24px;margin-top:10px}a{color:#ffb65c}footer{border-top:1px solid #35475c;padding-top:20px}</style></head><body><main><div class="tag">● APPLICATION ONLINE</div><h1>AWS DevOps Lab 1</h1><p>Node.js application running on Elastic Beanstalk. Use the release version to verify updates delivered through your CI/CD pipeline.</p><section><article><small>Release version</small><strong>v${version}</strong></article><article><small>Runtime</small><strong>Node.js</strong></article><article><small>Deployment target</small><strong>Elastic Beanstalk</strong></article></section><p>GitHub → AWS CodePipeline → Elastic Beanstalk</p><footer><a href="/health">Health endpoint</a> &middot; <a href="/version">Version endpoint</a></footer></main></body></html>`);
});
server.listen(port, '0.0.0.0', () => console.log(`DevOps Lab v${version} listening on ${port}`));
