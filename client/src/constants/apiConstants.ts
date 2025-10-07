const ENDPOINTS = {
  GET_REVIEWS: (page: number, limit: number, search: string) =>
    `/api/reviews?page=${page}&limit=${limit}&search=${search}`,
  ADD_REVIEW: "/api/reviews",
  DELETE_REVIEW: (id: string) => `/api/reviews/${id}`,
  LOGIN: "/api/users/login",
  REGISTER: "/api/users/register",
};

export default ENDPOINTS;
