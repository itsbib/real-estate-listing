import axios from "axios";

const API_URL = "http://localhost:8000";

export const getListings = async (params: any) => {
  const { data } = await axios.get(`${API_URL}/listings`, { params });
  return data;
};

export const getListingById = async (id: string, isAdmin = false) => {
  const { data } = await axios.get(`${API_URL}/listings/${id}`, {
    params: { isAdmin },
  });
  return data;
};
