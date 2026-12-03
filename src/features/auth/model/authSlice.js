import { createSlice } from "@reduxjs/toolkit";

const STORAGE_KEY = "user";

function loadUser() {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (!saved) return null;

        // Если в localStorage остался старый объект с паролем — вычищаем
        const user = JSON.parse(saved);
        delete user.password;
        return user;
    } catch {
        localStorage.removeItem(STORAGE_KEY);
        return null;
    }
}

const savedUser = loadUser();

const initialState = {
    user: savedUser,
    isAuthenticated: !!savedUser
}

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        setUser: (state, action) => {
            state.user = action.payload;
            state.isAuthenticated = true;

            localStorage.setItem(STORAGE_KEY, JSON.stringify(action.payload));
        },

        logout: (state) => {
            state.user = null;
            state.isAuthenticated = false;

            localStorage.removeItem(STORAGE_KEY);
        }
    }
})

export const { setUser, logout } = authSlice.actions

export default authSlice.reducer
