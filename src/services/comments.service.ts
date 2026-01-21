import axiosInstance from "./axiosInstance";
import { API_ENDPOINTS } from "./apiEndpoints";

export const fetchComments = async () => {
  const response = await axiosInstance.get(API_ENDPOINTS.COMMENTS);
  return response.data;
};

