import axios from "axios";
import { Platform } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

// Android emulator reaches the host machine at 10.0.2.2; iOS simulator/web use localhost.
// For a physical phone set EXPO_PUBLIC_API_URL=http://<your-LAN-IP>:5000/api in .env
const DEFAULT_API_URL = Platform.OS === 'android'
    ? 'http://10.0.2.2:5000/api'
    : 'http://localhost:5000/api';

const api = axios.create({
    baseURL : process.env.EXPO_PUBLIC_API_URL || DEFAULT_API_URL,
    timeout : 10000,
    headers : {
        'Content-Type' : 'application/json',
    },
});

//Request interceptor
api.interceptors.request.use(
    async (config) => {
        const token = await AsyncStorage.getItem('token');

        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }

        return config;

    }, (error) => {
        return Promise.reject(error);
    }
);

//Response interceptor
api.interceptors.response.use(
    (response) => response,
    (error) => {
        console.log('API Error : ' , error?.response?.data || error.message);
        return Promise.reject(error);
    }
);

export default api;
