import { api } from '../services/api';
import { type LoginResponse } from '../types/LoginResponse';
import { useNavigate } from 'react-router-dom';
import { type LoginRequest } from '../types/LoginRequest';
import { useState } from 'react';
import { getErrorMessage } from '../utils/getErrorMessage'; 

export function useLogin() {
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);
    const navigate = useNavigate();

    async function login(request: LoginRequest) {
        try {
            setError(null);
            setIsLoading(true);
            const response = await api.post<LoginResponse>('/login', request);
            const { user, token } = response.data

            localStorage.setItem('token', token);

            navigate(`/users/${user.username}/boards`);
        } catch (err) {
            setError(getErrorMessage(err));
        } finally {
            setIsLoading(false);
        }
    }

    return { login, isLoading, error };
}