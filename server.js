// PeerJS signaling server for the game. Run: npm install && node server.js
const { PeerServer } = require('peer');
const port = +process.env.PORT || 9000;
PeerServer({
  port, path: '/', allow_discovery: false, proxied: !!process.env.PROXIED,
  corsOptions: { origin: true }, alive_timeout: 60000, concurrent_limit: 500
}, () => console.log('PeerJS server listening on port ' + port));
