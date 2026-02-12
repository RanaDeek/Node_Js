
//export HTTP_PROXY = http://proxy.company.com:8080
//export HTTPS_PROXY =http://proxy.company.com:8008
//export NO_PROXY = localhost,127.0.0.1,.company.com

//export NODE_USE_ENV_PROXY=1

//node --use-env-proxy app.js

//global CA 

const https = require('node:https');
const tls = require('node:tls');
const currentCerts = tls.getCACertificates('default');
const systemCerts = tls.getCACertificates('system');
tls.setDefaultCACertificates([...currentCerts, ...systemCerts]);

// Subsequent requests use system certificates during verification.
https.get('https://internal.company.com', res => {
  /* ... */
});
fetch('https://internal.company.com').then(res => {
  /* ... */
});
