// services/apiUrls.js

const BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000/api"; 

export const API_URLS = {
  auth: {
    login: `${BASE_URL}/auth/login`,
    register: `${BASE_URL}/auth/register`,
    forgotPassword: `${BASE_URL}/auth/forgot-password`,
    resetPassword: `${BASE_URL}/auth/reset-password`,
  },
  auction: {
    list: `${BASE_URL}/auction/list`,
    detail: (id) => `${BASE_URL}/auction/detail/${id}`, // dynamic
    create: `${BASE_URL}/auction/create`,
  },
  user: {
    profile: `${BASE_URL}/user/profile`,
    update: `${BASE_URL}/user/update`,
  },
};

export default API_URLS;
