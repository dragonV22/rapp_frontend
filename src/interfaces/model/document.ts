import type { User } from "@/types/account";

export interface Document {
    id: string;
    uploaded_by: User;
    file_name: string;
    file_url: string;
    file_type: string;
    file_size: string;

    created_at: string;
} 