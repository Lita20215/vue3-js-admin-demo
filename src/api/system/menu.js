import request from '@/utils/request'

// 查询菜单列表
export function listMenu(params) {
  return request({
    baseURL: import.meta.env.VITE_APP_BASE_API1,
    url: '/menu/get',
    method: 'get',
    params
  })
}

// // 查询菜单详细
// export function getMenu(menuId) {
//   return request({
//     url: '/system/menu/' + menuId,
//     method: 'get'
//   })
// }

// // 查询菜单下拉树结构
// export function treeselect() {
//   return request({
//     url: '/system/menu/treeselect',
//     method: 'get'
//   })
// }

// // 根据角色ID查询菜单下拉树结构
// export function roleMenuTreeselect(roleId) {
//   return request({
//     baseURL: import.meta.env.VITE_APP_BASE_API1,
//     url: '/api/account/get-role-by-id?roleId=' + roleId,
//     method: 'get'
//   })
// }

// 新增菜单
export function addMenu(data) {
  return request({
    baseURL: import.meta.env.VITE_APP_BASE_API1,
    url: '/menu/add',
    method: 'post',
    data: data
  })
}

// 修改菜单
export function updateMenu(data) {
  return request({
    baseURL: import.meta.env.VITE_APP_BASE_API1,
    url: '/menu/update',
    method: 'post',
    data: data
  })
}

// // 删除菜单
// export function delMenu(id) {
//   return request({
//     baseURL: import.meta.env.VITE_APP_BASE_API1,
//     url: '/api/account/del-menu?id=' + id,
//     method: 'get'
//   })
// }
