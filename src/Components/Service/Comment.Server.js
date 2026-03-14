import React from 'react'
import axios from "axios";



export function createComment(data, postId) {
  return axios.request({
    url: `https://route-posts.routemisr.com/posts/${postId}/comments`,
    method: "POST",

    headers: {
      Authorization: `Bearer ${localStorage.getItem("userToken")}`,
    },
    data: data
  }
  );
}



export function getPostComment(postId) {
  return axios.request({
    url: `https://route-posts.routemisr.com/posts/${postId}/comments`,
    method: "GET",

    headers: {
      Authorization: `Bearer ${localStorage.getItem("userToken")}`,
    },

  }
  );
}
export function deleteComment(postId, commentId) {
  return axios.request({
    url: `https://route-posts.routemisr.com/posts/${postId}/comments/${commentId}`,
    method: "DELETE",

    headers: {
      Authorization: `Bearer ${localStorage.getItem("userToken")}`,
    },

  }
  );
}

export function updateComment(postId, commentId, data) {
  return axios.request({
    url: `https://route-posts.routemisr.com/posts/${postId}/comments/${commentId}`,
    method: "PUT",
    headers: {
      Authorization: `Bearer ${localStorage.getItem("userToken")}`,
    },
    data: data
  });
}