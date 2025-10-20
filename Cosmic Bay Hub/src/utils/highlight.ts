export const highlightKeywords = (text: string, keyword?: string) => {
  if (!keyword) return text;  //如果没有关键字，返回原状态
  const regex = new RegExp(keyword, 'gi');
  const matches = text.match(regex);  //如果没有匹配到，也返回原状态
  if (!matches) return text;
  return text.replace(regex, match => `<span class="highlight">${match}</span>`)
}