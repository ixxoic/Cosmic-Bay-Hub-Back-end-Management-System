//这是专门创建数据表、链接数据库的文件
const mysql = require('mysql');
const config = require('../config/default');

//数据库链接
const connection = mysql.createConnection({
  host: config.database.HOST,
  user: config.database.USER,
  password: config.database.PASSWORD,
  charset: 'utf8mb4',
})

//直接链接
let query = (sql, values) => {
  return new Promise((resolve, reject) => {
    connection.query(sql, values, (err, result) => {
      if (err) {
        reject(err)
      } else {
        resolve(result)
      }
    })
  })
}

//链接指定数据库
const pool = mysql.createPool({
  connectionLimit: 10,  //链接数量
  host: config.database.HOST,
  user: config.database.USER,
  password: config.database.PASSWORD,
  database: config.database.DB,
})

//通过pool.getConnection 获得链接
let query2 = (sql, values) => {
  return new Promise((resolve, reject) => {
    pool.getConnection((err, connection) => {
      if (err) {
        reject(err)
      } else {
        connection.query(sql, values, (err, rows) => {
          if (err) {
            reject(err)
          } else {
            resolve(rows)
          }
          connection.release();
        })
      }
    })
  })
}

//数据库创建语句
let BayminBlog = 'create database if not exists BayminBlog default charset utf8 collate utf8_general_ci;'

//创建数据库
let createDatabase = (db) => {
  return query(db, [])   //这里返回的是我们上面自定义的query函数，相当于创建完数据库之后就直接链接了
}

//数据表

//用户（users）
let users =
  `create table if not exists users(
    id INT NOT NULL AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL COMMENT '用户名',
    mail VARCHAR(100) NOT NULL COMMENT '邮箱',
    password VARCHAR(100) NOT NULL COMMENT '密码',
    moment VARCHAR(100) NOT NULL COMMENT '时间',
    imgurl VARCHAR(100) COMMENT '头像地址',
    PRIMARY KEY ( id )
  );`

//分类（subset）
let subset =
  `create table if not exists subset(
    id INT NOT NULL AUTO_INCREMENT,
    subset_name VARCHAR(100) NOT NULL COMMENT '分类名称',
    classify INT NOT NULL COMMENT '类型0文章，1图片，2资源',
    moment VARCHAR(100) NOT NULL COMMENT '时间',
    PRIMARY KEY ( id )
  );`

//本地文件（file）
let file =
  `create table if not exists file(
    id INT NOT NULL AUTO_INCREMENT,
    url VARCHAR(100) NOT NULL COMMENT '地址',
    file_name VARCHAR(100) NOT NULL COMMENT '名称',
    format VARCHAR(32) NOT NULL COMMENT '格式',
    subset_id INT COMMENT '所属分类',
    moment TIMESTAMP NOT NULL COMMENT '时间',
    PRIMARY KEY (id)
  );`;

//文章/图库（article）
let article =
  `create table if not exists article(
    id INT NOT NULL AUTO_INCREMENT,
    title VARCHAR(200) NOT NULL COMMENT '标题',
    subset_id INT COMMENT '所属分类',
    classify INT NOT NULL COMMENT '类型0文章，1图片',
    label VARCHAR(200) COMMENT '标签',
    introduce VARCHAR(1000) COMMENT '简介',
    content VARCHAR(5000) COMMENT '内容',
    cover VARCHAR(100) COMMENT '封面地址',
    views INT DEFAULT 0 COMMENT '查看次数',
    state INT DEFAULT 0 COMMENT '文章状态',
    moment TIMESTAMP NOT NULL COMMENT '时间',
    isCollect INT NOT NULL COMMENT '0未收藏，1已收藏',
    PRIMARY KEY (id)
  );`

//文章点赞（praise）
let praise =
  `create table if not exists praise(
    id INT NOT NULL AUTO_INCREMENT,
    user_id VARCHAR(100) NOT NULL COMMENT '用户',
    user_type INT NOT NULL COMMENT '用户类型',
    article_id INT NOT NULL COMMENT '所属文章',
    moment VARCHAR(100) NOT NULL COMMENT '时间',
    PRIMARY KEY(id)
  );`


