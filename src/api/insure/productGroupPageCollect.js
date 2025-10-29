import request from "@/utils/request";
// 产品组页面集列表
export function getProductTeamList(data) {
  return request({
    baseURL: import.meta.env.VITE_APP_BASE_API1,
    url: "/product-page-team/get",
    method: "post",
    data,
  });
}
// 获取单个产品页面集信息
export function getProductTeamInfo(id) {
  return request({
    baseURL: import.meta.env.VITE_APP_BASE_API1,
    url: `/product-page-team/get/${id}`,
    method: "get",
  });
}
// 添加或更新产品页面集
export function addOrUpdateProductTeam(data) {
  return request({
    baseURL: import.meta.env.VITE_APP_BASE_API1,
    url: "/product-page-team/add-or-update",
    method: "post",
    data,
  });
}
// 根据产品组id和用途获取可用页面
export function getaddQueryPage(params) {
  return request({
    baseURL: import.meta.env.VITE_APP_BASE_API1,
    url: `/product-page-team/get-add-page-query/${params.productTeamId}/${params.purpose}`,
    method: "get",
  });
}
// 产品组页面集状态
export function getProductTeamPageStatus(params) {
  return request({
    baseURL: import.meta.env.VITE_APP_BASE_API1,
    url: `/product-page-team/update-product-page-team-status/${params.id}/${params.useStatus}`,
    method: "get",
  });
}