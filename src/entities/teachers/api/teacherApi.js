import api from "../../../shared/api/axios"

// Запрос для получение данных
export const getTeachers = async () => {
    const response = await api.get('/teachers')
    return response.data
}

// Запрос для получение данных через ID
export const getTeacherById = async (id) => {
    const response = await api.get(`/teachers/${id}`)
    return response.data
}

// Запрос для создание данных
export const createTeacher = async (teacher) => {
    const response = await api.post('/teachers', teacher)
    return response.data
}

// Запрос для изминение данных
export const updateTeacher = async (id, teacher) => {
    const response = await api.patch(`/teachers/${id}`, teacher)
    return response.data
}

// Запрос для удаление данный
export const deleteTeacher = async (id) => {
    const response = await api.delete(`/teachers/${id}`)
    return response.data
}