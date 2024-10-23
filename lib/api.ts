import axios from "axios";

export const api = axios.create({
    baseURL: process.env.NUXT_PUBLIC_API_URL,  // Base API URL
    withCredentials: true,                     // Include cookies with every request  
});