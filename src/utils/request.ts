// request.ts
import axios, { type AxiosInstance, type AxiosRequestConfig, type AxiosResponse } from 'axios'
import { ElMessage } from 'element-plus' // 根据实际UI库调整

// 定义响应数据格式（根据后端接口调整）

// 创建axios实例
const service: AxiosInstance = axios.create({
  baseURL: '',
  timeout: 10000,
  headers: { 'Content-Type': 'application/json;charset=utf-8' }
})

// 请求拦截器
service.interceptors.request.use(
  config => {
    // 添加token（示例）
    const token = localStorage.getItem('token')
    if (token) {
      config.headers!.Authorization = `Bearer ${token}`
    }
    return config
  },
  error => {
    return Promise.reject(error)
  }
)

// 响应拦截器
service.interceptors.response.use(
  (response: AxiosResponse<ResponseData>) => {
    const res = response.data
    if (res.code !== 200) {
      ElMessage({
        message: res.message || 'Error',
        type: 'error'
      })
      return Promise.reject(res.message || 'Error')
    }
    return res.data
  },
  error => {
    // 处理HTTP错误
    let message = ''
    if (error.response) {
      switch (error.response.status) {
        case 401:
          message = '认证失败，请重新登录'
          break
        case 404:
          message = '请求资源不存在'
          break
        case 500:
          message = '服务器错误'
          break
        default:
          message = error.message
      }
    }
    ElMessage.error(message)
    return Promise.reject(error)
  }
)

// 封装通用请求方法
function request<T = any>(config: AxiosRequestConfig): Promise<T> {
  return new Promise((resolve, reject) => {
    service
      .request<ResponseData<T>>(config)
      .then(res => resolve(res as unknown as T))
      .catch(err => reject(err))
  })
}

// 导出其他需要的方法
export default request

