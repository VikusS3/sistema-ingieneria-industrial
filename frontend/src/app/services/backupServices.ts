/* eslint-disable @typescript-eslint/no-explicit-any */
import api from "@/src/app/lib/axiosConfig";
import { handleError } from "../utils/errorHandler";

export const generateBackup = async (): Promise<any> => {
  try {
    const response = await api.post("/backup/generate");
    return response.data;
  } catch (error) {
    handleError(error);
    throw error;
  }
};

export const listBackups = async (): Promise<any> => {
  try {
    const response = await api.get("/backup/list");
    return response.data;
  } catch (error) {
    handleError(error);
    throw error;
  }
};
