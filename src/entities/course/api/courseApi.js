import api from "../../../shared/api/axios"

// Запрос для получение данных
export const getCourses = async () => {
    const response = await api.get('/courses')
    return response.data
}

// Запрос для получение данных через ID
export const getCourseById = async (id) => {
    const response = await api.get(`/courses/${id}`)
    return response.data
}

// Запрос для создание данных
export const createCourse = async (course) => {
    const response = await api.post('/courses', course)
    return response.data
}

// Запрос для изминение данных
export const updateCourse = async (id, course) => {
    const response = await api.patch(`/courses/${id}`, course)
    return response.data
}

// Запрос для удаление данный
export const deleteCourse = async (id) => {
    const response = await api.delete(`/courses/${id}`)
    response.data
}