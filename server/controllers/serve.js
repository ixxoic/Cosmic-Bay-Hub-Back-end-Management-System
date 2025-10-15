const dbModel = require('../models/db_model')
const jwt = require('../utils/jwt')
const mkdir = require('../utils/mkdir')

// 是否注册
// exports.isRegister = async (req, res) => {
//   //查询数据库是否有注册用户
//   await dbModel.isRegister().then((result) => {
//     let code = 401;
//     if (result[0].count > 0) {
//       //已注册
//       code = 200;
//     }
//     //将数据返回给前端
//     res.send({
//       code,
//     })
//   })
// }

exports.isRegister = async (req, res) => {
  try {
    const result = await dbModel.isRegister();
    let code = 401;
    if (result[0].count > 0) {
      code = 200;
    }
    res.send({
      code
    });
  } catch (error) {
    console.error('查询失败:', error);
    res.status(500).send({
      code: 500,
      message: '服务器内部错误'
    });
  }
};

//管理员注册
exports.insertUser = async (req, res) => {
  //获取前端的数据
  let data = req.body;
  // 注册管理员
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
        id: result[0].id,
        name: data.name,
        token: token,
      }
      res.send({
        code: 200,
        data: message,
      })
    } else { //没有查到该用户或者密码错误
      res.send({
        code: 400,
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
      let c = await dbModel.getCommentCount(-1)
      count = c[0].count;
    }
    if (result.length > 0) {
      //已经拿到某一条评论，但是每一条需要我们用异步去处理一下，获取我们每一条数据对应的文章是什么
      for (let i = 0; i < result.length; i++) {
        //获取对应的文章，但是文章是可以删除的，所以要加一个if判断
        let articleTitle = await dbModel.getCommentArticleTitle(result[0].article_id)   //当时建表的时候字段是这样写的
        if (articleTitle.length > 0) {
          //拼接数据
          result[i].article = {
            id: result[i].article_id,
            title: articleTitle[0].title
          }
        } else {
          result[i].article = {
            id: -1,
          }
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

//将评论变成已读
exports.commentIsread = async (req, res) => {
  let data = req.body;
  await dbModel.commentIsread(data.id).then(() => {
    res.send({
      code: 200,
    })
  })
}

//删除评论
exports.deleteComment = async (req, res) => {
  let data = req.body;
  await dbModel.deleteComment(data.id).then(() => {
    res.send({
      code: 200,
    })
  })
}

//获取私信
exports.getMessage = async (req, res) => {
  let data = req.body;
  let count = -1;
  await dbModel.getMessagePage(data.pageSize, data.nowPage).then(async (result) => {
    if (data.count) {
      let c = await dbModel.messageCount(1) //获取全部私信总数，传1
      count = c[0].count;
    }
    if (result.length > 0) {
      //将私信变为已读
      for (let i = 0; i < result.length; i++) {
        await dbModel.messageIsread(result[i].id)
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

//获取未读的私信总数
exports.notReadMessage = async (req, res) => {
  await dbModel.messageCount(0).then(async (result) => {
    res.send({
      code: 200,
      data: result[0].count
    })
  })
}

//删除私信
exports.deleteMessage = async (req, res) => {
  let data = req.body;
  await dbModel.deleteMessage(data.id).then(() => {
    res.send({
      code: 200,
    })
  })
}

//获取文章/图库
exports.getArticle = async (req, res) => {
  let data = req.body;
  let count = -1;
  await dbModel.getArticlePage(data.pageSize, data.nowPage, data.state, data.subsetId, data.serchTerm, data.classify).then(async (result) => {
    if (data.count) {
      let c = await dbModel.articleCount(data.state, data.subsetId, data.serchTerm, data.classify)
      count = c[0].count;
    }
    if (result.length > 0) {
      for (let i = 0; i < result.length; i++) {
        let praise = await dbModel.getPraiseCount(result[i].id, -1) //获取文章的点赞数
        let comment = await dbModel.getCommentCount(result[i].id) //获取文章的评论数
        let isCollect = await dbModel.isCollected(result[i].id)   //查询图库是否被收藏
        result[i].praise = praise[0].count;
        result[i].comment = comment[0].count;
        result[i].isCollect = isCollect[0].count;
        if (result[i].label) {
          result[i].label = result[i].label.split(",")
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

//修改文章发布状态
exports.changeArticleState = async (req, res) => {
  let data = req.body;
  await dbModel.changeArticleState(data.articleId, data.state).then(() => {
    res.send({
      code: 200,
    })
  })
}



//文章删除
exports.deleteArticle = async (req, res) => {
  let data = req.body;
  await dbModel.deleteArticle(data.articleId).then(() => {
    res.send({
      code: 200,
    })
  })
}

//文章不同状态条数
exports.articleStateCount = async (req, res) => {
  let unpublish = await dbModel.articleCount(0, -1, "", 0)
  let publish = await dbModel.articleCount(0, -1, "", 0)
  //拼接数据
  let message = [
    {
      id: 0,
      name: '未发布',
      value: unpublish[0].count,
    },
    {
      id: 1,
      name: '已发布',
      value: publish[0].count,
    }
  ]
  res.send({
    code: 200,
    data: message,
  })
}

//获取总的图库收藏数
exports.getCollectCount = async (req, res) => {
  await dbModel.getCollectCount().then(() => {
    res.send({
      code: 200,
    })
  })
}

//修改图库收藏状态
exports.updateCollect = async (req, res) => {
  let data = req.body;
  await dbModel.updateCollect(data.id, data.value).then(() => {
    res.send({
      code: 200,
    })
  })
}

//获取分组
exports.subset = async (req, res) => {
  let data = req.body
  await dbModel.getSubset(data.classify).then(async (result) => {
    if (data.classify == 0 | data.classify == 1) {  //0文章1图片
      //因为当时建表的时候是将他们合在一起了，用了classify来做区分
      let count = await dbModel.articleCount(-1, -1, "", data.classify) //参数分别是state subsetId serchTerm classify
      //这里第一个参数置为-1是因为我们想获取到全部的分组，具体可以到db_Model去看
      let list = []
      if (result.length > 0) {
        for (let i = 0; i < result.length; i++) {
          let value = await dbModel.articleCount(-1, result[i].id, "", data.classify);
          list[i] = {
            id: result[i].id,
            value: value[0].count,  //数据总数
            name: result[i].subset_name,
          }
        }
      }
      res.send({
        code: 200,
        data: { count: count[0].count, list }
      })
    } else if (data.classify == 2) {  //2表示文件
      let count = await dbModel.fileCount(-1)
      let list = []
      if (result.length > 0) {
        for (let i = 0; i < result.length; i++) {
          let value = await dbModel.fileCount(result[i].id);
          list[i] = {
            id: result[i].id,
            value: value[0].count,
            name: result[i].subset_name,
          }
        }
      }
      res.send({
        code: 200,
        data: { count: count[0].count, list }
      })
    }
  })
}

//新建分组
exports.addSubset = async (req, res) => {
  let data = req.body;
  await dbModel.addSubset(data.value).then((result) => {
    res.send({
      code: 200,
      data: result.insertId, //将数据返回给前端，因为前端异步要显示新建的分组
    })
  })
}

//修改分组名称
exports.updateSubset = async (req, res) => {
  let data = req.body;
  await dbModel.updateSubset(data.subsetId, data.subsetName).then(() => {
    res.send({
      code: 200
    })
  })
}

//删除分组
exports.deleteSubset = async (req, res) => {
  let data = req.body;
  await dbModel.deleteSubset(data.subsetId).then(() => {
    res.send({
      code: 200
    })
  })
}

//查询获取标签
exports.getLabel = async (req, res) => {
  await dbModel.getLabel().then((result) => {
    res.send({
      code: 200,
      data: result,
    })
  })
}

//新增标签
exports.addLabel = async (req, res) => {
  let data = req.body;
  await dbModel.addLabel(data.value).then((result) => {
    res.send({
      code: 200,
      id: result.insertId
    })
  })
}

//删除标签
exports.deleteLabel = async (req, res) => {
  let data = req.body;
  await dbModel.deleteLabel(data.labelId).then(() => {
    res.send({
      code: 200,
    })
  })
}

//获取文件
exports.getFile = async (req, res) => {
  let data = req.body;
  let count = -1;
  await dbModel.getFilePage(data.pageSize, data.nowPage, data.subsetId).then(async (result) => {
    if (data.count) {
      let c = await dbModel.fileCount(data.subsetId)
      count = c[0].count;
    }
    res.send({
      code: 200,
      data: {
        count,
        result,
      }
    })
  })
}

//新建文件
exports.uploadFile = async (data, res) => {
  await dbModel.uploadFile(data).then((result) => {
    //传回给前端
    let value = {
      ...data,
      ...{ id: result.insertId }
    }
    res.send({
      code: 200,
      data: value
    })
  })
}
//删除文件
exports.deleteFile = async (req, res) => {
  let data = req.body;
  await dbModel.deleteFile(data.filesId).then(async () => {
    //处理文件真实的删除
    mkdir.delFiles(data.fileUrl)
    res.send({
      code: 200,
    })
  })
}

//移动文件
exports.removeFile = async (req, res) => {
  let data = req.body;
  await dbModel.removeFile(data.fileId, data.subsetId).then(() => {
    res.send({
      code: 200,
    })
  })
}

//获取日记
exports.getDiary = async (req, res) => {
  let data = req.body;
  let count = -1;
  await dbModel.getDiaryPage(data.pageSize, data.nowPage, data.serchTerm).then(async (result) => {
    if (data.count) {
      let c = await dbModel.diaryCount(data.serchTerm)
      count = c[0].count;
    }
    if (result.length > 0) {
      for (let i = 0; i < result.length; i++) {
        if (result[i].picture) {
          result[i].picture = result[i].picture.split(",")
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

//新建日记
exports.createDiary = async (req, res) => {
  let data = req.body;
  await dbModel.createDiary(data.value).then(() => {
    res.send({
      code: 200,
    })
  })
}

//删除日记
exports.deleteDiary = async (req, res) => {
  let data = req.body;
  await dbModel.deleteDiary(data.diaryId).then(() => {
    res.send({
      code: 200,
    })
  })
}

const { formatLocalDate } = require('../utils/moment');

//图库
exports.createArticle = async (req, res) => {
  let data = req.body.value;
  (function () {
    if (data.label) {
      data.label = data.label.join(',');
    }
    data.moment = formatLocalDate(data.moment);
  })();
  await dbModel.createArticle(data).then(() => {
    res.send({
      code: 200,
    })
  })
}

//获取文章/图库用于修改
exports.gainArticle = async (req, res) => {
  let data = req.body;
  await dbModel.gainArticle(data.articleId).then((result) => {
    res.send({
      code: 200,
      data: result[0],
    })
  })
}

//修改文章/图库
exports.updateArticle = async (req, res) => {
  let data = req.body;
  console.log(data)
    (function () {
      if (data.value.label) {
        data.value.label = data.value.label.join(',');
      }
    })();
  await dbModel.updateArticle(data.id, data.value).then((result) => {
    res.send({
      code: 200,
      data: result.insertId   //把文章id传回去来确保是否真的获取到了文章id
    })
    console.log("更新成功了")
  })
}

//获取数据总览
exports.overview = async (req, res) => {
  let article = await dbModel.articleCount(-1, -1, "", 0);
  let gallery = await dbModel.articleCount(-1, -1, "", 1);
  let diary = await dbModel.diaryCount('');
  let file = await mkdir.getFilesSize('public/files');
  let room = 0;
  //单位换算
  if (file < 1024 * 1024) {
    room = Math.round(file / 1024 * 100) / 100 + ' KB'
  } else {
    room = Math.round(file / 1024 / 1024 * 100) / 100 + ' MB'
  }
  //封装数据
  let data = {
    article: article[0].count,
    gallery: gallery[0].count,
    diary: diary[0].count,
    file: room
  }
  res.send({
    code: 200,
    data: data,
  })
}