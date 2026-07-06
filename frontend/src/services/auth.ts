import api from "./api";

export async function loginOfficer(
  email: string,
  password: string
) {

  const response = await api.post(
    "/auth/login",
    {
      email,
      password,
    }
  );

  return response.data;

}