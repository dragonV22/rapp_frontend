import { useUserStore } from "~/stores/user";

export const getAccessToken = () => {
  const userStore = useUserStore();
  return userStore.user.access_token;
};
