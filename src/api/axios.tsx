import axios, { AxiosInstance } from 'axios';

const BASE_URL = process.env.NEXT_PUBLIC_API_URL
const BASE_URL2 = process.env.NEXT_PUBLIC_API_URL2

const axiosInstance: AxiosInstance = axios.create({
    baseURL: BASE_URL,
});

export const axiosInstance2: AxiosInstance = axios.create({
    baseURL: BASE_URL2,
});


export default axiosInstance

