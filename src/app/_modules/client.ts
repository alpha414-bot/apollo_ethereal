"use client";
import app from "@/../package.json";
import { createSyncStoragePersister } from "@tanstack/query-sync-storage-persister";
import {
  QueryClient,
  useInfiniteQuery,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { persistQueryClient } from "@tanstack/react-query-persist-client";
import _ from "lodash";
import { fetchBlogData, fetchBlogInfo, fetchInfo } from "./query";

export const Client = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: Infinity,
      gcTime: 1000 * 60 * 60 * 24 * 7, // 24 hours
      refetchOnWindowFocus: true,
    },
  },
});

// // Persistor to use localStorage
const localStoragePersister = createSyncStoragePersister({
  // storage: window.localStorage,
  storage: typeof window !== "undefined" ? window.sessionStorage : undefined,
});

// Persist the React Query cache
persistQueryClient({
  queryClient: Client,
  persister: localStoragePersister,
  maxAge: _.random(1000 * 60 * 30, 1000 * 60 * 60 * 24), // 30 minutes - 24 hour
  buster: "app-persister", // Add a unique string to bust the cache when needed
  dehydrateOptions: {
    shouldDehydrateQuery: (query) => query.queryKey[0] === "leaderboard",
  },
});

export const featureBlogInt = 6;

export const useInfiniteBlog = () => {
  const queryKey = ["infinite_blogs", app.key, `offset:${featureBlogInt}`];
  return useInfiniteQuery({
    queryKey: queryKey,
    queryFn: async ({ pageParam }): Promise<BlogInterface[]> => {
      const blogs = await fetchBlogData<BlogInterface[]>(
        (data?: any) => data,
        undefined,
        pageParam,
      );
      return blogs;
    },
    initialPageParam: featureBlogInt, // means fetch from beginning
    getNextPageParam: (lastPage) => {
      if (!lastPage?.length) return undefined;
      const lastDoc = lastPage[lastPage.length - 1]; // You’ll attach this
      return lastDoc?._docRef;
    },
  });
};

export const useBlogs = (limit?: number | null) => {
  const queryKey = ["blogs", app.key, `limit:${limit}`]; // include key for cache separation
  const queryClient = useQueryClient();

  const snapshotListener = (data: any) => {
    queryClient.setQueryData(queryKey, data);
    return data;
  };

  return useQuery({
    queryKey, // include key for cache separation
    queryFn: (): Promise<BlogInterface[]> =>
      fetchBlogData(snapshotListener, limit),
    staleTime: Infinity,
    refetchOnWindowFocus: true, // don't refetch when window is focused
    refetchOnMount: true, // don't refetch when component mounts if data is fresh
    refetchInterval: false, // no polling unless needed
    retry(failureCount) {
      // Keep trying until attempts is up to 2
      if (failureCount >= 2) {
        return false;
      }
      return true;
    },
  });
};

export const useBlogInfo = (slug: string) => {
  const queryKey = ["blog", app.key, `slug:${slug}`]; // include key for cache separation
  const queryClient = useQueryClient();

  const snapshotListener = (data: any) => {
    queryClient.setQueryData(queryKey, data);
    return data;
  };
  return useQuery({
    queryKey,
    queryFn: (): Promise<BlogInterface> =>
      fetchBlogInfo(snapshotListener, slug),
    staleTime: Infinity,
    refetchOnWindowFocus: true, // don't refetch when window is focused
    refetchOnMount: true, // don't refetch when component mounts if data is fresh
    refetchInterval: false, // no polling unless needed
    retry(failureCount) {
      // Keep trying until attempts is up to 2
      if (failureCount >= 2) {
        return false;
      }
      return true;
    },
  });
};

export const useAgentInfo = () => {
  const queryKey = ["agent_info", app.key]; // include key for cache separation
  const queryClient = useQueryClient();

  const snapshotListener = (data: any) => {
    queryClient.setQueryData(queryKey, data);
    return data;
  };
  return useQuery({
    queryKey, // include key for cache separation
    queryFn: (): Promise<AgentInfoInterface> => fetchInfo(snapshotListener),
    staleTime: Infinity,
    refetchOnWindowFocus: true, // don't refetch when window is focused
    refetchOnMount: true, // don't refetch when component mounts if data is fresh
    refetchInterval: false, // no polling unless needed
    retry(failureCount) {
      // Keep trying until attempts is up to 2
      if (failureCount >= 2) {
        return false;
      }
      return true;
    },
  });
};
