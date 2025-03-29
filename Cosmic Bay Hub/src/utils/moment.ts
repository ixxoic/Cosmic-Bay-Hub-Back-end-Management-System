//将时间换算成YYYY-MM-DD格式
export const moment = (date: Date) => {
  var d = new Date(date);
  var Y = d.getFullYear();
  var M: string = (d.getMonth() + 1).toString();
  var D: string = d.getDate().toString();
  if (parseInt(M) < 10) {
    M = '0' + M;
  }
  if (parseInt(D) < 10) {
    D = '0' + D;
  }
  var times = Y + '-' + M + '-' + D;
  return times;
}

//详细时间
export const momentl = (date: string | number | Date) => {
  // 参数可以是字符串、数字或者Date对象
  let time;
  // 使用let声明变量，避免var的作用域问题
  const d = new Date(date);
  const nowDate = new Date();

  //获取时间戳
  var dd = d.getTime();
  var h: string = (d.getHours()).toString();
  var m: string = (d.getMinutes()).toString();
  var Y: string = (d.getFullYear()).toString();
  var M: string = (d.getMonth() + 1).toString();
  var D: string = d.getDate().toString();

  //现在时间
  var nn = nowDate.getTime();
  var YY = nowDate.getFullYear();
  var MM = nowDate.getMonth() + 1;
  var DD = nowDate.getDate();

  if ((nn - dd) < 120 * 1000) {
    time = '刚刚';
    return time;
  } else if (120 * 1000 < (nn - dd) && (nn - dd) <= 60 * 60 * 1000) {
    time = Math.ceil((nn - dd) / 60 / 1000) + '分钟前';
    return time;
  } else if (60 * 60 * 1000 < (nn - dd) && parseInt(D) === DD && parseInt(M) === MM && parseInt(Y) === YY) {
    if (parseInt(m) < 10) {
      m = '0' + m;
    }
    time = h + ':' + m;
    return time;
  } else if (parseInt(Y) === YY) {
    if (parseInt(M) < 10) {
      M = '0' + M;
    }
    if (parseInt(D) < 10) {
      D = '0' + D;
    }
    if (parseInt(h) < 10) {
      h = '0' + h;
    }
    if (parseInt(m) < 10) {
      m = '0' + m;
    }
    time = M + '/' + D + ' ' + h + ':' + m;
    return time;
  } else {
    if (parseInt(M) < 10) {
      M = '0' + M;
    }
    if (parseInt(D) < 10) {
      D = '0' + D;
    }
    if (parseInt(h) < 10) {
      h = '0' + h;
    }
    if (parseInt(m) < 10) {
      m = '0' + m;
    }
    time = Y + '/' + M + '/' + D + ' ' + h + ':' + m;
    return time;
  }
};

//小时分钟秒
export const time = (date: string | number | Date) => {
  var d = new Date(date);
  var h: string = (d.getHours()).toString();
  var m: string = (d.getMinutes()).toString();
  var s: string = (d.getSeconds()).toString();
  if (parseInt(h) < 10) {
    h = '0' + h;
  }
  if (parseInt(m) < 10) {
    m = '0' + m;
  }
  if (parseInt(s) < 10) {
    s = '0' + s;
  }

  var moment = h + ':' + m + ':' + s;
  return moment;
}