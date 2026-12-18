import axios from 'axios'

export const useAxios = () => {
  const config = useRuntimeConfig()

  const http = axios.create({
    baseURL: config.public.baseApi,
  })

  http.interceptors.request.use(config => {
    return config
  })

  http.interceptors.response.use(response => {
    return response
  })

  return http
}
