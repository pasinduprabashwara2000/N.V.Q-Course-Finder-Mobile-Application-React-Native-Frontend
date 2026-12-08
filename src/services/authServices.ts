import api from './api';
import { User } from '../types/user';

export interface AuthResponse {
    message? : string;
    token : string;
    user : User;
}

interface LoginData {
    email : string;
    password : string;
}

interface RegisterData {
    name : string;
    email : string;
    password : string;
}

const authService = {

    //LOGIN
    login : async (data : LoginData) : Promise<AuthResponse> => {
        const response  = await api.post<AuthResponse>('/auth/login', data)
        return response.data
    },

    //SIGNUP
    register : async(data : RegisterData) : Promise<AuthResponse> => {
        const response = await api.post<AuthResponse>('/auth/register', data);
        return response.data
    },

    //Get authenticated user profile
    getProfile : async () : Promise<User> => {
        const response = await api.get<User>('/auth/profile');
        return response.data
    },
};

export default authService;
