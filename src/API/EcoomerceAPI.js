import axios from "axios";

const API_URL = "http://localhost:3003/categoryList";

export const fetchProductAPI = () => axios.get(API_URL);
export const deleteProductAPI = (id) => axios.delete(`${API_URL}/${id}`)
export const updateProductAPI = (product) => axios.put(`${API_URL}/${product.id}`, product)