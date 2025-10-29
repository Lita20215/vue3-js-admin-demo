import request from '@/utils/request'
import { parseStrEmpty } from "@/utils/ruoyi";

// 查询用户列表
export function listUser(params) {
  return request({
    baseURL: import.meta.env.VITE_APP_BASE_API1,
    url: '/user/get',
    method: 'get',
    params
  })
}

// 查询用户详细（废弃）
export function getUser(userId) {
  return request({
    url: '/system/user/' + parseStrEmpty(userId),
    method: 'get'
  })
}

// 新增用户
export function addUser(data) {
  return request({
    baseURL: import.meta.env.VITE_APP_BASE_API1,
    url: '/user/add',
    method: 'post',
    data: data
  })
}

// 修改用户
export function updateUser(data) {
  return request({
    baseURL: import.meta.env.VITE_APP_BASE_API1,
    url: '/user/update',
    method: 'post',
    data: data
  })
}

// 删除用户（废弃）
export function delUser(userId) {
  return request({
    url: '/system/user/' + userId,
    method: 'delete'
  })
}

// 用户密码重置
export function resetUserPwd(data) {
  return request({
    baseURL: import.meta.env.VITE_APP_BASE_API1,
    url: '/user/reset-password',
    method: 'post',
    data
  })
}
// 用户状态修改（废弃）
export function changeUserStatus(id, enabled) {
  const data = {
    id,
    enabled 
  }
  return request({
    baseURL: import.meta.env.VITE_APP_BASE_API1,
    url: '/api/account/edit-user-status',
    method: 'get',
    params: data
  })
}

// 查询用户个人信息（废弃）
export function getUserProfile() {
  return request({
    url: '/system/user/profile',
    method: 'get'
  })
}

// 修改用户个人信息（废弃）
export function updateUserProfile(data) {
  return request({
    url: '/system/user/profile',
    method: 'put',
    data: data
  })
}

// 用户密码修改
export function updateUserPwd(data) {
  return request({
    baseURL: import.meta.env.VITE_APP_BASE_API1,
    url: '/user/update-password',
    method: 'post',
    data
  })
}

// 用户头像上传（废弃）
export function uploadAvatar(data) {
  return request({
    url: '/system/user/profile/avatar',
    method: 'post',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    data: data
  })
}

// 查询授权角色（废弃）
export function getAuthRole(userId) {
  return request({
    url: '/system/user/authRole/' + userId,
    method: 'get'
  })
}

// 保存授权角色（废弃）
export function updateAuthRole(data) {
  return request({
    url: '/system/user/authRole',
    method: 'put',
    params: data
  })
}

// 查询部门下拉树结构（废弃）
export function deptTreeSelect() {
  return request({
    url: '/system/user/deptTree',
    method: 'get'
  })
}

// 更改用户
export function updateEnableStatus(id, enable) {
  return request({
    url: `/menu/update-enable-status/${id}/${enable}`,
    method: 'get'
  })
}
