import request from '@/utils/request'

/** 列表：page, page_size, start_time, end_time */
export const getTrendList = (data) => {
  return request({
    url: '/api/market/trend_list',
    method: 'post',
    data
  })
}

export const addTrend = (data) => {
  return request({
    url: '/api/market/trend_add',
    method: 'post',
    data
  })
}

export const updateTrend = (data) => {
  return request({
    url: '/api/market/trend_update',
    method: 'post',
    data
  })
}

export const deleteTrend = (data) => {
  return request({
    url: '/api/market/trend_delete',
    method: 'post',
    data
  })
}
