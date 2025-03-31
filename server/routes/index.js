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

  //获取私信
  app.post('/message', (req, res) => {
    if (typeof (req.body.token) != undefined) {
      serve.getMessage(req, res)
    } else {
      res.send({
        code: 300
      })
    }
  })

  //获取文章
  app.post('/article', (req, res) => {
    if (typeof (req.body.token) != undefined) {
      serve.getArticle(req, res)
    } else {
      res.send({
        code: 300
      })
    }
  })

  //修改文章发布状态
  app.post('/changeArticleState', (req, res) => {
    if (typeof (req.body.token) != undefined) {
      serve.changeArticleState(req, res)
    } else {
      res.send({
        code: 300
      })
    }
  })

  //文章删除
  app.post('/deleteArticle', (req, res) => {
    if (typeof (req.body.token) != undefined) {
      serve.deleteArticle(req, res)
    } else {
      res.send({
        code: 300
      })
    }
  })

  //查询文章不同状态条数
  app.post('/articleStateCount', (req, res) => {
    if (typeof (req.body.token) != undefined) {
      serve.articleStateCount(req, res)
    } else {
      res.send({
        code: 300
      })
    }
  })

  //查找获取分组
  app.post('/subset', (req, res) => {
    if (typeof (req.body.token) != undefined) {
      serve.subset(req, res)
    } else {
      res.send({
        code: 300
      })
    }
  })

  //新建分组
  app.post('/addSubset', (req, res) => {
    if (typeof (req.body.token) != undefined) {
      serve.addSubset(req, res)
    } else {
      res.send({
        code: 300
      })
    }
  })

  //修改分组名称
  app.post('/updateSubset', (req, res) => {
    if (typeof (req.body.token) != undefined) {
      serve.updateSubset(req, res)
    } else {
      res.send({
        code: 300
      })
    }
  })

  //删除分组
  app.post('/deleteSubset', (req, res) => {
    if (typeof (req.body.token) != undefined) {
      serve.deleteSubset(req, res)
    } else {
      res.send({
        code: 300
      })
    }
  })

  //查询获取标签
  app.post('/label', (req, res) => {
    if (typeof (req.body.token) != undefined) {
      serve.getLabel(req, res)
    } else {
      res.send({
        code: 300
      })
    }
  })

  //新增标签
  app.post('/addLabel', (req, res) => {
    if (typeof (req.body.token) != undefined) {
      serve.addLabel(req, res)
    } else {
      res.send({
        code: 300
      })
    }
  })

  //删除标签
  app.post('/deleteLabel', (req, res) => {
    if (typeof (req.body.token) != undefined) {
      serve.deleteLabel(req, res)
    } else {
      res.send({
        code: 300
      })
    }
  })

  //获取文件
  app.post('/file', (req, res) => {
    if (typeof (req.body.token) != undefined) {
      serve.getFile(req, res)
    } else {
      res.send({
        code: 300
      })
    }
  })

  //移动文件
  app.post('/removeFile', (req, res) => {
    if (typeof (req.body.token) != undefined) {
      serve.removeFile(req, res)
    } else {
      res.send({
        code: 300
      })
    }
  })



}

