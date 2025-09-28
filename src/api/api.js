import axios from "axios";



// modified
// `${import.meta.env.VITE_BACK_END_URL}/

console.log(import.meta.env)

console.log(import.meta.env.VITE_BACK_END_URL)

const api = axios.create({
    baseURL: `${import.meta.env.VITE_BACK_END_URL}`,
    withCredentials: true,
});


// const api = axios.create({
//     baseURL: `/register/api`,
//     withCredentials: true,
// });

export default api;