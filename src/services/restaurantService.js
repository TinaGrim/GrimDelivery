// TODO: one function for each request of this resource (endpoints 1-5).
import { request } from "./api"
export const getRestaurants = (page = 1) => request(`/api/retaurants?page=${page}`)
