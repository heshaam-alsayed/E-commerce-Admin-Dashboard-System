/* eslint-disable react-hooks/set-state-in-effect */
"use client";

import React, { useEffect, useState, useMemo } from "react";
import { PageContext } from "./PageContext";

import {
  getAllPages,
  getPage,
  createPage,
  updatePage,
  deletePage,
  addSection,
  updateSection,
  deleteSection,
  updatePageMeta,
} from "@/components/ِApi/pageApi";

export default function PageProvider({ children }) {
  const [pages, setPages] = useState([]);
  const [currentPage, setCurrentPage] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchPages = async () => {
    try {
      setLoading(true);

      const data = await getAllPages();

      setPages(data?.pages || []);
      return data;
    } catch (error) {
      console.error("Fetch Pages Error:", error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const getPageById = async (id) => {
    try {
      setLoading(true);

      const data = await getPage(id);

      setCurrentPage(data?.page || null);

      return data;
    } catch (error) {
      console.error("Fetch Page Error:", error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const createNewPage = async (formData) => {
    try {
      setLoading(true);

      const data = await createPage(formData);
      const newPage = data?.page;

      if (newPage) {
        setPages((prev) => [...prev, newPage]);
      }

      return data;
    } catch (error) {
      console.error("Create Page Error:", error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const updatePageById = async (id, formData) => {
    try {
      setLoading(true);

      const data = await updatePage(id, formData);
      const updated = data?.page;

      if (updated) {
        setPages((prev) => prev.map((p) => (p._id === id ? updated : p)));

        if (currentPage?._id === id) {
          setCurrentPage(updated);
        }
      }

      return data;
    } catch (error) {
      console.error("Update Page Error:", error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const updatePageMetaById = async (id, data) => {
    // keep the old copy (rollback)
    const prevPages = pages;
    const prevCurrent = currentPage;

    try {
      const optimisticUpdate = (page) =>
        page._id === id
          ? {
              ...page,
              ...data,
            }
          : page;

      setPages((prev) => prev.map(optimisticUpdate));

      if (currentPage?._id === id) {
        setCurrentPage((prev) => ({
          ...prev,
          ...data,
        }));
      }

      const res = await updatePageMeta(id, data);

      const updated = res?.page;

      // replace with real server data (safe sync)
      if (updated) {
        setPages((prev) => prev.map((p) => (p._id === id ? updated : p)));

        if (currentPage?._id === id) {
          setCurrentPage(updated);
        }
      }

      return res;
    } catch (error) {
      setPages(prevPages);
      setCurrentPage(prevCurrent);

      console.error("Update Page Meta Error:", error);
      throw error;
    }
  };
  const deletePageById = async (id) => {
    try {
      setLoading(true);

      await deletePage(id);

      setPages((prev) => prev.filter((p) => p._id !== id));

      if (currentPage?._id === id) {
        setCurrentPage(null);
      }
    } catch (error) {
      console.error("Delete Page Error:", error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const addPageSection = async (pageId, data) => {
    try {
      setLoading(true);

      const res = await addSection(pageId, data);
      const updatedPage = res?.page;

      if (updatedPage) {
        setPages((prev) =>
          prev.map((p) => (p._id === pageId ? updatedPage : p)),
        );

        if (currentPage?._id === pageId) {
          setCurrentPage(updatedPage);
        }
      }

      return res;
    } catch (error) {
      console.error("Add Section Error:", error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const updatePageSection = async (pageId, sectionId, data) => {
    try {
      setLoading(true);

      const res = await updateSection(pageId, sectionId, data);
      const updatedSection = res?.section;

      if (currentPage?._id === pageId) {
        const updatedPage = {
          ...currentPage,
          sections: currentPage.sections.map((s) =>
            s._id === sectionId ? updatedSection : s,
          ),
        };

        setCurrentPage(updatedPage);
      }

      return res;
    } catch (error) {
      console.error("Update Section Error:", error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const deletePageSection = async (pageId, sectionId) => {
    try {
      setLoading(true);

      await deleteSection(pageId, sectionId);

      if (currentPage?._id === pageId) {
        const updatedPage = {
          ...currentPage,
          sections: currentPage.sections.filter((s) => s._id !== sectionId),
        };

        setCurrentPage(updatedPage);
      }
    } catch (error) {
      console.error("Delete Section Error:", error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPages();
  }, []);

  const value = useMemo(
    () => ({
      pages,
      currentPage,
      loading,

      fetchPages,
      getPageById,
      createNewPage,
      updatePageById,
      deletePageById,

      addPageSection,
      updatePageSection,
      deletePageSection,
      updatePageMetaById,
    }),
    [pages, currentPage, loading],
  );

  return <PageContext.Provider value={value}>{children}</PageContext.Provider>;
}
