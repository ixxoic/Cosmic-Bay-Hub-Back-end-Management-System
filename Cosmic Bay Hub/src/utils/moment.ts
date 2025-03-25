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