const multer = require('multer');
//我们上传文件的时候要放到数据库里面去，所以我们还要引入serve
const serve = require('../controllers/serve');
const { format } = require('mysql');

//生成随机数
function random(min, max) {
  return Math.floor(Math.random() * (max - min)) + min;
}

//设置存储配置
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, './public/files');  //保存文件的目录
  },
  filename: function (req, file, cb) {
    let name = "";    //自己拼接名字，避免用户命名使用中文出现错误

    //正则匹配后缀名
    const files = file.originalname.split('.')
    // let type = file.originalname.replace(/.+\./, ".")
    let type = '.' + files[1];

    name = new Date().getTime() + random(1, 1000) + type;

    cb(null, name); //保存文件的名称，避免重名冲突
  }
});

//创建multer实例
const upload = multer({ storage: storage });

module.exports = function (app) {

  app.post('/upload', upload.single('file'), (req, res) => {
    try {
      //文件已经保存到'uploads/'目录下，并且'req.file'包含了文件的信息
      // console.log(req.file);
      const file = req.file.originalname.split('.')
      let data = {
        url: req.file.filename,
        file_name: file[0],
        format: file[1],
        moment: new Date(),
      }
      serve.uploadFile(data, res);

    } catch (err) {
      res.send({
        code: 400
      })
    }
  })
}
