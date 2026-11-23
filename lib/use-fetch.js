"use client";
import { useCallback, useEffect, useState } from "react";
import { api } from "./client-api";

/** Loads JSON from the app's API. Returns { data, error, loading, reload, setData }. */
export function useFetch(path) {
  const [state, setState] = useState({ data: null, error: null, loading: true });

  const reload = useCallback(async () => {
    setState((s) => ({ ...s, loading: true }));
    try {
      setState({ data: await api(path), error: null, loading: false });
    } catch (error) {
      setState({ data: null, error, loading: false });
    }
  }, [path]);

  useEffect(() => { reload(); }, [reload]);

  const setData = useCallback((update) => {
    setState((s) => ({ ...s, data: typeof update === "function" ? update(s.data) : update }));
  }, []);

  return { ...state, reload, setData };
}
