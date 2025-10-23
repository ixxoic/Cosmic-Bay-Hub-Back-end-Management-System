//获取本地格式化时间

exports.formatLocalDate = (date) => {
  if (typeof date === "string") {
    date = new Date(date);
  }
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  const hour = String(date.getHours()).padStart(2, '0');
  const minute = String(date.getMinutes()).padStart(2, '0');
  const second = String(date.getSeconds()).padStart(2, '0');
  return `${year}-${month}-${day} ${hour}:${minute}:${second}`;
}

// 转换为 MySQL 能识别的 DATETIME 格式字符串
exports.formattedDate = (originalDate) => {
  const dateObj = new Date(originalDate);
  const formattedDate = dateObj.getFullYear() + '-' +
    ('0' + (dateObj.getMonth() + 1)).slice(-2) + '-' +
    ('0' + dateObj.getDate()).slice(-2) + ' ' +
    ('0' + dateObj.getHours()).slice(-2) + ':' +
    ('0' + dateObj.getMinutes()).slice(-2) + ':' +
    ('0' + dateObj.getSeconds()).slice(-2);
  return formattedDate
}
