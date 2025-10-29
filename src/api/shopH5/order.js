import request from '@/utils/request'
// 查询订单列表
export function getOrderList(params) {
    return request({
      url: '/mall/order/list',
      method: 'get',
      params
    })
  }
  
  // 订单退款
  export function refundOrder(data) {
    return request({
      url: '/mall/order/refund',
      method: 'put',
      data: data
    })
}

// 获取订单详情
export function getOrderDetail(params) {
    return request({
      url: `/mall/order/${params.orderId}`,
      method: 'get',
      // params
    })
}

// 修改订单地址
export function editOrderAddr(data) {
    return request({
      url: '/mall/order/address',
      method: 'put',
      data: data
    })
}

// 发货导出
export function ExportOrderList(params) {
  return request({
    url: `/mall/order/excel`,
    method: 'get',
    responseType: "arraybuffer",
    params
  })
}




