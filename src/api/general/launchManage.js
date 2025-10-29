import request from "@/utils/request";
// 获取所有投放渠道列表
export function getDeliveryList(data) {
  return request({
    baseURL: import.meta.env.VITE_APP_BASE_API1,
    url: "/channel/get-delivery-channel",
    method: "post",
    data,
  });
}
// 添加、修改投放渠道
export function updateDelivery(data) {
  return request({
    baseURL: import.meta.env.VITE_APP_BASE_API1,
    url: "/channel/delivery-channel-add-or-update",
    method: "post",
    data,
  });
}
// 获取单个投放渠道列表
export function getDeliveryById(id) {
  return request({
    baseURL: import.meta.env.VITE_APP_BASE_API1,
    url: `/channel/get-delivery-channel/${id}`,
    method: "get",
  });
}

