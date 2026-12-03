import api from "../../../shared/api/axios"

// Запрос для получение данных
export const getProducts = async () => {
    const response = await api.get('/products')
    return response.data
}

// Запрос для получение данных через ID
export const getProductById = async (id) => {
    const response = await api.get(`/products/${id}`)
    return response.data
}

// Запрос для создание данных

export const createProduct = async (product) => {
    const response = await api.post('/products', product)
    return response.data
}

// Запрос для изминение данных
export const updateProduct = async (id, product) => {
    const response = await api.patch(`/products/${id}`, product)
    return response.data
}

// Запрос для удаление данный
export const deleteProduct = async (id) => {
    const response = await api.delete(`/products/${id}`)
    return response.data
}