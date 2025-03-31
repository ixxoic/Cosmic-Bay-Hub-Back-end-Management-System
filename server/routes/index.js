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

  //获取评论
  app.post('/comment', (req, res) => {
    //强制必须带token来验证
    if (typeof (req.body.token) != undefined) {
      serve.getComment(req, res)
    } else {
      res.send({
        code: 300
      })
    }
  })
}