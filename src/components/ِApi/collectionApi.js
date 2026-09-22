import { api } from "./index";

export const getAllCollections = async () => {
  try {
    const res = await api.get("/collections");
    return res.data;
  } catch (error) {
    console.error(
      "❌ Get collections error:",
      error.response?.data || error.message,
    );
    return []; // Return empty array instead of throwing
  }
};
export const getCollection = async (id) => {
  try {
    const res = await api.get(`/collections/${id}`);
    return res?.data;
  } catch (error) {
    console.error("Get collection error:", error);
    throw error;
  }
};

export const createCollection = async (data) => {
  try {
    console.log("Creating collection:", data);
    const res = await api.post("/collections", data);
    console.log("Create success:", res.data);
    return res?.data?.collection || res?.data?.data?.collection || null;
  } catch (error) {
    console.error("Create collection error:", error.response?.data || error);
    throw error;
  }
};

export const updateCollection = async (id, data) => {
  try {
    console.log("Updating collection:", id, data);
    const res = await api.patch(`/collections/${id}`, data);
    console.log("Update success:", res.data);
    return res?.data?.collection || res?.data?.data?.collection || null;
  } catch (error) {
    console.error("Update collection error:", error.response?.data || error);
    throw error;
  }
};

export const deleteCollection = async (id) => {
  try {
    console.log("Deleting collection:", id);
    await api.delete(`/collections/${id}`);
    console.log("Delete success:", id);
    return id;
  } catch (error) {
    console.error("Delete collection error:", error.response?.data || error);
    throw error;
  }
};
