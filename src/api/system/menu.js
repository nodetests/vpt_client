import request from '@/utils/request'
export function getMenuList(params) {
    return request({
        url: 'api/menu/list',
        method: 'get',
        params:params,
    })
}
export const addMenuList = (data) => {
    return request({
        url: 'api/menu/add',
        method: 'post',
        data,
    })
}
export const updateMenuList = (data) => {
    return request({
        url: 'api/menu/update',
        method: 'post',
        data,
    })
}
export const deleteMenuList = (data) => {
    return request({
        url: 'api/menu/delete',
        method: 'post',
        data,
    })
}

// export const getMenuList = (data) => {
//     return request({
//         url: '/api/menu/list',
//         method: 'post',
//         data,
//     })
// }
// export function exportActivity(params) {
//     return fileDownloadRequest({
//         url: '/api/activityText/exportActivity',
//         method: 'get',
//         params:params,
//         responseType: 'arraybuffer'
//     })
// }
// export function getAllActivityEnumList(data) {
//     return moduleRequest({
//         url: '/api/activityText/getAllActivityEnumList',
//         method: 'post',
//         data,
//     })
// }
