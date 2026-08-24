// import axios from "axios";

// const API="http://localhost:8081/api/auth";

// export const login=(data)=>{

//     return axios.post(`${API}/login`,data);

// }

// export const verifyOtp=(data)=>{

//     return axios.post(`${API}/verify-otp`,data);

// }

// export const resendOtp=(email)=>{

//     return axios.post(`${API}/resend-otp`,{

//         email

//     });

// }


import axios from "axios";

const API_URL = "http://localhost:8081/api/auth";

export const register = async (user) => {
    return await axios.post(`${API_URL}/register`, user);
};

export const login = (user) => {
    return axios.post(`${API_URL}/loginotp`, user);
};

/**
 * VERIFY OTP
 *
 * Vérifie le code OTP saisi par l'utilisateur.
 */
export const verifyOtp = async (data) => {

    return await axios.post(
        `${API_URL}/verify-otp`,
        data
    );

};


/**
 * RESEND OTP
 *
 * Demande au backend de générer/envoyer
 * un nouveau code OTP.
 */
export const resendOtp = async (email) => {

    return await axios.post(
        `${API_URL}/resend-otp`,
        {
            email: email
        }
    );

};

/**
 * LOGOUT
 *
 * Déconnecte l'utilisateur côté serveur et nettoie le localStorage.
 */
export const logout = async () => {
    try {
        const token = localStorage.getItem("token");
        if (token) {
            await axios.post(
                `${API_URL}/logout`,
                {},
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );
        }
    } catch (error) {
        console.error("Erreur lors de la déconnexion backend :", error);
    } finally {
        localStorage.removeItem("token");
    }
};