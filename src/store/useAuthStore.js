import { instance } from '../lib/axios';
import { create } from 'zustand';


export const useAuthStore = create((set) => ({
    authUser: null,
    isLoggingIn: false,

    login: async (data) => {
        set({ isLoggingIn: true });
        try {
            const res = await instance.post('/api/v1/employee/login', data);
            set({
                authUser: res.data,
            })
        } catch (error) {
            console.log("Login error in useAuthStore:", error);
        } finally {
            set({ isLoggingIn: false });
        }
    },


}))
