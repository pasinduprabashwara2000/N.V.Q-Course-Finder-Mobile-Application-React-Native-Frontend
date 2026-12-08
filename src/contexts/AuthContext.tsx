import React, {createContext, useEffect, useState, ReactNode} from 'react';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { User } from '../types/user';
import authService, { AuthResponse } from '../services/authServices';

interface AuthContextType {
    user : User | null;
    token : string | null;
    isLoading : boolean;
    isAuthenticated : boolean;

    login : (email : string, password : string) => Promise<void>;
    register : (name : string, email : string, password : string) => Promise<void>
    logout : () => Promise<void>
}

export const AuthContext = createContext<AuthContextType | undefined> (undefined);

interface AuthProviderProps {
    children : ReactNode;
}

export function AuthProvider({ children } : AuthProviderProps ) {
    const [user, setUser] = useState<User | null>(null);
    const [token, setToken] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    const clearSession = async () => {
        await AsyncStorage.multiRemove(['token', 'user']);
        setToken(null);
        setUser(null);
    };

    const saveSession = async (response : AuthResponse) => {
        await AsyncStorage.multiSet([
            ['token', response.token],
            ['user', JSON.stringify(response.user)],
        ]);

        setToken(response.token);
        setUser(response.user);
    };

    //Restore authentication when application starts
    useEffect(() => {
        const loadAuthData = async () => {
            try {
                const storedToken = await AsyncStorage.getItem('token');
                const storedUser = await AsyncStorage.getItem('user');

                if (storedToken && storedUser) {
                    setToken(storedToken);
                    setUser(JSON.parse(storedUser));

                    //Refresh the profile from the server; drop the session if the token is no longer valid
                    try {
                        const freshUser = await authService.getProfile();
                        setUser(freshUser);
                        await AsyncStorage.setItem('user', JSON.stringify(freshUser));
                    } catch (error) {
                        if (axios.isAxiosError(error) && (error.response?.status === 401 || error.response?.status === 404)) {
                            await clearSession();
                        }
                        //network errors: keep the cached session so the app still opens offline
                    }
                }

            } catch (error) {
                console.log('Authentication restore failed : ', error)
            } finally {
                setIsLoading(false);
            }
        };

        loadAuthData();

    }, []);

    //LOGIN
    const login = async (email : string, password : string) => {
        const response = await authService.login({email, password});
        await saveSession(response);
    };

    //REGISTER
    const register = async (name : string, email : string, password : string) => {
        const response = await authService.register({name, email, password});
        await saveSession(response);
    };

    //Logout
    const logout = async () => {
        await clearSession();
    };

    return (
        <AuthContext.Provider value={{user, token, isLoading, isAuthenticated : !!token, login, register, logout}}>{children}</AuthContext.Provider>
    );
}
