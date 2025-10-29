import request from '@/utils/request'
//获取所有角色
export function rolegetall(params) {
  return request({
    baseURL: import.meta.env.VITE_APP_BASE_API1,
    url: '/role-menu/get',
    method: 'get',
    params
  })
}
// 编辑角色关联菜单
export function EditRoleMenu(data) {
  return request({
    baseURL: import.meta.env.VITE_APP_BASE_API1,
    url: '/role-menu/update',
    method: 'POST',
    data
  })
}
// 根据角色关联菜单
export function GetByRoleId(roleId) {
  return request({
    baseURL: import.meta.env.VITE_APP_BASE_API1,
    url: '/api/account/get-role-by-id?roleId=' + roleId,
    method: 'get',
  })
}

