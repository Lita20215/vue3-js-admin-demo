import request from "@/utils/request";
// 枚举值类型
// 产品 主产品
export function getProductDict(params) {
  return request({
    baseURL: import.meta.env.VITE_APP_BASE_API1,
    url: "/select/get-select-product",
    method: "get",
    params,
  });
}
//  产品 子产品
export function getSubproductDict(params) {
  return request({
    baseURL: import.meta.env.VITE_APP_BASE_API1,
    url: "/select/get-sub-product",
    method: "get",
    params,
  });
}
// 产品 子产品(获取主产品下面所有的经代 子产品关系使用)
export function getByproductDict(params) {
  return request({
    baseURL: import.meta.env.VITE_APP_BASE_API1,
    url: `/select/get-agent-by-main-product/${params.mainProductId}`,
    method: "get",
    params,
  });
}
// 品类
export function getCategoryDict(params) {
  return request({
    baseURL: import.meta.env.VITE_APP_BASE_API1,
    url: `/select/get-select-category/${params.categoryLevel}`,
    method: "get",
    params,
  });
}
// 险种(投保类型)
export function getTypeDict(params) {
  return request({
    baseURL: import.meta.env.VITE_APP_BASE_API1,
    url: "/select/get-insurable-type",
    method: "get",
    params,
  });
}
// 经代
export function getAgentDict(params) {
  return request({
    baseURL: import.meta.env.VITE_APP_BASE_API1,
    url: "/select/get-insurance-agent-info",
    method: "get",
    params,
  });
}
// 保司 （保险类型）  // 公司
export function getCompanyDict(params) {
  return request({
    baseURL: import.meta.env.VITE_APP_BASE_API1,
    url: "/select/get-insurance-company-info",
    method: "get",
    params,
  });
}
// 根据保司ID获取该公司的主产品列表 用于添加关系联动
export function getCompanyidDict(params) {
  return request({
    baseURL: import.meta.env.VITE_APP_BASE_API1,
    url: `/select/get-select-product-by-company/${params.companyId}`,
    method: "get",
    params,
  });
}
// 根据代理ID和主产品ID获取子产品列表  子产品关系使用
export function getsubCompanyidDict(params) {
  return request({
    baseURL: import.meta.env.VITE_APP_BASE_API1,
    url: `/select/get-sub-product-by-agent/${params.agentId}/${params.mainProductId}/${params.insurableType}`,
    method: "get",
    params,
  });
}

// 根据代理ID获取住产品
export function getMainProductByAgent(params) {
  return request({
    baseURL: import.meta.env.VITE_APP_BASE_API1,
    url: `/select/get-main-product-by-agent/${params.agentId}`,
    method: "get",
  });
}

// 保险类型所有
export function getTypeinfoDict(params) {
  return request({
    baseURL: import.meta.env.VITE_APP_BASE_API1,
    url: "/select/get-insurance-type-info",
    method: "get",
    params,
  });
}
// 获取支付方式下拉框选项
export function getPaymentDict(params) {
  return request({
    baseURL: import.meta.env.VITE_APP_BASE_API1,
    url: "/select/get-payment-method",
    method: "get",
    params,
  });
}
// 状态
export function getStatusDict(params) {
  return request({
    baseURL: import.meta.env.VITE_APP_BASE_API1,
    url: "/select/get-use-status",
    method: "get",
    params,
  });
}

// 用户信息
export function getUseSelectDict(params) {
  return request({
    baseURL: import.meta.env.VITE_APP_BASE_API1,
    url: "/select/get-user-select",
    method: "get",
    params,
  });
}

// 产品类型
export function mainProductTypeSelect(params) {
  return request({
    baseURL: import.meta.env.VITE_APP_BASE_API1,
    url: "/select/get-main-product-type-select",
    method: "get",
    params,
  });
}
// 投放方式
export function getDeliveryMethodSelect(params) {
  return request({
    baseURL: import.meta.env.VITE_APP_BASE_API1,
    url: "/select/get-delivery-method-select",
    method: "get",
    params,
  });
}
// 投放板位
export function getDeliveryPositionSelect(params) {
  return request({
    baseURL: import.meta.env.VITE_APP_BASE_API1,
    url: "/select/get-delivery-position-select",
    method: "get",
    params,
  });
}

// 获取渠道类型下拉框选择
export function getChannelTypeSelect(params) {
  return request({
    baseURL: import.meta.env.VITE_APP_BASE_API1,
    url: `/select/get-delivery-channel-type-select`,
    method: "get",
    params,
  });
}

// 获取投放方式和板位二级联动
export function getMethodAndPositionSelect(params) {
  return request({
    baseURL: import.meta.env.VITE_APP_BASE_API1,
    url: `/select/get-delivery-method-and-position-select`,
    method: "get",
    params,
  });
}

// 获取域名类型
export function getDomainTypeSelect(params) {
  return request({
    baseURL: import.meta.env.VITE_APP_BASE_API1,
    url: `/select/get-domain-type-select`,
    method: "get",
    params,
  });
}
// 获取产品组下拉
export function getProductTeamSelect(params) {
  return request({
    baseURL: import.meta.env.VITE_APP_BASE_API1,
    url: `/select/get-product-team-select`,
    method: "get",
    params,
  });
}

// 域名下拉
export function getDomainSelect(params) {
  return request({
    baseURL: import.meta.env.VITE_APP_BASE_API1,
    url: `/select/get-domain-select`,
    method: "get",
    params,
  });
}
// 域名归属
export function getDomainOwnerSelect(params) {
  return request({
    baseURL: import.meta.env.VITE_APP_BASE_API1,
    url: `/select/get-domain-ownership`,
    method: "get",
    params,
  });
}
// 投放域名
export function getDeliveryDomainSelect(params) {
  return request({
    baseURL: import.meta.env.VITE_APP_BASE_API1,
    url: `/select/get-domain-ownership-select`,
    method: "get",
    params,
  });
}
// 内容类型
export function getContentTypeSelect(params) {
  return request({
    baseURL: import.meta.env.VITE_APP_BASE_API1,
    url: `/select/get-content-type-select`,
    method: "get",
    params,
  });
}

// 所属业务
export function getBusinessSelect(params) {
  return request({
    baseURL: import.meta.env.VITE_APP_BASE_API1,
    url: `/select/get-business-select`,
    method: "get",
    params,
  });
}

// 渠道公司
export function getChannelCompSelect(params) {
  return request({
    baseURL: import.meta.env.VITE_APP_BASE_API1,
    url: `/select/get-channel-select`,
    method: "get",
    params,
  });
}
// 外部链接名称下拉框
export function getExternalLinkSelect(params) {
  return request({
    baseURL: import.meta.env.VITE_APP_BASE_API1,
    url: `/select/get-external-link-select`,
    method: "get",
    params,
  });
}

// 外部页面集二级联动
export function getExternalPageSelect(params) {
  return request({
    baseURL: import.meta.env.VITE_APP_BASE_API1,
    url: `/select/get-external-page-select`,
    method: "get",
    params,
  });
}

// 产品页面集
export function getProductPageTeamSelect(params) {
  return request({
    baseURL: import.meta.env.VITE_APP_BASE_API1,
    url: `/select/get-product-page-team-select`,
    method: "get",
    params,
  });
}

// 投放渠道下拉
export function getdeliveryMethodIdSelect(deliveryMethodId) {
  return request({
    baseURL: import.meta.env.VITE_APP_BASE_API1,
    url: `/select/get-delivery-channel-select/${deliveryMethodId}`,
    method: "get",
  });
}




