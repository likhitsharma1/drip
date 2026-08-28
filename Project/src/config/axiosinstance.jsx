import axios from "axios";

export const axiosInstance = axios.create({
    //here comes a base url 
    baseURL:"https://fakestoreapi.com",
});
