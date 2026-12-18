
import API from "./api";

// Submit enquiry
export const submitEnquiry = async (enquiryData) => {
  const response = await API.post("/enquiries", enquiryData);
  return response.data;
};

// Get all enquiries
export const getAllEnquiries = async () => {
  const response = await API.get("/enquiries");
  return response.data;
};

// Update enquiry status
export const updateEnquiryStatus = async (id, status) => {
  const response = await API.patch(`/enquiries/${id}/status`, {
    status,
  });
  return response.data;
};

// Delete enquiry
export const deleteEnquiry = async (id) => {
  const response = await API.delete(`/enquiries/${id}`);
  return response.data;
};
