import request from '@/utils/request'
// 查询用户列表
export function getUsersList(params) {
    return request({
      url: '/mall/users',
      method: 'get',
      params
    })
  }
  





