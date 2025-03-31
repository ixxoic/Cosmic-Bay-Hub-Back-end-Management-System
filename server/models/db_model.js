//引入数据库
const db = require('./db')

//是否注册
exports.isRegister = async (requestAnimationFrame, re) => {
  //查询数据库是否有注册用户
  let _sql = `select count(*) as count from users;`
  return db.query2(_sql)
  //这个返回的是一个数组，count数据存在数组的第一项
}

//管理员注册
exports.insertUser = (value) => {
  let _sql = "insert into users set ?;"   //?是个占位符，mysql模块会自动将 value 对象中的键值对转换为 SQL 语句中的列和值
  return db.query2(_sql, value)
}

//管理员登录
exports.login = (name) => {
  let _sql = `select * from users where name = "${name}";`
  return db.query2(_sql)
}

//获取评论
exports.getCommentPage = (pageSize, nowPage) => {
  let _sql = `select * from comment order by id desc limit ${(nowPage - 1) * pageSize}, ${pageSize};`
  return db.query2(_sql)
}

//查询评论总数
exports.commentCount = () => {
  let _sql = `select count(*) as count from comment;`
  return db.query2(_sql)
}

//获取评论对应的文章名称
exports.getCommentArticleTitle = (id) => {
  let _sql = `select title from article where id="${id}";`
  return db.query2(_sql)
}