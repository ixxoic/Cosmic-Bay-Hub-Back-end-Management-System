const serve = require('../controllers/serve')

module.exports = function (app) {
  app.get('/', (req, res) => {
    res.send('后端我来啦!')
  })

  //验证是否注册
  app.post('/isRegister', (req, res) => {
    serve.isRegister(req, res);
  })

  //管理员注册
  app.post('/register', (req, res) => {
    serve.insertUser(req, res)
  })

}