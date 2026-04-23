import { useGetAuthState } from "@workspace/api-client-react";

export function useAdmin() {
  const { data: authState, isLoading } = useGetAuthState();
  return {
    isAdmin: !!authState?.isAdmin,
    isLoading
  };
}