import request from '@/utils/request'
// 查询投诉列表
export function getComplaintsList(params) {
    return request({
      url: '/complaints',
        method: 'get',
        params
    })
}
  
// 处理投诉
export function updateProcess(data) {
    return request({
      url: '/complaints/process',
      method: 'put',
      data: data
    })
}
  





