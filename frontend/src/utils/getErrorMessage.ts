import axios from "axios";
import { type ErrorResponse } from "../types/ErrorResponse"

export function getErrorMessage(error: unknown): string {
    if(axios.isAxiosError<ErrorResponse>(error)) {
        const errors = error.response?.data?.errors;
        const status = error.response?.status;
        switch (true) {
            case status === 401:
                return "Incorrect email or password.";
            case status === 422:
                if (errors) {
                    return Object.values(errors).flat().join(' ');
                } else {
                    return "Please check the information you entered.";
                }
            case status === 429:
                return "Too many attempts. Please wait a moment and try again.";
            case status !== undefined && status >= 500:
                return "Something went wrong on our side. Please try again later.";
            case status === undefined:
                return "Could not reach the server. Check your connection.";
            default:
                return "Something went wrong.";
        }   
    }else {
        return "An unexpected error occurred.";
    }
}