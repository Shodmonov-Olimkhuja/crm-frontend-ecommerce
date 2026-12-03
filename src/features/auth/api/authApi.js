import api from "../../../shared/api/axios";

export const login = async (email, password) => {
    const response = await api.get(
        `/users?email=${encodeURIComponent(email)}`
    );
    const user = response.data[0];
    if (!user) {
        throw new Error("Неверный email или пароль");
    }
    if (user.password !== password) {
        throw new Error("Неверный email или пароль");
    }
    return user;
};