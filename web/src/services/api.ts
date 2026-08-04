import axios from "axios";

export const api = axios.create({
  baseURL: "http://localhost:3333",
});

// Interceptor para adicionar token às requisições
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export interface Course {
  id: string;
  name: string;
  price: number;
  instrument: string;
  teacher: {
    id: string;
    name: string;
  };
  students: {
    id: string;
    name: string;
  }[];
}

export async function getCourses(): Promise<Course[]> {
  try {
    const response = await api.get<Course[]>("/courses");
    return response.data;
  } catch (error: any) {
    console.error(
      "Erro ao buscar cursos:",
      error.response?.data || error.message,
    );
    throw error;
  }
}
