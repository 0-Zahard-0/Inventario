import axios from 'axios';

const API_URL = "http://localhost:3000/users";

export const AuthService = {
    login: async (email: string, password: string) => {
        const { data } = await axios.get(`${API_URL}?email=${email}&password=${password}`);

        if (data.length > 0) {
            // Guardamos la sesión en el navegador
            localStorage.setItem("isAuthenticated", "true");
            localStorage.setItem("user", JSON.stringify(data[0]));
            return data[0];
        }
        throw new Error("Usuario o contraseña incorrectos");
    },
    logout: () => {
        localStorage.removeItem("isAuthenticated");
        localStorage.removeItem("user");
    }
};