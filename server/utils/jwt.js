const jwt = require('jsonwebtoken');
const secret = 'dsbicuashsdkjf euashdsuhasdvoishdbi ah hue';

// 生成token
exports.generateToken = function (id) {
  let payload = { id, time: new Date() };
  let token = jwt.sign(payload, secret, { expiresIn: 60 * 60 * 24 * 30 });
  return token;
};

// 解码token
exports.verifyToken = function (token) {
  return new Promise((resolve, reject) => {
    jwt.verify(token, secret, (err, result) => {
      if (err) {
        reject(err);
      } else {
        resolve(result);
      }
    });
  });
};