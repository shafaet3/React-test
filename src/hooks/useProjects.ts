import { useCallback, useEffect, useState } from "react";
import { fetchProjects } from "@/api/projects";
import { useAppState } from "@/state/AppStateContext";

type UseProjectsResult = {
  loading: boolean;
  error: string;
  reload: () => Promise<void>;
};

export function useProjects(): UseProjectsResult {
  const { dispatch } = useAppState();

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const data = await fetchProjects();
      dispatch({ type: "set_projects", payload: data });
    } catch {
      setError("Unable to fetch projects.");
    } finally {
      setLoading(false);
    }
  }, [dispatch]);

  useEffect(() => {
    void load();
  }, [load]);

  return {
    loading,
    error,
    reload: load
  };
}