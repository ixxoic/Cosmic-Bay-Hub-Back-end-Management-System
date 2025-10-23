//引入数据库
const { stat } = require('fs')
const db = require('./db')

//是否注册
exports.isRegister = () => {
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
exports.getCommentCount = (id) => {
  let _sql;
  if (id == -1) {
    _sql = `select count(*) as count from comment;` //获取总的评论数量
  } else {
    _sql = `select count(*) as count from comment where article_id="${id}";` //查询这篇文章总的点赞数
  }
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

//删除评论
exports.deleteComment = (id) => {
  let _sql = `delete from comment where id="${id}";`
  return db.query2(_sql)
}

//获取私信
exports.getMessagePage = (pageSize, nowPage) => {
  let _sql = `select * from message order by id desc limit ${(nowPage - 1) * pageSize}, ${pageSize};`
  return db.query2(_sql)
}

//查询私信总数
exports.messageCount = (isread) => {
  let _sql;
  if (isread == 0) {  //获取未读的私信数量，如果该count大于0就显示红点
    _sql = `select count(*) as count from message where isread=0;`
  } else {  //查询所有私信数量
    _sql = `select count(*) as count from message;`
  }
  return db.query2(_sql)
}

//私信变成已读
//我们把这个放在后端进行处理，只要我们查询了就说明已读了
exports.messageIsread = (id) => {
  let _sql = `update message set isread=1 where id="${id}";`
  return db.query2(_sql)
}

//删除私信
exports.deleteMessage = (id) => {
  let _sql = `delete from message where id="${id}";`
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
    sql = `select * from article where subset_id is null and classify="${classify} or subset_id not in (${subsetId})" order by id desc limit ${(nowPage - 1) * pageSize}, ${pageSize};`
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
    sql = `select count(*) as count from article where subset_id is null and classify="${classify} or subset_id not in (${subsetId})";`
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

//新建文章点赞
exports.praiseArticle = (value) => {
  let _sql = "insert into praise set ?;"
  return db.query2(_sql, value)
}

//获取文章点赞数
exports.getPraiseCount = (id, userId) => {
  let _sql;
  if (userId == -1) {
    _sql = `select count(*) as count from praise where article_id="${id}";` //查询这篇文章总的点赞数
  } else {
    _sql = `select count(*) as count from praise where article_id="${id}" and user_id="${userId}";`   //查询这个用户是否给该文章点赞了
    //这关乎到取消点赞的问题
  }
  return db.query2(_sql)
}

//获取总的图库收藏数
exports.getCollectCount = () => {
  let _sql = `select count(*) as count from article where classify=1 and isCollect=1;`
  return db.query2(_sql)
}

//查询该图库是否被收藏
exports.isCollected = (id) => {
  let _sql = `select count(*) as count from article where id="${id}" and classify=1;`
  return db.query2(_sql)
}

//修改图库收藏状态
exports.updateCollect = (id, value) => {
  let _sql = `update article set isCollect="${value}" where id="${id}" and classify=1;`
  return db.query2(_sql)
}

//获取文章评论数
//合并在commentCount里面了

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
  let _sql = `select * from label order by id desc;`  //倒序排，新创建的在最前面显示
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
    _sql = `select count(*) as count from file where subset_id is null or subset_id not in ("${subsetId}");`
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
    sql = `select * from file where subset_id is null or subset_id not in (${subsetId}) order by id desc limit ${(nowPage - 1) * pageSize}, ${pageSize};`
  } else {
    sql = `select * from file order by id desc limit ${(nowPage - 1) * pageSize}, ${pageSize};`
  }
  return db.query2(sql)
}

//新建文件
exports.uploadFile = (value) => {
  let _sql = `insert into file set ?;`
  return db.query2(_sql, value)
}

//删除文件
exports.deleteFile = (id) => {
  let _sql;
  if (typeof id == 'number') {
    //单张删除
    _sql = `delete from file where id="${id}";`
  } else {
    //批量删除
    _sql = `delete from file where id in (${id});`
  }

  return db.query2(_sql)
}

//移动文件(其实就是修改文件的分组)
exports.removeFile = (id, subsetId) => {
  let _sql = `update file set subset_id="${subsetId}" where id in (${id});`
  return db.query2(_sql)
}

//获取日记
exports.getDiaryPage = (pageSize, nowPage, serchTerm) => {
  let sql;
  if (serchTerm) {
    sql = `select * from diary where concat(title, content) like "%${serchTerm}%" order by id desc limit ${(nowPage - 1) * pageSize}, ${pageSize};`
  } else {
    sql = `select * from diary order by id desc limit ${(nowPage - 1) * pageSize}, ${pageSize};`
  }
  return db.query2(sql)
}

//查询日记总数
exports.diaryCount = (serchTerm) => {
  let sql;
  if (serchTerm) {
    sql = `select count(*) as count from diary where concat(title, content) like "%${serchTerm}%";`
  } else {
    sql = `select count(*) as count from diary;`
  }
  return db.query2(sql)
}

//新建日记
exports.createDiary = (value) => {
  let _sql = `insert into diary set ?;`
  return db.query2(_sql, value)
}

//日记的删除
exports.deleteDiary = (id) => {
  let _sql = `delete from diary where id="${id}";`
  return db.query2(_sql)
}

//新建文章/图库
exports.createArticle = (value) => {
  let _sql = `insert into article set ?;`
  return db.query2(_sql, value)
}

//获取文章/图库用于修改
exports.gainArticle = (id) => {
  let _sql = `select * from article where id="${id}";`
  return db.query2(_sql)
}

//修改文章/图库
exports.updateArticle = (id, value) => {
  if (!id || isNaN(Number(id))) {
    throw new Error("文章ID不存在或格式错误")
  }
  //确保id是数字类型
  const articleId = Number(id) || 0;
  if (!articleId || isNaN(Number(articleId))) {
    throw new Error("文章ID还是不存在或格式错误")
  }
  let _sql = `update article set ? where id="${articleId}";`
  return db.query2(_sql, value)
}

//引入转换时间的方法
const { formatLocalDate } = require('../utils/moment');

let makeMessage = () => {
  let time = new Date();
  let formattedTime = formatLocalDate(time); // 使用toISOString方法转换时间格式，否则无法插入数据库
  let _sql = `INSERT INTO message(user_id, user_name, moment, content) VALUES('7k7k4417','烏','${formattedTime}','渣男生日快乐！祝你身体健康，天天开心！等放了假一起出来聚一聚啊我们几个老朋友，叫上丫丫小烁毛峰他们')`;
  db.query2(_sql);
}

// makeMessage();