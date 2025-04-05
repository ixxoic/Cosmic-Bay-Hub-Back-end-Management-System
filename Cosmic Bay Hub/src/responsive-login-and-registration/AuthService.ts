import axios from "axios";
import { baseUrl } from "../utils/env";

//设置或清除认证令牌
const setAuthToken = (token: any) => {
  if (token) {
    localStorage.setItem('authToken', token);
    axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
  } else {
    localStorage.removeItem('authToken');
    delete axios.defaults.headers.common['Authorization'];
  }
};

const AuthService = {
  //注册
  register(username: string, email: any, password: any) {
    return axios.post(baseUrl + 'register', { username, email, password });
  },

  //登录
  login(username: string, password: any) {
    return axios
      .post(baseUrl + 'login', { username, password })
      .then((response) => {
        if (response.data.token) {
          setAuthToken(response.data.token);  //存储token
        }
        return response.data;
      });
  },

  //注销
  logout() {
    setAuthToken(null); //清除token
  },

  //验证token
  verifyToken() {
    return axios
      .get(baseUrl + 'verify-token')
      .then((response) => response.data)
      .catch(() => {
        setAuthToken(null); //无效token，清除token
      });
  },

  //删除用户账号
  deleteUser() {
    return axios.delete(baseUrl + 'delete-user');
  }
};

export default AuthService;

