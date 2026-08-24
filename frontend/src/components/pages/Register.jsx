import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { register } from "../../services/authService.js";
import "./Register.css";

function Register() {
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [emailError, setEmailError] = useState("");
    const [passwordError, setPasswordError] = useState("");
    const [error, setError] = useState("");

    const [loading, setLoading] = useState(false);
    const [showPopup, setShowPopup] = useState(false);

    // =========================
    // VALIDATION EMAIL
    // =========================
    const validateEmail = (value) => {
        if (value.trim() === "") {
            return "L'email est obligatoire.";
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(value)) {
            return "Veuillez entrer une adresse email valide.";
        }

        return "";
    };

    // =========================
    // VALIDATION PASSWORD
    // =========================
    const validatePassword = (value) => {
        if (value === "") {
            return "Le mot de passe est obligatoire.";
        }

        if (value.length < 8) {
            return "Le mot de passe doit contenir au moins 8 caractères.";
        }

        if (!/[A-Z]/.test(value)) {
            return "Le mot de passe doit contenir au moins une majuscule.";
        }

        if (!/[a-z]/.test(value)) {
            return "Le mot de passe doit contenir au moins une minuscule.";
        }

        if (!/[0-9]/.test(value)) {
            return "Le mot de passe doit contenir au moins un chiffre.";
        }

        return "";
    };

    // =========================
    // EMAIL CHANGE
    // =========================
    const handleEmailChange = (e) => {
        const value = e.target.value;

        setEmail(value);
        setError("");

        if (value.trim() === "") {
            setEmailError("");
        } else {
            setEmailError(validateEmail(value));
        }
    };

    // =========================
    // PASSWORD CHANGE
    // =========================
    const handlePasswordChange = (e) => {
        const value = e.target.value;

        setPassword(value);
        setError("");

        if (value === "") {
            setPasswordError("");
        } else {
            setPasswordError(validatePassword(value));
        }
    };

    // =========================
    // REGISTER
    // =========================
    const handleSubmit = async (e) => {
        e.preventDefault();

        setError("");

        const emailValidation = validateEmail(email);
        const passwordValidation = validatePassword(password);

        setEmailError(emailValidation);
        setPasswordError(passwordValidation);

        // Ne pas envoyer si les données sont invalides
        if (emailValidation || passwordValidation) {
            return;
        }

        setLoading(true);

        try {
            const response = await register({
                email,
                password,
            });

            console.log("Réponse du backend :", response.data);

            // Afficher la popup après une inscription réussie
            setShowPopup(true);

            // Vider les champs
            setEmail("");
            setPassword("");
        } catch (error) {
            console.error("Erreur inscription :", error);

            if (error.response) {
                setError(
                    error.response.data?.message ||
                    "Erreur lors de l'inscription."
                );
            } else {
                setError("Impossible de contacter le serveur.");
            }
        } finally {
            setLoading(false);
        }
    };

    // =========================
    // FERMER POPUP
    // =========================
    const handlePopupClose = () => {
        setShowPopup(false);
        navigate("/login");
    };

    return (
        <div className="register-page">

            <div className="register-card">

                {/* =========================
                    FORMULAIRE
                ========================= */}

                <div className="register-form">

                    <h1>Créer un compte</h1>
<br></br>
                    <form
                        onSubmit={handleSubmit}
                        autoComplete="off"
                    >

                        {/* EMAIL */}
                        <div className="input-group">

                            <input
                                id="email"
                                type="email"
                                placeholder="Entrez votre email"
                                value={email}
                                onChange={handleEmailChange}
                                autoComplete="off"
                                className={
                                    emailError ? "input-error" : ""
                                }
                            />

                            {emailError && (
                                <small className="field-error">
                                    {emailError}
                                </small>
                            )}

                        </div>

                        {/* PASSWORD */}
                        <div className="input-group">

                            <input
                                id="password"
                                type="password"
                                placeholder="Entrez votre mot de passe"
                                value={password}
                                onChange={handlePasswordChange}
                                autoComplete="new-password"
                                className={
                                    passwordError ? "input-error" : ""
                                }
                            />

                            {passwordError && (
                                <small className="field-error">
                                    {passwordError}
                                </small>
                            )}

                        </div>

                        {/* PASSWORD RULES */}
                        <div className="password-rules">

                            <p>
                                Le mot de passe doit contenir :
                            </p>

                            <div
                                className={
                                    password.length >= 8
                                        ? "rule valid"
                                        : "rule"
                                }
                            >
                                <span>
                                    {password.length >= 8 ? "✓" : "○"}
                                </span>
                                Au moins 8 caractères
                            </div>

                            <div
                                className={
                                    /[A-Z]/.test(password)
                                        ? "rule valid"
                                        : "rule"
                                }
                            >
                                <span>
                                    {/[A-Z]/.test(password) ? "✓" : "○"}
                                </span>
                                Une lettre majuscule
                            </div>

                            <div
                                className={
                                    /[a-z]/.test(password)
                                        ? "rule valid"
                                        : "rule"
                                }
                            >
                                <span>
                                    {/[a-z]/.test(password) ? "✓" : "○"}
                                </span>
                                Une lettre minuscule
                            </div>

                            <div
                                className={
                                    /[0-9]/.test(password)
                                        ? "rule valid"
                                        : "rule"
                                }
                            >
                                <span>
                                    {/[0-9]/.test(password) ? "✓" : "○"}
                                </span>
                                Un chiffre
                            </div>

                        </div>

                        {/* BACKEND ERROR */}
                        {error && (
                            <div className="error-message">
                                ⚠️ {error}
                            </div>
                        )}

                        {/* BUTTON */}
                        <button
                            type="submit"
                            disabled={loading}
                        >
                            {loading
                                ? "Création du compte..."
                                : "Créer un compte"}
                        </button>

                    </form>

                    {/* LOGIN */}
                    <p className="login-link">
                        Vous avez déjà un compte ?

                        <span onClick={() => navigate("/login")}>
                            Se connecter
                        </span>
                    </p>

                </div>

                {/* LOGO */}
                <div className="login-logo">
                    <img
                        src="/images/11.png"
                        alt="TT"
                    />
                </div>

            </div>

            {/* =================================================
                POPUP DE SUCCÈS
            ================================================= */}

            {showPopup && (
                <div className="popup-overlay">

                    <div className="popup-card">

                        {/* Icône de succès */}
                        <div className="popup-icon">
                            ✓
                        </div>

                        {/* Titre */}
                        <h2>
                            Compte créé !
                        </h2>

                        {/* Message */}
                        <p className="popup-message">
                            Votre compte a été créé avec succès.
                        </p>

                        <p className="popup-secondary">
                            Vous pouvez maintenant vous connecter
                            avec vos identifiants.
                        </p>

                        {/* Bouton */}
                        <button
                            type="button"
                            className="popup-button"
                            onClick={handlePopupClose}
                        >
                            Se connecter
                        </button>

                    </div>

                </div>
            )}

        </div>
    );
}

export default Register;