import request from "@/utils/request";  
// 获取业务信息
  export function getBusinessGet(params) {
    return request({
      baseURL: import.meta.env.VITE_APP_BASE_API1,
      url: `/business/get`,
      method: "get",
      params,
    });
}
// 新增/更新业务信息
export function updateBusiness(data) {
  return request({
    baseURL: import.meta.env.VITE_APP_BASE_API1,
    url: `/business/add-or-update`,
    method: "post",
    data,
  });
}


// 获取域名
export function getDomainGet(data) {
    return request({
      baseURL: import.meta.env.VITE_APP_BASE_API1,
      url: `/domain/get`,
      method: "post",
      data,
    });
  }
  
  // 新增/更新域名
  export function updateDomain(data) {
    return request({
      baseURL: import.meta.env.VITE_APP_BASE_API1,
      url: `/domain/add-or-update`,
      method: "post",
      data,
    });
}


  // 根据域名ID获取域名详细信息
  export function getDomainByid(id) {
    return request({
      baseURL: import.meta.env.VITE_APP_BASE_API1,
      url: `/domain/get/${id}`,
      method: "get",
    });
}
  
// 根据域名id修改域名的启用状态
export function updateDomainStatus(params) {
  return request({
    baseURL: import.meta.env.VITE_APP_BASE_API1,
    url: `/domain/update-enable/${params.id}/${params.enable}`,
    method: "get",
  });
}
