import request from "@/utils/request";  
// 获取投放方式
  export function getDeliveryGet(params) {
    return request({
      baseURL: import.meta.env.VITE_APP_BASE_API1,
      url: `/delivery-method/get`,
      method: "get",
      params,
    });
}
// 新增/更新投放方式
export function updateDeliverymethod(data) {
  return request({
    baseURL: import.meta.env.VITE_APP_BASE_API1,
    url: `/delivery-method/add-or-update`,
    method: "post",
    data,
  });
}

// 获取投放板位
export function getDeliveryPlaceGet(data) {
  return request({
    baseURL: import.meta.env.VITE_APP_BASE_API1,
    url: `/delivery-position/get`,
    method: "post",
    data,
  });
}

// 新增/更新投放板位
export function updateDliveryPosition(data) {
  return request({
    baseURL: import.meta.env.VITE_APP_BASE_API1,
    url: `/delivery-position/add-or-update`,
    method: "post",
    data,
  });
}