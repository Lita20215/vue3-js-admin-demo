import request from "@/utils/request";  
// 获取业务
  export function getBusinessGet(params) {
    return request({
      baseURL: import.meta.env.VITE_APP_BASE_API1,
      url: `/business/get`,
      method: "get",
      params,
    });
}