import { api } from "./api";

type SessionData = {
  email: string;
  password: string;
};

type RegisterData = {
  name: string;
  email: string;
  password: string;
};

type SessionResponse = {
  token: string;
  user: {
    id: string;
    name: string;
    email: string;
  };
};

export async function createSession(
  data: SessionData,
): Promise<SessionResponse> {
  try {
    const response = await api.post<SessionResponse>("session", data);
    console.log("Success: ", response.data);
    return response.data;
  } catch (error: any) {
    console.log(error.response?.data?.message || "Erro no login");
    throw error;
  }
}

export function setAuthToken(token: string) {
  api.defaults.headers.common["Authorization"] = `Bearer ${token}`;
}

export function clearAuthToken() {
  delete api.defaults.headers.common["Authorization"];
}

export async function createUser(data: RegisterData) {
  try {
    const response = await api.post("user", data);
    console.log("Usuário criado:", response.data);
    return response.data;
  } catch (error: any) {
    console.log(error.response?.data?.message || "Erro no cadastro");
    throw error;
  }
}
