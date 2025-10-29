import request from "@/utils/request";
// 添加或更新渠道公司
export function updateChannel(data) {
    return request({
      baseURL: import.meta.env.VITE_APP_BASE_API1,
      url: "/channel/add-or-update",
      method: "post",
      data,
    });
  }
  // 获取渠道公司列表
  export function getChannelList(data) {
    return request({
      baseURL: import.meta.env.VITE_APP_BASE_API1,
      url: "/channel/get-channel-company",
      method: "post",
      data,
    });
  }
  // 根据ID获取渠道公司信息
  export function getChannelById(params) {
    return request({
      baseURL: import.meta.env.VITE_APP_BASE_API1,
      url: `/channel/get-channel-company/${id}`,
      method: "get",
      params,
    });
}

    