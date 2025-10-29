import request from '@/utils/request'
// 查询商品
export function getGoodsList(params) {
    return request({
        url: '/mall/goods',
        method: 'get',
        params
      })
}

// 更新商品信息
export function updateGoods(data) {
    return request({
        url: '/mall/goods',
        method: 'put',
        data: data
    })
}

// 获取商品详情
export function getGoodDetail(id) {
    return request({
        url: `/mall/goods/${id}`,
        method: 'get'
    })
}



