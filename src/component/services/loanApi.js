import axios from 'axios'

// Use a relative API path so Vite's dev server proxy can forward requests to the backend.
// This keeps the frontend decoupled from the backend host/port (matches CallAPI setup).
const API_URL = '/api/employees'

export async function fetchLoans () {
  try {
    console.log('Fetching loans from:', API_URL)
    const res = await axios.get(API_URL)
    console.log('Fetch response:', res.data)
    return res.data
  } catch (error) {
    console.error('Error fetch loans data:', error)
    console.error('Error response:', error.response?.data)
    throw error
  }
}

export async function createLoan (payload) {
  try {
    console.log('Creating loan with payload:', payload)
    console.log('API_URL:', API_URL)
    const res = await axios.post(API_URL, payload)
    console.log('Create response:', res.data)
    return res.data
  } catch (error) {
    console.error('Error create loan data:', error)
    console.error('Error response:', error.response?.data)
    throw error
  }
}

export async function updateLoan (id, payload) {
  try {
    const res = await axios.put(`${API_URL}/${id}`, payload)
    return res.data
  } catch (error) {
    console.log(`Error update loan data: ${error}`)
    throw error
  }
}

export async function patchLoan (id, payload) {
  try {
    const res = await axios.patch(`${API_URL}/${id}/status`, payload)
    return res.data
  } catch (error) {
    console.log(`Error patch loan data: ${error}`)
    throw error
  }
}

export async function deleteLoan (id) {
  try {
    await axios.delete(`${API_URL}/${id}`)
  } catch (error) {
    console.log(`Error delete loan data: ${error}`)
    throw error
  }
}


