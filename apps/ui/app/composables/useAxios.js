import axios from 'axios'

const config = useRuntimeConfig()

const http = axios.create({
  baseURL: config.public.baseAPI,
})

http.interceptors.request.use(config => {
  return config
})

http.interceptors.response.use(response => {
  return response
})

export const useAxios = () => {
  return http
}
