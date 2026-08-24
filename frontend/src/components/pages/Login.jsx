import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { login } from "../../services/authService.js";

import "./Login.css";

function Login() {

    const navigate = useNavigate();

    // ============================
    // STATES
    // ============================

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [errors, setErrors] = useState({});

    const [error, setError] = useState("");

    const [loading, setLoading] = useState(false);


    // ============================
    // VALIDATION REACT
    // ============================

    const validateForm = () => {

        const newErrors = {};

        // Validation email
        if (!email.trim()) {

            newErrors.email = "L'adresse email est obligatoire.";

        } else if (
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
        ) {

            newErrors.email = "Veuillez saisir une adresse email valide.";

        }


        // Validation password
        if (!password) {

            newErrors.password = "Le mot de passe est obligatoire.";

        } else if (password.length < 6) {

            newErrors.password =
                "Le mot de passe doit contenir au moins 6 caractères.";

        }


        setErrors(newErrors);

        return Object.keys(newErrors).length === 0;
    };


    // ============================
    // LOGIN
    // ============================

    const handleSubmit = async (e) => {

        e.preventDefault();

        setError("");

        // Validation React
        const isValid = validateForm();

        if (!isValid) {
            return;
        }

        setLoading(true);


        try {

            const response = await login({
                email: email,
                password: password
            });


            console.log(
                "Réponse du backend :",
                response.data
            );


            navigate("/otp", {

                state: {
                    email: email
                }

            });


        } catch (error) {

            console.error(
                "Erreur Login :",
                error
            );


            if (error.response) {

                setError(
                    error.response.data?.message ||
                    "Email ou mot de passe incorrect."
                );

            } else {

                setError(
                    "Impossible de contacter le serveur."
                );

            }

        } finally {

            setLoading(false);

        }

    };


    // ============================
    // RENDER
    // ============================

    return (

        <div className="login-page">

            <div className="login-card">


                {/* ========================= */}
                {/* FORMULAIRE */}
                {/* ========================= */}

                <div className="login-form">

                    <h1>
                        Bienvenue
                    </h1>


                    <p className="login-subtitle">
                        Connectez-vous à votre compte
                    </p>


                    <form onSubmit={handleSubmit}>


                        {/* EMAIL */}

                        <div className="input-group">

                            <input
                                id="email"
                                type="text"
                                placeholder="Entrez votre email"
                                value={email}
                                autoComplete="off"

                                onChange={(e) => {

                                    setEmail(e.target.value);

                                    // Supprimer l'erreur
                                    // lorsque l'utilisateur corrige
                                    setErrors({
                                        ...errors,
                                        email: ""
                                    });

                                }}
                            />


                            {errors.email && (

                                <div className="field-error">

                                    {errors.email}

                                </div>

                            )}

                        </div>


                        {/* PASSWORD */}

                        <div className="input-group">

                            <input
                                id="password"
                                type="password"
                                placeholder="Entrez votre mot de passe"
                                value={password}
                                autoComplete="new-password"

                                onChange={(e) => {

                                    setPassword(e.target.value);

                                    setErrors({
                                        ...errors,
                                        password: ""
                                    });

                                }}
                            />


                            {errors.password && (

                                <div className="field-error">

                                    {errors.password}

                                </div>

                            )}

                        </div>


                        {/* ERROR BACKEND */}

                        {error && (

                            <div className="error-message">

                                {error}

                            </div>

                        )}


                        {/* LOGIN BUTTON */}

                        <button
                            type="submit"
                            disabled={loading}
                        >

                            {loading
                                ? "Connexion..."
                                : "Se connecter"
                            }

                        </button>


                    </form>


                    {/* REGISTER */}

                    <p className="register-link">

                        Vous n'avez pas encore de compte ?

                        <span
                            onClick={() =>
                                navigate("/register")
                            }
                        >

                            Créer un compte

                        </span>

                    </p>


                </div>


                {/* ========================= */}
                {/* LOGO */}
                {/* ========================= */}

                <div className="login-logo">

                    <img
                        src="/images/ttt.jpg"
                        alt="TT"
                    />

                </div>


            </div>

        </div>

    );

}

export default Login;