import { api } from "./index";
export const getAllCategories = async ({
  page,
  limit,
  collectionId,
  keyword,
  sort,
} = {}) => {
  try {
    const params = {};

    if (page) params.page = page;
    if (limit) params.limit = limit;

    if (collectionId) params.collection = collectionId;

    if (keyword) params.keyword = keyword;
    if (sort) params.sort = sort;

    const res = await api.get("/categories", { params });
    return res.data;
  } catch (error) {
    console.error("Get categories error:", error);
    throw error;
  }
};
export const getCategory = async (id) => {
  try {
    const res = await api.get(`/categories/${id}`);
    return res?.data?.category || res?.data?.data?.category || null;
  } catch (error) {
    console.error("Get category error:", error);
    throw error;
  }
};

export const createCategory = async (data) => {
  try {
    console.log("📤 Creating category:", data);
    const res = await api.post("/categories", data);
    console.log("✅ Create category success:", res.data);
    return res?.data?.category || res?.data?.data?.category || null;
  } catch (error) {
    console.error("❌ Create category error:", error.response?.data || error);
    throw error;
  }
};

export const updateCategory = async (id, data) => {
  try {
    console.log("📤 Updating category:", id, data);
    const res = await api.patch(`/categories/${id}`, data);
    console.log("✅ Update category success:", res.data);
    return res?.data?.category || res?.data?.data?.category || null;
  } catch (error) {
    console.error("❌ Update category error:", error.response?.data || error);
    throw error;
  }
};

export const deleteCategory = async (id) => {
  try { 
    console.log("📤 Deleting category:", id);
    await api.delete(`/categories/${id}`);
    console.log("✅ Delete category success:", id);
    return id;
  } catch (error) {
    console.error("❌ Delete category error:", error.response?.data || error);
    throw error;
  }
};
