

 const BASE_URL = "https://route-posts.routemisr.com";
 const POSTS_ENDPOINT = "posts";
import axios from "axios";

export async function getAllPosts() {
return axios.request({
  url: `${BASE_URL}/${POSTS_ENDPOINT}`,
  method:"GET",
  headers: {
      Authorization: `Bearer ${localStorage.getItem("userToken")}`
    },
    params: {
      sort: "-createdAt"
    }
})
 };
 
export async function getSinglePosts(id) {
return axios.request({
  url: `${BASE_URL}/${POSTS_ENDPOINT}/${id}`,
  method:"GET",
  headers: {
      Authorization: `Bearer ${localStorage.getItem("userToken")}`
    },
})
 };
export async function createPost(data) {
return axios.request({
  url: `${BASE_URL}/${POSTS_ENDPOINT}`,
  method:"POST",
  headers: {
      Authorization: `Bearer ${localStorage.getItem("userToken")}`
    },
    data :data
})
 };

 export function deletePost(postId) {
  return axios({
    method: "DELETE",
    url: `https://route-posts.routemisr.com/posts/${postId}`,
    headers: {
      token: localStorage.getItem("userToken"),
    },
  });
}



export async function updatePost(postId, data) {
  return axios.request({
    url: `https://route-posts.routemisr.com/posts/${postId}`,
    method: "PUT",
    headers: {
      Authorization: `Bearer ${localStorage.getItem("userToken")}`
    },
    data: data
  });
}
