const target = process.env.API_TARGET || 'http://localhost:5075';

console.log(`[web proxy] /api -> ${target}`);

module.exports = {
  '/api': {
    target,
    secure: false,
    changeOrigin: true,
    logLevel: 'debug'
  }
};
