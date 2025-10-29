//
import request from "@/utils/request";
// 险种列表
export function getTypeList(params) {
  return request({
    baseURL: import.meta.env.VITE_APP_BASE_API1,
    url: "/insurance-products/get-insurance-type",
    method: "get",
    params,
  });
}

// 新增险种
export function addType(data) {
  return request({
    baseURL: import.meta.env.VITE_APP_BASE_API1,
    url: "/insurance-products/add-insurance-type",
    method: "post",
    data,
  });
}
// 编辑险种
export function updateType(data) {
  return request({
    baseURL: import.meta.env.VITE_APP_BASE_API1,
    url: "/insurance-products/update-insurance-type",
    method: "post",
    data,
  });
}
// 品类列表
export function getCategoryList(params) {
  return request({
    baseURL: import.meta.env.VITE_APP_BASE_API1,
    url: "/insurance-products/get-insurance-category",
    method: "get",
    params,
  });
}

// 新增品类
export function addCategory(data) {
  return request({
    baseURL: import.meta.env.VITE_APP_BASE_API1,
    url: "/insurance-products/add-insurance-category",
    method: "post",
    data,
  });
}
// 编辑品类
export function updateCategory(data) {
  return request({
    baseURL: import.meta.env.VITE_APP_BASE_API1,
    url: "/insurance-products/update-insurance-category",
    method: "post",
    data,
  });
}
// 主产品列表
export function getProductList(data) {
  return request({
    baseURL: import.meta.env.VITE_APP_BASE_API1,
    url: "/insurance-products/get-insurance-product",
    method: "post",
    data,
  });
}
// 新增主产品
export function addProduct(data) {
  return request({
    baseURL: import.meta.env.VITE_APP_BASE_API1,
    url: "/insurance-products/add-insurance-product",
    method: "post",
    data,
  });
}
// 编辑主产品
export function updateProduct(data) {
  return request({
    baseURL: import.meta.env.VITE_APP_BASE_API1,
    url: "/insurance-products/update-insurance-product",
    method: "post",
    data,
  });
}
// 状态主产品
export function updateEnable(params) {
  return request({
    baseURL: import.meta.env.VITE_APP_BASE_API1,
    url: `/insurance-products/update-enable/${params.mainProductId}/${params.enabled}`,
    method: "get",
    params,
  });
}


// 可以添加的类型
export function availableType(params) {
  return request({
    baseURL: import.meta.env.VITE_APP_BASE_API1,
    url: `/insurance-products-relation/available/${params.subProductId}`,
    method: "get"
  });
}
// 产品关系添加
export function adRelation(data) {
  return request({
    baseURL: import.meta.env.VITE_APP_BASE_API1,
    url: "/insurance-products-relation/add",
    method: "post",
    data,
  });
}
// 产品关系编辑
export function updateRelation(data) {
  return request({
    baseURL: import.meta.env.VITE_APP_BASE_API1,
    url: "/insurance-products-relation/update",
    method: "post",
    data,
  });
}
// 产品关系列表
export function getRelationList(data) {
  return request({
    baseURL: import.meta.env.VITE_APP_BASE_API1,
    url: "/insurance-products-relation/get",
    method: "POST",
    data,
  });
}