import request from '@/utils/request'

// 列表
export function serOperation(data) {
  return request({
    baseURL: import.meta.env.VITE_APP_BASE_API1,
    url: '/user-operation/get',
    method: 'post',
    data
  })
}