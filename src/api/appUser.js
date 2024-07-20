import request from '@/utils/request'

export function getUserList(params) {
  return request({
    url: '/music/user',
    method: 'get',
    params
  })
}

export function updateUser(data) {
  return request({
    url: '/music/user',
    method: 'put',
    data
  })
}

export function deleteUsers(ids) {
  return request({
    url: '/music/user/' + ids,
    method: 'delete',
  })
}

export function addUser(data) {
  return request({
    url: '/music/user',
    method: 'post',
    data
  })
}
