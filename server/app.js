const express = require('express')
const app = express()
const config = require('./config/default')
const cors = require('cors');
const db = require('./models/db')

//引入静态文件
app.use(express.static(__dirname + '/public'))

//处理跨域
// 详细配置cors
const corsOptions = {
  origin: 'http://localhost:5174/overview',
  // 允许的来源域名，可替换为实际前端域名，若要允许多个，可写成数组形式['http://example1.com', 'http://example2.com']
  credentials: true, // 是否允许携带凭证（如cookie等）
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'], // 允许的请求方法
  allowedHeaders: ['Origin', 'X-Requested-With', 'Content-Type', 'Accept'], // 允许的请求头
};
app.use(cors(corsOptions));

//解析前端数据
app.use(express.json()) //解析为request.body

//引入路由
require('./routes/index')(app);

app.listen(config.port, () => {
  console.log(`Example app listening on port ${config.port}`)
})