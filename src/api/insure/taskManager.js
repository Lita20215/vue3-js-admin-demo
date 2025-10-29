import request from '@/utils/request'
// import { parseStrEmpty } from "@/utils/ruoyi";
// 保司-协议
// 保司列表
export function getInsuranceCompany(params) {
  return request({
    baseURL: import.meta.env.VITE_APP_BASE_API1,
    url: '/insurance-agents/get-insurance-company',
    method: 'get',
    params
  })
}

// 新增保司
export function addInsuranceCompany(data) {
  return request({
    baseURL: import.meta.env.VITE_APP_BASE_API1,
    url: '/insurance-agents/add-insurance-company',
    method: 'post',
    data
  })
}

// 编辑保司
export function updateInsuranceCompany(data) {
  return request({
    baseURL: import.meta.env.VITE_APP_BASE_API1,
    url: '/insurance-agents/update-insurance-company',
    method: 'post',
    data
  })
}

// add  协议
export function addAgreementTerms(data) {
  return request({
    baseURL: import.meta.env.VITE_APP_BASE_API1,
    url: '/agreement-terms/add-agreement-terms',
    method: 'post',
    data
  })
}
// 编辑协议
export function updateAgreementTerms(data) {
  return request({
    baseURL: import.meta.env.VITE_APP_BASE_API1,
    url: '/agreement-terms/update-agreement-terms',
    method: 'post',
    data
  })
}
// 获取协议-协议 -list
export function getAgreementTerms(params) {
  return request({
    baseURL: import.meta.env.VITE_APP_BASE_API1,
    url: '/agreement-terms/get-agreement-terms',
    method: 'get',
    params
  })
}
// 协议 状态
export function getAgreementEnable(params) {
  return request({
    baseURL: import.meta.env.VITE_APP_BASE_API1,
    // url: '/agreement-terms/update-enable',
    url: `/agreement-terms/update-enable/${params.id}/${params.enable}`,
    method: 'get',
    params
  })
}
// 删除获取协议-协议
export function delAgreementTerms(id) {
  return request({
    baseURL: import.meta.env.VITE_APP_BASE_API1,
    url: `/agreement-terms/del-agreement-terms/${id}`,
    method: 'delete'
  })
}
//保险代理list
export function getAgreementTermss(params) {
  return request({
    baseURL: import.meta.env.VITE_APP_BASE_API1,
    url: '/agreement-terms/get-agreement-terms',
    method: 'get',
    params
  })
}
// add  经代
export function addInsuranceAgent(data) {
  return request({
    baseURL: import.meta.env.VITE_APP_BASE_API1,
    url: '/insurance-agents/add-insurance-agent',
    method: 'post',
    data
  })
}
// 编辑 经代
export function updateInsuranceAgent(data) {
  return request({
    baseURL: import.meta.env.VITE_APP_BASE_API1,
    url: '/insurance-agents/update-insurance-agent',
    method: 'post',
    data
  })
}

//保险代理信息 -详情
export function getInsuranceAgent(params) {
  return request({
    baseURL: import.meta.env.VITE_APP_BASE_API1,
    url: '/insurance-agents/get-insurance-agent',
    method: 'get',
    params
  })
}