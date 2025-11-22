import axios from "axios";

export const api = axios.create({
  baseURL: "https://685013d7e7c42cfd17974a33.mockapi.io",
  headers: {
    "Content-Type": "application/json"
  }
});
