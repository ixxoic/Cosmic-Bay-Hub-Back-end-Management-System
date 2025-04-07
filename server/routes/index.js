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

  //管理员登录
  app.post('/login', (req, res) => {
    serve.login(req, res)
  })

  //获取评论
  app.post('/comment', (req, res) => {
    //强制必须带token来验证(让带token没有带返回400)
    if (typeof (req.body.token) != 'undefined') {
      serve.getComment(req, res)
    } else {
      res.send({
        code: 400
      })
    }
  })

  //将评论变成已读
  app.post('/commentIsread', (req, res) => {
    //强制必须带token来验证(让带token没有带返回400)
    if (typeof (req.body.token) != 'undefined') {
      serve.commentIsread(req, res)
    } else {
      res.send({
        code: 400
      })
    }
  })

  //删除评论
  app.post('/deleteComment', (req, res) => {
    //强制必须带token来验证(让带token没有带返回400)
    if (typeof (req.body.token) != 'undefined') {
      serve.deleteComment(req, res)
    } else {
      res.send({
        code: 400
      })
    }
  })

  //获取私信
  app.post('/message', (req, res) => {
    if (typeof (req.body.token) != 'undefined') {
      serve.getMessage(req, res)
    } else {
      res.send({
        code: 400
      })
    }
  })

  //获取未读私信数
  app.post('/notReadMessage', (req, res) => {
    if (typeof (req.body.token) != 'undefined') {
      serve.notReadMessage(req, res)
    } else {
      res.send({
        code: 400
      })
    }
  })

  //删除私信
  app.post('/deleteMessage', (req, res) => {
    //强制必须带token来验证(让带token没有带返回400)
    if (typeof (req.body.token) != 'undefined') {
      serve.deleteMessage(req, res)
    } else {
      res.send({
        code: 400
      })
    }
  })

  //获取文章
  app.post('/article', (req, res) => {
    if (typeof (req.body.token) != 'undefined') {
      serve.getArticle(req, res)
    } else {
      res.send({
        code: 400
      })
    }
  })

  //修改文章发布状态
  app.post('/changeArticleState', (req, res) => {
    if (typeof (req.body.token) != 'undefined') {
      serve.changeArticleState(req, res)
    } else {
      res.send({
        code: 400
      })
    }
  })

  //文章删除
  app.post('/deleteArticle', (req, res) => {
    if (typeof (req.body.token) != 'undefined') {
      serve.deleteArticle(req, res)
    } else {
      res.send({
        code: 400
      })
    }
  })

  //查询文章不同状态条数
  app.post('/articleStateCount', (req, res) => {
    if (typeof (req.body.token) != 'undefined') {
      serve.articleStateCount(req, res)
    } else {
      res.send({
        code: 400
      })
    }
  })

  //获取总的图库收藏数
  app.post('/getCollectCount', (req, res) => {
    if (typeof (req.body.token) != 'undefined') {
      serve.getCollectCount(req, res)
    } else {
      res.send({
        code: 400
      })
    }
  })

  //修改图库收藏状态
  app.post('/updateCollect', (req, res) => {
    if (typeof (req.body.token) != 'undefined') {
      serve.updateCollect(req, res)
    } else {
      res.send({
        code: 400
      })
    }
  })

  //查找获取分组
  app.post('/subset', (req, res) => {
    if (typeof (req.body.token) != 'undefined') {
      serve.subset(req, res)
    } else {
      res.send({
        code: 400
      })
    }
  })

  //新建分组
  app.post('/addSubset', (req, res) => {
    if (typeof (req.body.token) != 'undefined') {
      serve.addSubset(req, res)
    } else {
      res.send({
        code: 400
      })
    }
  })

  //修改分组名称
  app.post('/updateSubset', (req, res) => {
    if (typeof (req.body.token) != 'undefined') {
      serve.updateSubset(req, res)
    } else {
      res.send({
        code: 400
      })
    }
  })

  //删除分组
  app.post('/deleteSubset', (req, res) => {
    if (typeof (req.body.token) != 'undefined') {
      serve.deleteSubset(req, res)
    } else {
      res.send({
        code: 400
      })
    }
  })

  //查询获取标签
  app.post('/label', (req, res) => {
    if (typeof (req.body.token) != 'undefined') {
      serve.getLabel(req, res)
    } else {
      res.send({
        code: 400
      })
    }
  })

  //新增标签
  app.post('/addLabel', (req, res) => {
    if (typeof (req.body.token) != 'undefined') {
      serve.addLabel(req, res)
    } else {
      res.send({
        code: 400
      })
    }
  })

  //删除标签
  app.post('/deleteLabel', (req, res) => {
    if (typeof (req.body.token) != 'undefined') {
      serve.deleteLabel(req, res)
    } else {
      res.send({
        code: 400
      })
    }
  })

  //获取文件
  app.post('/file', (req, res) => {
    if (typeof (req.body.token) != 'undefined') {
      serve.getFile(req, res)
    } else {
      res.send({
        code: 400
      })
    }
  })

  //新建文件
  app.post('/uploadFile', (req, res) => {
    if (typeof (req.body.token) != 'undefined') {
      serve.uploadFile(req, res)
    } else {
      res.send({
        code: 400
      })
    }
  })

  //删除文件
  app.post('/deleteFile', (req, res) => {
    if (typeof (req.body.token) != 'undefined') {
      serve.deleteFile(req, res)
    } else {
      res.send({
        code: 400
      })
    }
  })

  //移动文件
  app.post('/removeFile', (req, res) => {
    if (typeof (req.body.token) != 'undefined') {
      serve.removeFile(req, res)
    } else {
      res.send({
        code: 400
      })
    }
  })

  //获取日记
  app.post('/diary', (req, res) => {
    if (typeof (req.body.token) != 'undefined') {
      serve.getDiary(req, res)
    } else {
      res.send({
        code: 400
      })
    }
  })

  //新建日记
  app.post('/createDiary', (req, res) => {
    if (typeof (req.body.token) != 'undefined') {
      serve.createDiary(req, res)
    } else {
      res.send({
        code: 400
      })
    }
  })

  //删除日记
  app.post('/deleteDiary', (req, res) => {
    if (typeof (req.body.token) != 'undefined') {
      serve.deleteDiary(req, res)
    } else {
      res.send({
        code: 400
      })
    }
  })

  //新建文章/图库
  app.post('/createArticle', (req, res) => {
    if (typeof (req.body.token) != 'undefined') {
      serve.createArticle(req, res)
    } else {
      res.send({
        code: 400
      })
    }
  })

  //获取文章/图库用于修改
  app.post('/gainArticle', (req, res) => {
    if (typeof (req.body.token) != 'undefined') {
      serve.gainArticle(req, res)
    } else {
      res.send({
        code: 400
      })
    }
  })

  //修改文章/图库
  app.post('/updateArticle', (req, res) => {
    if (typeof (req.body.token) != 'undefined') {
      serve.updateArticle(req, res)
    } else {
      res.send({
        code: 400
      })
    }
  })

  //获取总览数据
  app.post('/overview', (req, res) => {
    if (typeof (req.body.token) != 'undefined') {
      serve.overview(req, res)
    } else {
      res.send({
        code: 400
      })
    }
  })


}

