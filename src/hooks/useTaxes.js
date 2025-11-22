import { useEffect, useState } from "react";
import { api } from "../services/api";

export function useTaxes() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchTaxes = async () => {
    try {
      setLoading(true);
      const res = await api.get("/taxes");
      setData(res.data || []);
    } catch (err) {
      console.error("fetchTaxes error", err);
    } finally {
      setLoading(false);
    }
  };

  const updateTax = async (id, payload) => {
    try {
      await api.put(`/taxes/${id}`, payload);
      // optimistic refresh
      await fetchTaxes();
    } catch (err) {
      console.error("updateTax error", err);
      throw err;
    }
  };

  useEffect(() => {
    fetchTaxes();
  }, []);

  return { data, loading, fetchTaxes, updateTax };
}
