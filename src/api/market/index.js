import request from '@/utils/request'

export const analyzeAdver = (data) => {
    return request({
        url: 'api/adver/analyze',
        method: 'post',
        data,
    })
}