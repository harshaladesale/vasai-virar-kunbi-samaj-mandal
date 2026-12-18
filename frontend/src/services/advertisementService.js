
import API from "./api";

// Get all advertisements
export const getAdvertisements = async () => {
  const response = await API.get("/advertisements");
  return response.data;
};

// Add advertisement
export const addAdvertisement = async (formData) => {
  const response = await API.post("/advertisements", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return response.data;
};

// Delete advertisement
export const deleteAdvertisement = async (id) => {
  const response = await API.delete(`/advertisements/${id}`);
  return response.data;
};

// Admin login
export const adminLogin = async (username, password) => {
  const response = await API.post("/admin/login", {
    username,
    password,
  });

  return response.data;
};
