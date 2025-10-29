import request from "@/utils/request";
// 获取投放域名
export function getOwnership(data) {
    return request({
      baseURL: import.meta.env.VITE_APP_BASE_API1,
      url: '/domain-ownership/get',
      method: 'post',
      data
    })
}
  
// 新增、更新投放域名
export function updateOwnership(data) {
    return request({
      baseURL: import.meta.env.VITE_APP_BASE_API1,
      url: '/domain-ownership/add-or-update',
      method: 'post',
      data
    })
}

// 获取域名详情
export function getDomainDetailById(id) {
  return request({
    baseURL: import.meta.env.VITE_APP_BASE_API1,
    url: `/domain-ownership/get-by-id/${id}`,
    method: 'get',
  })
}

// 获取连接组列表
export function getTeamLinkList(data) {
  return request({
    baseURL: import.meta.env.VITE_APP_BASE_API1,
    url: `/ownership-link/get-team-link-list`,
    method: 'post',
    data
  })
}
// 获取单个链接组信息
export function getTeamInfoById(id) {
  return request({
    baseURL: import.meta.env.VITE_APP_BASE_API1,
    url: `/ownership-link/get-team-link/${id}`,
    method: 'get',
  })
}
// 添加/更新连接组
export function updateTeamLink(data) {
  return request({
    baseURL: import.meta.env.VITE_APP_BASE_API1,
    url: `/ownership-link/add-or-update-team-link`,
    method: 'post',
    data
  })
}

// 获取连接组下面的所有链接
export function getAllLinkBygroup(teamPageId) {
  return request({
    baseURL: import.meta.env.VITE_APP_BASE_API1,
    url: `/ownership-link/get-all-links/${teamPageId}`,
    method: 'get',
  })
}

// 修改链接组使用状态
export function editTeamLinkStatus(params) {
  return request({
    baseURL: import.meta.env.VITE_APP_BASE_API1,
    url: `/ownership-link/update-team-link-status/${params.id}/${params.useStatus}`,
    method: 'get',
  })
}

// 修改链接使用状态
export function editLinkStatus(params) {
  return request({
    baseURL: import.meta.env.VITE_APP_BASE_API1,
    url: `/ownership-link/update-link-status/${params.id}/${params.useStatus}`,
    method: 'get',
  })
}


