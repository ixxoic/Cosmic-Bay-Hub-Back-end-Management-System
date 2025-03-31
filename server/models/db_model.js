//引入数据库
const { stat } = require('fs')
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

//评论变成已读
exports.commentIsread = (id) => {
  let _sql = `update comment set isread=1 where id="${id}";`
  return db.query2(_sql)
}

//获取私信
exports.getMessagePage = (pageSize, nowPage) => {
  let _sql = `select * from message order by id desc limit ${(nowPage - 1) * pageSize}, ${pageSize};`
  return db.query2(_sql)
}

//查询私信总数
exports.messageCount = () => {
  let _sql = `select count(*) as count from message;`
  return db.query2(_sql)
}

//私信变成已读
//我们把这个放在后端进行处理，只要我们查询了就说明已读了
exports.messageIsread = (id) => {
  let _sql = `update message set isread=1 where id="${id}";`
  return db.query2(_sql)
}

//获取文章
exports.getArticlePage = (pageSize, nowPage, state, subsetId, serchTerm, classify) => {
  let sql;
  if (serchTerm) {
    sql = `select * from article where concat(title, introduce) like "%${serchTerm}%" and classify="${classify}" order by id desc limit ${(nowPage - 1) * pageSize}, ${pageSize};`
  } else if (subsetId > -1 && typeof subsetId == 'number') {
    sql = `select * from article where subset_id="${subsetId}" and classify="${classify}" order by id desc limit ${(nowPage - 1) * pageSize}, ${pageSize};`
  } else if (typeof subsetId == 'string') {
    sql = `select * from article where subset_id not in ("${subsetId}") and classify="${classify}" order by id desc limit ${(nowPage - 1) * pageSize}, ${pageSize};`
  } else if (state > -1) {
    sql = `select * from article where state="${state}" and classify=0 order by id desc limit ${(nowPage - 1) * pageSize}, ${pageSize};`
  } else {
    sql = `select * from article where classify="${classify}" order by id desc limit ${(nowPage - 1) * pageSize}, ${pageSize};`
  }
  return db.query2(sql)
}

//查询文章总数
exports.articleCount = (state, subsetId, serchTerm, classify) => {
  let sql;
  if (serchTerm) {
    sql = `select count(*) as count from article where concat(title, introduce) like "%${serchTerm}%" and classify="${classify}";`
  } else if (subsetId > -1 && typeof subsetId == 'number') {
    sql = `select count(*) as count from article where subset_id="${subsetId}" and classify="${classify}";`
  } else if (typeof subsetId == 'string') {
    sql = `select count(*) as count from article where subset_id not in ("${subsetId}") and classify="${classify}";`
  } else if (state > -1) {
    sql = `select count(*) as count from article where state="${state}" and classify=0;`  //这里写死是因为只有文章会有未发布已发布状态
  } else {
    sql = `select count(*) as count from article where classify="${classify}";`
  }
  return db.query2(sql)
}

//修改文章发布状态
exports.changeArticleState = (id, state) => {
  let _sql = `update article set state="${state}" where id="${id}";`
  return db.query2(_sql)
}

//文章删除
exports.deleteArticle = (id) => {
  let _sql = `delete from article where id="${id}";`
  return db.query2(_sql)
}

//获取分组
exports.getSubset = (classify) => {
  let _sql = `select * from subset where classify="${classify}";`
  return db.query2(_sql)
}

//新建分组
exports.addSubset = (value) => {
  let _sql = "insert into subset set ?;"
  return db.query2(_sql, value)
}

//修改分组名称
exports.updateSubset = (id, name) => {
  let _sql = `update subset set subset_name="${name}" where id="${id}";`
  return db.query2(_sql)
}

//删除分组
exports.deleteSubset = (id) => {
  let _sql = `delete from subset where id="${id}";`
  return db.query2(_sql)
}

//查询获取标签
exports.getLabel = () => {
  let _sql = `select * from label;`
  return db.query2(_sql)
}

//新增标签
exports.addLabel = (value) => {
  let _sql = "insert into label set ?;"
  return db.query2(_sql, value)
}

//删除标签
exports.deleteLabel = (id) => {
  let _sql = `delete from label where id="${id}";`
  return db.query2(_sql)
}

//获取文件总数
exports.fileCount = (subsetId) => {
  let _sql;
  if (subsetId > -1 && typeof subsetId == 'number') {
    _sql = `select count(*) as count from file where subset_id="${subsetId}";`
  } else if (typeof subsetId == 'string') {
    _sql = `select count(*) as count from file where subset_id not in ("${subsetId}");`
  } else {
    _sql = `select count(*) as count from file;`
  }
  return db.query2(_sql)
}

//获取文件
exports.getFilePage = (pageSize, nowPage, subsetId) => {
  let sql;
  if (subsetId > -1 && typeof subsetId == 'number') {
    sql = `select * from file where subset_id="${subsetId}" order by id desc limit ${(nowPage - 1) * pageSize}, ${pageSize};`
  } else if (typeof subsetId == 'string') {
    sql = `select * from file where subset_id not in ("${subsetId}") order by id desc limit ${(nowPage - 1) * pageSize}, ${pageSize};`
  } else {
    sql = `select * from file order by id desc limit ${(nowPage - 1) * pageSize}, ${pageSize};`
  }
  return db.query2(sql)
}

//移动文件(其实就是修改文件的分组)
exports.removeFile = (id, subsetId) => {
  let _sql = `update file set subset_id="${subsetId}" where id="${id}";`
}