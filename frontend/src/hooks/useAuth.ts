import { useAuth as useAuthContext } from '../context/AuthContext';
import api from '../services/api';

export const useAuth = () => {
    const { login } = useAuthContext()!;

    const loginUser = async (email: string, password: string) => {
        try {
            const res = await api.post('/auth/login', { email, password });
            login(res.data.user, res.data.token);
            window.location.href = '/dashboard';
        } catch (err) {
            console.error("Login Error", err);
        }
    };

    return { loginUser };
};