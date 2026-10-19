import axios from "axios";

export function getErrorMessage(error: unknown): string{
    if(axios.isAxiosError(error)) {
        const status = error.response?.status;
        switch (true) {
            case status === 401:
                return "Incorrect email or password.";
            case status === 422:
                return "Please check the information you entered.";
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