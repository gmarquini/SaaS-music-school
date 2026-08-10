import axios from "axios";
import { api } from "./api";

export type School = {
  name: string;
  rooms: string[];
};

type CreateSchoolResponse = {
  school: School;
};

type ErrorResponse = {
  message: string;
};

export class SchoolServices {
  async createSchool({ name, rooms }: School): Promise<School> {
    try {
      const response = await api.post<CreateSchoolResponse>("/school", {
        name,
        rooms,
      });

      return response.data.school;
    } catch (error: unknown) {
      if (axios.isAxiosError<ErrorResponse>(error)) {
        console.log(error.response?.data.message ?? "Erro ao criar escola");
      } else {
        console.log("erro inesperado");
      }

      throw error;
    }
  }
}