//文章评论（comment）
let comment =
  `create table if not exists comment(
    id INT NOT NULL AUTO_INCREMENT,
    user_id VARCHAR(100) NOT NULL COMMENT '用户id',
    user_name VARCHAR(20) NOT NULL COMMENT '用户名称',
    article_id INT NOT NULL COMMENT '所属文章',
    moment TIMESTAMP NOT NULL COMMENT '时间',
    content VARCHAR(1000) NOT NULL COMMENT '内容',
    complaint INT DEFAULT 0 COMMENT '举报次数',
    isread INT DEFAULT 0 COMMENT '是否已读',
    PRIMARY KEY (id)
  );`

//图库收藏 这个是记录单条收藏的信息的 暂时没什么用
let collect =
  `create table if not exists collect(
    id INT NOT NULL AUTO_INCREMENT,
    user_id VARCHAR(100) NOT NULL COMMENT '用户',
    user_type INT NOT NULL COMMENT '用户类型',
    article_id INT NOT NULL COMMENT '所属文章',
    moment TIMESTAMP NOT NULL COMMENT '时间',
    PRIMARY KEY (id)
);`;

//标签（label）
let label =
  `create table if not exists label(
    id INT NOT NULL AUTO_INCREMENT,
    label_name VARCHAR(100) NOT NULL COMMENT '名称',
    moment VARCHAR(100) NOT NULL COMMENT '时间',
    PRIMARY KEY ( id )
  );`

//日记（diary）
let diary =
  `create table if not exists diary(
    id INT NOT NULL AUTO_INCREMENT,
    title VARCHAR(200) NOT NULL COMMENT '标题',
    content VARCHAR(5000) NOT NULL COMMENT '内容',
    picture VARCHAR(500) COMMENT '图片地址',
    weather_id INT COMMENT '天气',
    mood INT DEFAULT 0 COMMENT '心情',
    moment TIMESTAMP NOT NULL COMMENT '时间',
    PRIMARY KEY (id)
  );`;

//天气（weather）
let weather =
  `create table if not exists weather(
    id  INT NOT NULL AUTO_INCREMENT,
    weather_name VARCHAR(32) NOT NULL COMMENT '名称',
    icon VARCHAR(100) COMMENT '图标',
    PRIMARY KEY ( id )
  );`

//私信（message）
let message =
  `create table if not exists message(
    id INT NOT NULL AUTO_INCREMENT,
    user_id VARCHAR(100) NOT NULL COMMENT '用户',
    user_type INT NOT NULL COMMENT '用户类型',
    user_name VARCHAR(100) NOT NULL COMMENT '用户名称',
    moment VARCHAR(100) NOT NULL COMMENT '时间',
    content VARCHAR(1000) NOT NULL COMMENT '内容',
    isread INT DEFAULT 0 COMMENT '是否已读',
    PRIMARY KEY ( id )
  );`

//埋点（record）
let record =
  `create table if not exists record(
    id INT NOT NULL AUTO_INCREMENT,
    user_id VARCHAR(100) NOT NULL COMMENT '用户',
    user_type INT NOT NULL COMMENT '用户类型',
    position VARCHAR(100) COMMENT '位置',
    device INT DEFAULT 0 COMMENT '设备',
    moment VARCHAR(100) NOT NULL COMMENT '时间',
    PRIMARY KEY ( id )
  );`

//创建数据表
const createTable = (sql) => {
  return query2(sql, [])
}

//先创建数据库再创建表
async function create() {
  await createDatabase(BayminBlog);
  createTable(users);
  createTable(subset);
  createTable(file);
  createTable(article);
  createTable(praise);
  createTable(comment);
  createTable(collect);
  createTable(label);
  createTable(diary);
  createTable(weather);
  createTable(message);
  createTable(record);
}

//开启连接数据库
connection.connect();

create();

exports.query2 = query2;