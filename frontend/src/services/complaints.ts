import api from "./api";

export async function getComplaint(
  complaintId: string
) {
  const response = await api.get(
    `/complaints/${complaintId}`
  );

  return response.data.data;
}

export async function getAllComplaints() {
  const response = await api.get(
    "/complaints"
  );

  return response.data.data;
}