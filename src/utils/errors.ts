import axios from 'axios';

// Pulls the server's { message } out of an axios error, with readable fallbacks
export function getErrorMessage(error: unknown, fallback: string): string {
    if (axios.isAxiosError(error)) {
        if (error.response?.data?.message) {
            return error.response.data.message;
        }
        if (!error.response) {
            return 'Cannot reach the server. Check your connection and API URL.';
        }
    }
    return fallback;
}
