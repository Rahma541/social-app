
import axios from "axios";

export async function getUserPosts(userId) {
  return axios.request({
    url: `https://route-posts.routemisr.com/users/${userId}/posts`,
    method: "GET",
    headers: {
      Authorization: `Bearer ${localStorage.getItem("userToken")}`
    },

  })
};
export async function getProfileInfo() {
  return axios.request({
    url: `https://route-posts.routemisr.com/users/profile-data `,
    method: "GET",
    headers: {
      Authorization: `Bearer ${localStorage.getItem("userToken")}`
    },

  })
};