const dbModel = require('../models/db_model')
const jwt = require('../utils/jwt')

//是否注册
exports.isRegister = async (req, res) => {
  //查询数据库是否有注册用户
  await dbModel.isRegister().then((result) => {
    let code = 400;
    if (result[0].count > 0) {
      //已注册
      code = 200;
    }
    //将数据返回给前端
    res.send({
      code,
    })
  })
}

//管理员注册
exports.insertUser = async (req, res) => {
  //获取前端的数据
  let data = req.body;
  //注册管理员
  await dbModel.insertUser(data).then(() => {
    res.send({
      code: 200,
    })
  })
}

//管理员登录
exports.login = async (req, res) => {
  let data = req.body;
  //管理员登录
  await dbModel.login(data.name).then((result) => {
    if (result.length > 0 && data.psw == result[0].password) {
      let token = jwt.generateToken(data.name)
      //进行数据的拼接，result数组中包含id name psw，打包返回给前端
      let message = {
        ...result[0],
        ...{ token: token }
      }
      res.send({
        code: 200,
        data: message,
      })
    }
  })
}

//获取评论
exports.getComment = async (req, res) => {
  let data = req.body;
  let count = -1;
  await dbModel.getCommentPage(data.pageSize, data.nowPage).then(async (result) => {
    //如果需要查询评论总数
    if (data.count) {
      let c = await dbModel.commentCount()
      count = c[0].count;
    }
    if (result.length > 0) {
      //已经拿到某一条评论，但是每一条需要我们用异步去处理一下，获取我们每一条数据对应的文章是什么
      for (let i = 0; i < result.length; i++) {
        let articleTitle = await dbModel.getCommentArticleTitle(result[0].article_id)   //当时建表的时候字段是这样写的
        //拼接数据
        result[i].article = {
          id: result[i].article_id,
          title: articleTitle[0].title
        }
      }
    }
    res.send({
      code: 200,
      data: {
        count,
        result
      }
    })
  })
}