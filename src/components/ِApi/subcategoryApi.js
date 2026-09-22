import { api } from "./index";

export const getAllSubCategories = async (params) => {
  try {
    const res = await api.get("/subcategories", { params });

    // console.log("📥 Subcategories response:", res.data);

    return res.data; 
  } catch (error) {
    console.error("Get subcategories error:", error);
    throw error;
  }
};

export const getSubCategory = async (id) => {
  try {
    const res = await api.get(`/subcategories/${id}`);
    return res?.data?.subcategory || res?.data?.data?.subcategory || null;
  } catch (error) {
    console.error("Get subcategory error:", error);
    throw error;
  }
};

export const createSubCategory = async (data) => {
  try {
    console.log("📤 Creating subcategory:", data);
    const res = await api.post("/subcategories", data);
    console.log("✅ Create subcategory success:", res.data);
    return res?.data?.subcategory || res?.data?.data?.subcategory || null;
  } catch (error) {
    console.error(
      "❌ Create subcategory error:",
      error.response?.data || error,
    );
    throw error;
  }
};

export const updateSubCategory = async (id, data) => {
  try {
    console.log("📤 Updating subcategory:", id, data);
    const res = await api.patch(`/subcategories/${id}`, data);
    console.log("✅ Update subcategory success:", res.data);
    return res?.data?.subcategory || res?.data?.data?.subcategory || null;
  } catch (error) {
    console.error(
      "❌ Update subcategory error:",
      error.response?.data || error,
    );
    throw error;
  }
};

export const deleteSubCategory = async (id) => {
  try {
    console.log("📤 Deleting subcategory:", id);
    await api.delete(`/subcategories/${id}`);
    console.log("✅ Delete subcategory success:", id);
    return id;
  } catch (error) {
    console.error(
      "❌ Delete subcategory error:",
      error.response?.data || error,
    );
    throw error;
  }
};
