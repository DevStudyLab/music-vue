import request from '@/utils/request';

export function getCommentList(query) {
    return request({
        url: '/music/comment',
        method: 'get',
        params: query
    });
}

export function deleteComment(ids) {
    return request({
        url: '/music/comment/' + ids,
        method: 'delete'
    });
} 