import axios from 'axios'

const api = axios.create({
  baseURL: '/api',
  timeout: 60000
})

export const getProviders = () => {
  return api.get('/providers')
}

export const createConfig = (data) => {
  return api.post('/configs', data)
}

export const getConfig = (configId) => {
  return api.get(`/configs/${configId}`)
}

export const getLogs = (configId, limit = 50) => {
  return api.get(`/logs/${configId}`, { params: { limit } })
}

export const testChatCompletion = ({ baseUrl, apiKey, model, messages, stream = false }) => {
  return axios.post(
    `${baseUrl}/chat/completions`,
    {
      model,
      messages,
      stream,
      temperature: 0.7
    },
    {
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json'
      },
      timeout: 120000,
      responseType: stream ? 'text' : 'json'
    }
  )
}

export default api
