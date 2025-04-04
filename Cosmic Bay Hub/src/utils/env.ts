let baseUrl = "";
let baseImgPath = "";

//开发环境和打包后的一个真实环境使用不同的接口
if (process.env.NODE_ENV === 'development') {
  baseUrl = 'http://127.0.0.1:3000';
  baseImgPath = 'http://localhost:3000/files';
} else {
  baseUrl = 'http://182.123.21:3000';
  baseImgPath = 'http://182.123.21:3000/files';
}

export {
  baseUrl,
  baseImgPath
};