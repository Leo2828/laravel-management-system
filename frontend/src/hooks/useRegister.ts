import { useState } from "react";
import { useNavigate } from 'react-router-dom';
import { api } from "../services/api";
import { type RegisterRequest } from "../types/RegisterRequest";
import { getErrorMessage } from "../utils/getErrorMessage";

export function useRegister(){
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);
    const navigate = useNavigate();

    async function register(request: RegisterRequest) {
        try {
            setError(null);
            setIsLoading(true);
            await api.post('/register', request);

            navigate('/');
        } catch(err) {
            setError(getErrorMessage(err));
        } finally {
            setIsLoading(false);
        }
    }

    return { register, isLoading, error };
}