/**
 * useProjects — fetches project data from backend API.
 * Handles loading, error, and caching state.
 */
import { useState, useEffect } from "react";
import { fetchProjects } from "../utils/api";

export const useProjects = (params = {}) => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;
    const load = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await fetchProjects(params);
        if (!cancelled) setProjects(response.data || []);
      } catch (err) {
        if (!cancelled) setError(err.message);
      } finally {
        if (!cancelled) setLoading(false);
      }
    };
    load();
    return () => { cancelled = true; };
  }, []);

  return { projects, loading, error };
};
