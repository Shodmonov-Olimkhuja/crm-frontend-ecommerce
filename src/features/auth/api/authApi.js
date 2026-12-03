import api from "../../../shared/api/axios";

const INVALID_CREDENTIALS = "Неверный email или пароль";

export const login = async (email, password) => {
    const response = await api.get("/users", {
        params: { email: email.trim() }
    });

    const user = response.data.find((item) => item.email === email.trim());

    // NOTE: проверка пароля на клиенте допустима только пока backend — json-server.
    // С настоящим backend проверка должна происходить на сервере.
    if (!user || user.password !== password) {
        throw new Error(INVALID_CREDENTIALS);
    }

    // Пароль не должен попадать ни в Redux, ни в localStorage
    const safeUser = { ...user };
    delete safeUser.password;
    return safeUser;
};
