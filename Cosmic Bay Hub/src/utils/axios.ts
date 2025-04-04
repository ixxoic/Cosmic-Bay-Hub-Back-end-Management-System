import { baseUrl } from './env';
import { YkMessage } from '@yike-design/ui';
import axios from 'axios';

const service = axios.create({
  baseURL: baseUrl,
  timeout: 8000
});

//添加请求拦截器
service.interceptors.request.use(
  //在发送请求之前做的处理
  config => {
    return config;
  },
  //对请求错误做的处理
  error => {
    YkMessage({ type: 'warning', message: error.message })
    return Promise.reject();
  }
)

//添加响应拦截器
service.interceptors.response.use(
  response => {
    if (response.status === 200) {
      return response.data;
    } else {  //这里是有请求只是返回的信息是错误的
      YkMessage({ type: 'warning', message: '请求发送错误' })
      Promise.reject();
    }
  },
  //没有请求到
  error => {
    YkMessage({ type: 'warning', message: error.message })
    return Promise.reject();
  }
)

export default service;