const PROXY_CONFIG = [
  {
    context: ['/api'],
    target: 'https://api-spring-nsa3.onrender.com',
    secure: true,
    changeOrigin: true,
    logLevel: 'debug',
  }
];

module.exports = PROXY_CONFIG;

