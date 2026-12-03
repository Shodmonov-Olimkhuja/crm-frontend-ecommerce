import api from "../../../shared/api/axios";

export const getStudents = async () => {
    const response = await api.get('/students')

    return response.data
}

export const getStudentById = async (id) => {
    const response = await api.get(`/students/${id}`)
     console.log("RESPONSE:", response.data);
    return response.data
}

export const createStudent = async (student) => {
    const response = await api.post("/students", student)

    return response.data
}

export const updateStudent = async (id, student) => {
    const response = await api.patch(`/students/${id}`, student)

    return response.data
}

export const deleteStudent = async (id) => {
    const response = await api.delete(`/students/${id}`)

    return response.data
}