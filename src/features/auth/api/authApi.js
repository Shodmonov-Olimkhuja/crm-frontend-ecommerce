
import api from "../../../shared/api/axios";

const INVALID_CREDENTIALS = "Неверный email или пароль";

export const login = async (email, password) => {
  const normalizedEmail = email.trim().toLowerCase();

  // Получаем пользователей с указанным email
  const response = await api.get("/users", {
    params: {
      email: normalizedEmail,
    },
  });

  // Проверяем email и пароль
  const user = response.data.find(
    (item) =>
      item.email.trim().toLowerCase() === normalizedEmail &&
      item.password === password
  );

  if (!user) {
    throw new Error(INVALID_CREDENTIALS);
  }

  // Не передаём пароль в Redux и localStorage
  const { password: _, ...safeUser } = user;

  return safeUser;
};



export const register = async ({ name, email, password }) => {
  const normalizedName = name.trim();
  const normalizedEmail = email.trim().toLowerCase();

  if (!normalizedName || !normalizedEmail || !password) {
    throw new Error("Заполните все поля");
  }

  if (password.length < 6) {
    throw new Error("Пароль должен содержать минимум 6 символов");
  }

  // Проверяем, существует ли пользователь
  const usersResponse = await api.get("/users");

  const existingUser = usersResponse.data.find(
    (user) => user.email.trim().toLowerCase() === normalizedEmail
  );

  if (existingUser) {
    throw new Error("Пользователь с таким email уже существует");
  }

  // Разделяем имя и фамилию
  const nameParts = normalizedName.split(/\s+/);

  const firstName = nameParts[0];
  const lastName = nameParts.slice(1).join(" ");

  // 1. Создаём профиль студента
  const studentResponse = await api.post("/students", {
    firstName,
    lastName,
    middleName: "",
    phone: "",
    email: normalizedEmail,
    birthDate: "",
    gender: "",
    avatar: "",
    address: "",
    education: "",
    groupId: 0,
    courseId: 0,
    status: "active",
    enrollmentDate: new Date().toISOString().split("T")[0],
    parent: {
      name: "",
      phone: "",
      relationship: "",
    },
    statistics: {},
    grades: [],
  });

  const student = studentResponse.data;

  try {
    // 2. Создаём учётную запись пользователя
    const userResponse = await api.post("/users", {
      firstName,
      lastName,
      email: normalizedEmail,
      password,
      role: "student",
      studentId: student.id,
      avatar: "",
    });

    // Не возвращаем пароль в Redux
    const { password: _, ...safeUser } = userResponse.data;

    return safeUser;
  } catch (error) {
    // Если создание пользователя не удалось,
    // удаляем уже созданный профиль студента
    await api.delete(`/students/${student.id}`).catch(() => {});

    throw error;
  }
};

