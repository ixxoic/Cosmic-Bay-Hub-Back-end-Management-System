//这是一个处理文件路径的方法文件
// 删除文件提供路径使用
const fs = require('fs');
//计算文件大小
const fsp = require('fs').promises;
const path = require('path');


//删除文件
exports.delFiles = function (url) {
  if (typeof url == 'string') {   //单张
    fs.unlink('public/files/' + url, (err) => {
      if (err) throw err;
    });
  } else {  //批量
    //我们对这个数组进行循环
    url.map(function (val) {
      fs.unlink('public/files/' + val, (err) => {
        if (err) throw err;
      });
    })
  }
}

//计算文件大小
exports.getFilesSize = async function (directory) {
  let size = 0;

  async function calculateSize(dir) {
    for await (const d of await fsp.readdir(dir, { withFileTypes: true })) {
      const currentPath = path.join(dir, d.name);
      if (d.isDirectory()) {
        await calculateSize(currentPath);
      } else {
        size += (await fsp.stat(currentPath)).size;
      }
    }
  }

  await calculateSize(directory);
  return size;
}