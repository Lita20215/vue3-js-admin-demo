import request from '@/utils/request'
// 子产品列表
export function subProductsList(data) {
  return request({
    baseURL: import.meta.env.VITE_APP_BASE_API1,
    url: '/insurance-sub-products/get',
    method: 'post',
    data
  })
}

// 新增子产品
export function addSubProducts(data) {
  return request({
    baseURL: import.meta.env.VITE_APP_BASE_API1,
    url: '/insurance-sub-products/add',
    method: 'post',
    data
  })
}

// 编辑子产品
export function updateSubProducts(data) {
  return request({
    baseURL: import.meta.env.VITE_APP_BASE_API1,
    url: '/insurance-sub-products/update',
    method: 'post',
    data
  })
}
// 查看子产品信息
export function getSubProducts(subProductId) {
  return request({
    baseURL: import.meta.env.VITE_APP_BASE_API1,
    url: `/insurance-sub-products/get/${subProductId}`,
    method: 'get'
  })
}

//  费率列表短险展示（列表使用）
export function rateInfo(id) {
  return request({
    baseURL: import.meta.env.VITE_APP_BASE_API1,
    url: `/insurance-sub-products/rate-info/${id}`,
    method: 'get'
  })
}
//  启用开关展示（列表使用）
export function updateEnable(params) {
  console.log(params, ')))')
  return request({
    baseURL: import.meta.env.VITE_APP_BASE_API1,
    url: `/insurance-sub-products/update-enable/${params.id}/${params.enable}`,
    method: 'get',
  })
}
// 上传并且解析费率的excel 文件
export function uploadRate(data, id) {
  return request({
    baseURL: import.meta.env.VITE_APP_BASE_API1,
    url: `/insurance-sub-products/upload-rate?id=${id}`,
    method: 'post',
    data,
    headers: {
      'Content-Type': 'multipart/form-data'
    },
  })
}

//  费率列表短险展示table   tabs 使用
export function rateManage(params) {
  return request({
    baseURL: import.meta.env.VITE_APP_BASE_API1,
    url: `/insurance-sub-products/rate-manage`,
    method: 'get',
    params
  })
}


// 功能展示
// 更新功能配置
export function updateFeatures(data) {
  return request({
    baseURL: import.meta.env.VITE_APP_BASE_API1,
    url: '/insurance-sub-products/update-features',
    method: 'post',
    data
  })
}

//  进入功能配置 tabs 使用
export function getFeatures(params) {
  return request({
    baseURL: import.meta.env.VITE_APP_BASE_API1,
    url: `/insurance-sub-products/get-features`,
    method: 'get',
    params
  })
}

// 查找关系
export function getRelation(subProductId) {
  return request({
    baseURL: import.meta.env.VITE_APP_BASE_API1,
    url: `/insurance-sub-products/get-relation/${subProductId}`,
    method: 'get'
  })
}
//  复制功能和运营创建功能
export function getDataCopy(subProductId, copyType) {
  return request({
    baseURL: import.meta.env.VITE_APP_BASE_API1,
    url: `/insurance-sub-products/copy/${subProductId}/${copyType}`,
    method: 'get'
  })
}
// 获取子产品关系详情
export function relationInfo(subProductId) {
  return request({
    baseURL: import.meta.env.VITE_APP_BASE_API1,
    url: `/insurance-products-relation/relation-info/${subProductId}`,
    method: 'get'
  })
}