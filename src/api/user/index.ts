import request from '@/utils/request'
import type { LoginParams } from './type'

export function loginApi(data: LoginParams): Promise<ResponseData> {
  return request({
    url: '/api/login',
    method: 'post',
    data
  })
}

