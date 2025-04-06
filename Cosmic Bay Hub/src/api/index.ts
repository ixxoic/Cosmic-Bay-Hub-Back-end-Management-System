//专门来请求后端的文件
import fetch from '../utils/axios'

//是否有注册
export const isRegisterApi = (data: object) => fetch.post('/isRegister', data)

//用户注册
export const registerApi = (data: object) => fetch.post('/register', data)

//用户登录
export const loginApi = (data: object) => fetch.post('/login', data)

//总览数据
export const overviewApi = (data: object) => fetch.post('/overview', data)

//获取评论
export const commentApi = (data: object) => fetch.post('/comment', data)

//将评论转为已读
export const commentIsreadApi = (data: object) => fetch.post('/commentIsread', data)

//删除评论
export const deleteCommentApi = (data: object) => fetch.post('/deleteComment', data)