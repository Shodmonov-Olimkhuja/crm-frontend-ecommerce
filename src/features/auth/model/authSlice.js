
import { createSlice } from "@reduxjs/toolkit";

const STORAGE_KEY = "user";

// Восстанавливаем пользователя после перезагрузки страницы
const loadUser = () => {
  try {
    const savedUser = localStorage.getItem(STORAGE_KEY);

    if (!savedUser) return null;

    const user = JSON.parse(savedUser);

    if (!user || typeof user !== "object" || !user.id || !user.role) {
      localStorage.removeItem(STORAGE_KEY);
      return null;
    }

    // На всякий случай удаляем пароль
    const { password, ...safeUser } = user;

    return safeUser;
  } catch {
    localStorage.removeItem(STORAGE_KEY);
    return null;
  }
};

const savedUser = loadUser();

const initialState = {
  user: savedUser,
  isAuthenticated: !!savedUser,
};

const authSlice = createSlice({
  name: "auth",
  initialState,

  reducers: {
    setUser: (state, action) => {
      const { password, ...safeUser } = action.payload;

      state.user = safeUser;
      state.isAuthenticated = true;

      localStorage.setItem(STORAGE_KEY, JSON.stringify(safeUser));
    },

    logout: (state) => {
      state.user = null;
      state.isAuthenticated = false;

      localStorage.removeItem(STORAGE_KEY);
    },
  },
});

export const { setUser, logout } = authSlice.actions;

export default authSlice.reducer;
