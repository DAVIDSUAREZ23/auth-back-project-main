import axios from 'axios'

const API_URL = 'http://localhost:3002/api/v1/auth'

export const registerUser = async (data) => {
  return await axios.post(`${API_URL}/sign-up`, data)
}

export const verifyEmail = async (data) => {
  return await axios.post(`${API_URL}/verify-email`, data)
}

export const loginUser = async (data) => {
  return await axios.post(`${API_URL}/signin`, data)
}
