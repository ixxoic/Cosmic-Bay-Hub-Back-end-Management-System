//专门来请求后端的文件
import fetch from '../utils/axios'

//是否有注册
export const isRegisterApi = (data: object) => fetch.post('/isRegister', data)

//用户注册
export const registerApi = (data: object) => fetch.post('/register', data)

