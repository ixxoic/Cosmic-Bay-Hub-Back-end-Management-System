const express = require('express')
const app = express()
const config = require('./config/default')
const cors = require('cors');
const db = require('./models/db')
const jwt = require('./utils/jwt')

//引入静态文件
app.use(express.static(__dirname + '/public'))

//处理跨域
// 详细配置cors
// const corsOptions = {
//   origin: 'http://localhost:5174/overview',
//   // 允许的来源域名，可替换为实际前端域名，若要允许多个，可写成数组形式['http://example1.com', 'http://example2.com']
//   credentials: true, // 是否允许携带凭证（如cookie等）
//   methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'], // 允许的请求方法
//   allowedHeaders: ['Origin', 'X-Requested-With', 'Content-Type', 'Accept'], // 允许的请求头
// };
// app.use(cors(corsOptions));
app.use(cors());

//解析前端数据
app.use(express.json()) //解析为request.body


//token处理
app.use(async (req, res, next) => {
  if (typeof (req.body.token) !== 'undefined') {
    let token = req.body.token;
    try {
      //调用verifyToken函数验证token，由于它返回Promise，使用await等待结果
      let result = await jwt.verifyToken(token);
      //如果验证通过了就直接next(),继续后续请求处理流程
      next();
    } catch (err) {
      //验证未通过就给前端发送数据
      res.send({ code: 300 });
    }
  } else {
    // 如果前端拿到的数据没有token就跳过此操作，因为如果是用户注册登录的话是还没有token的
    next();
  }
})

//引入路由
require('./routes/index')(app);
//引入Multer
require('./routes/file')(app);

app.listen(config.port, () => {
  console.log(`Example app listening on port ${config.port}`)
})