import request from "@/utils/request";
// 产品页面集合列表
export function productPageCollection(data) {
  return request({
    baseURL: import.meta.env.VITE_APP_BASE_API1,
    url: "/page-collection/get-product-page-collection",
    method: "post",
    data,
  });
}

// 新增/编辑产品集合页面
export function addProductPageCollection(data) {
  return request({
    baseURL: import.meta.env.VITE_APP_BASE_API1,
    url: "/page-collection/add-or-update-product-page-collection",
    method: "post",
    data,
  });
}
// 产品集合详情页面
export function detailProductPageCollection(id) {
  return request({
    baseURL: import.meta.env.VITE_APP_BASE_API1,
    url: `/page-collection/get-product-page-collection/${id}`,
    method: "get"
  });
}

// 内部页面列表
export function externalPageList(data) {
  return request({
    baseURL: import.meta.env.VITE_APP_BASE_API1,
    url: "/external-page/get",
    method: "post",
    data,
  });
}

// 新增/编辑内部页面
export function addUpdateExternalPage(data) {
  return request({
    baseURL: import.meta.env.VITE_APP_BASE_API1,
    url: "/external-page/add-or-update-external-page",
    method: "post",
    data,
  });
}

// 新增版本页面
export function addUpdateExternalVersion(data) {
  return request({
    baseURL: import.meta.env.VITE_APP_BASE_API1,
    url: "/external-page/add-or-update-external-page-version",
    method: "post",
    data,
  });
}

// 外部链接列表
export function externalLinkList(data) {
  return request({
    baseURL: import.meta.env.VITE_APP_BASE_API1,
    url: "/external-link/get",
    method: "post",
    data,
  });
}
// 新增/编辑外部链接列表
export function addUpdateExternalLink(data) {
  return request({
    baseURL: import.meta.env.VITE_APP_BASE_API1,
    url: "/external-link/add-or-update-external-link",
    method: "post",
    data,
  });
}


// 产品组管理-列表
export function productTeamList(data) {
  return request({
    baseURL: import.meta.env.VITE_APP_BASE_API1,
    url: "/product-team/get",
    method: "post",
    data,
  });
}

// 产品组管理-列表-新增
export function addUpdateProductTeam(data) {
  return request({
    baseURL: import.meta.env.VITE_APP_BASE_API1,
    url: "/product-team/add-or-update",
    method: "post",
    data,
  });
}

// 产品组管理-列表 - 使用状态
export function productUpdateStatus(id, status) {
  return request({
    baseURL: import.meta.env.VITE_APP_BASE_API1,
    url: `/product-team/update-status/${id}/${status}`,
    method: "get"
  });
}

// 产品组管理-列表 - 获取添加产品组时所需的子产品信息对应的的关系信息
export function subProductTeamInfo(id) {
  return request({
    baseURL: import.meta.env.VITE_APP_BASE_API1,
    url: `/product-team/get-sub-product-team-info/${id}`,
    method: "get"
  });
}

// 产品组管理-列表 - 获取单个产品组详情
export function productTeamGetId(id) {
  return request({
    baseURL: import.meta.env.VITE_APP_BASE_API1,
    url: `/product-team/get/${id}`,
    method: "get"
  });
}
// 核查是否具有相同的字段和id
export function checkDuplicateMainProductIds(data) {
  return request({
    baseURL: import.meta.env.VITE_APP_BASE_API1,
    url: "/product-team/check-duplicate-main-product-ids",
    method: "post",
    data,
  });
}
