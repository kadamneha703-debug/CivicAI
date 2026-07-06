import api from "./api";

export async function getDashboardStats() {
  const response = await api.get("/dashboard/stats");
  return response.data;
}

export async function getAnalytics() {
  const response = await api.get("/dashboard/analytics");
  return response.data;
}

export async function getComplaints(
  status = "",
  department = "",
  priority = ""
) {
  const response = await api.get("/complaints", {
    params: {
      status,
      department,
      priority,
    },
  });

  return response.data.data;
}

export async function getComplaintDetails(
  complaintId: string
) {
  const response = await api.get(
    `/complaints/${complaintId}`
  );

  return response.data.data;
}
export async function getActivity() {
  const response = await api.get("/dashboard/activity");
  return response.data;
}

export async function getCritical() {
  const response = await api.get("/dashboard/critical");
  return response.data;
}

export async function updateComplaint(
  complaintId: string,
  body: any
) {
  const response = await api.patch(
    `/complaints/${complaintId}`,
    body
  );

  return response.data;
}