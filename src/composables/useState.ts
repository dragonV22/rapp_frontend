import type { User } from "../types/account";   
import type { Conversation, Message } from "../types/chat";
import { useUserStore } from "../stores/user";

export const useUser = () => useState<User>("user", () => ({}));

export const useConversations = () => useState<Conversation[]>("conversations", () => []);
export const useDrawer = () => useState<boolean>("drawer", () => false);