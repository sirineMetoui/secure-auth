import { useEffect, useState, useCallback } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import {
    verifyOtp,
    resendOtp
} from "../../services/authService.js";

import StatusPopup from "./StatusPopup.jsx";
import "./Otp.css";


function Otp() {

    const location = useLocation();
    const navigate = useNavigate();

    // Email envoyé depuis Login
    const email = location.state?.email;


    // =========================================
    // CONFIGURATION OTP
    // =========================================

    const OTP_DURATION = 180;

    const MAX_ATTEMPTS = 3;


    // =========================================
    // STATES
    // =========================================

    const [otp, setOtp] = useState("");

    const [seconds, setSeconds] =
        useState(OTP_DURATION);

    const [attempts, setAttempts] =
        useState(0);

    const [error, setError] =
        useState("");

    const [success, setSuccess] =
        useState("");

    const [loading, setLoading] =
        useState(false);

    const [resending, setResending] =
        useState(false);

    const [blocked, setBlocked] =
        useState(false);

    const [showConnectedPopup, setShowConnectedPopup] =
        useState(false);


    // =========================================
    // PROTECTION DE LA PAGE & COUNTDOWN
    // =========================================

    useEffect(() => {
        if (!email) {
            navigate("/login");
        }
    }, [email, navigate]);

    useEffect(() => {
        if (seconds <= 0 || blocked) {
            return;
        }

        const timer = setInterval(() => {
            setSeconds((previous) => {
                if (previous <= 1) {
                    clearInterval(timer);
                    return 0;
                }
                return previous - 1;
            });
        }, 1000);

        return () => {
            clearInterval(timer);
        };
    }, [seconds, blocked]);


    // =========================================
    // FORMAT TIMER
    // =========================================

    const formatTime = (totalSeconds) => {

        const minutes =
            Math.floor(totalSeconds / 60);

        const remainingSeconds =
            totalSeconds % 60;


        return (
            `${String(minutes).padStart(2, "0")}:` +
            `${String(remainingSeconds).padStart(2, "0")}`
        );

    };


    // =========================================
    // OTP INPUT
    // =========================================

    const handleOtpChange = (e) => {

        const value = e.target.value;


        // Uniquement des chiffres

        if (!/^\d*$/.test(value)) {

            return;

        }


        // Maximum 6 chiffres

        if (value.length > 6) {

            return;

        }


        setOtp(value);

        setError("");

        setSuccess("");

    };


    // =========================================
    // VERIFICATION OTP
    // =========================================

    const handleVerify = async (e) => {

        e.preventDefault();

        setError("");

        setSuccess("");


        // -----------------------------------------
        // Vérification blocage
        // -----------------------------------------

        if (blocked) {

            setError(
                "La vérification est bloquée après 3 tentatives."
            );

            return;

        }


        // -----------------------------------------
        // Vérification expiration
        // -----------------------------------------

        if (seconds <= 0) {

            setError(
                "Le code OTP a expiré. Veuillez demander un nouveau code."
            );

            return;

        }


        // -----------------------------------------
        // Vérification longueur
        // -----------------------------------------

        if (otp.length !== 6) {

            setError(
                "Le code OTP doit contenir exactement 6 chiffres."
            );

            return;

        }


        setLoading(true);


        try {
            const response = await verifyOtp({
                email: email,
                otp: otp
            });

            console.log("Réponse backend :", response.data);

            if (response.data?.token) {
                localStorage.setItem("token", response.data.token);
                console.log("Token JWT sauvegardé dans localStorage :", response.data.token);
            }

            const msg = typeof response.data === "string"
                ? response.data
                : response.data?.message || "Code OTP vérifié avec succès !";

            setSuccess(msg);

            // Afficher la popup "Connecté"
            setShowConnectedPopup(true);

            setTimeout(() => {
                navigate("/home");
            }, 2000);

        } catch (error) {
            console.error("Erreur OTP :", error);

            const backendMessage = error.response
                ? (typeof error.response.data === "string"
                    ? error.response.data
                    : error.response.data?.message)
                : null;

            const isBlocked429 = error.response?.status === 429;
            const newAttempts = attempts + 1;
            setAttempts(newAttempts);

            if (isBlocked429 || newAttempts >= MAX_ATTEMPTS) {
                setBlocked(true);
                setError(
                    backendMessage ||
                    "Compte bloqué après 3 tentatives échouées."
                );
            } else {
                setError(
                    backendMessage ||
                    `Code OTP incorrect. Il vous reste ${MAX_ATTEMPTS - newAttempts} tentative(s).`
                );
            }
        } finally {
            setLoading(false);
        }
    };


    // =========================================
    // RENVOI OTP
    // =========================================

    const handleResend = async () => {

        if (seconds > 0) {
            return;
        }

        setError("");
        setSuccess("");
        setResending(true);

        try {
            const response = await resendOtp(email);

            console.log("Nouveau OTP :", response.data);

            setOtp("");
            setSeconds(OTP_DURATION);
            setAttempts(0);
            setBlocked(false);

            const msg = typeof response.data === "string"
                ? response.data
                : response.data?.message || "Un nouveau code OTP a été envoyé dans votre boîte email.";

            setSuccess(msg);

        } catch (error) {
            console.error("Erreur renvoi OTP :", error);

            if (error.response) {
                const msg = typeof error.response.data === "string"
                    ? error.response.data
                    : error.response.data?.message;
                setError(msg || "Impossible de renvoyer le code.");
            } else {
                setError("Impossible de contacter le serveur.");
            }
        } finally {
            setResending(false);
        }
    };


    // =========================================
    // RETOUR LOGIN
    // =========================================

    const handleBack = () => {

        navigate("/login");

    };


    // =========================================
    // PROTECTION
    // =========================================

    if (!email) {

        return null;

    }


    // =========================================
    // CALCUL PROGRESSION
    // =========================================

    const progress =
        (seconds / OTP_DURATION) * 100;


    // =========================================
    // RENDER
    // =========================================

    return (

        <>

        <div className="otp-page">

            <div className="otp-card">


                {/* ================================= */}
                {/* FORMULAIRE */}
                {/* ================================= */}

                <div className="otp-form">


                    <h1>
                        Vérification 2FA
                    </h1>


                    <p className="otp-subtitle">

                        Une étape supplémentaire est
                        nécessaire pour sécuriser votre connexion.

                    </p>


                    <div className="email-info">

                        <span>
                            Code envoyé à
                        </span>

                        <strong>
                            {email}
                        </strong>

                    </div>


                    <form onSubmit={handleVerify}>


                        {/* ================================= */}
                        {/* CODE OTP */}
                        {/* ================================= */}

                        <div className="otp-input-group">

                            <label>
                                Code de vérification
                            </label>


                            <input
                                type="text"
                                inputMode="numeric"
                                autoComplete="one-time-code"
                                maxLength="6"
                                value={otp}
                                onChange={handleOtpChange}
                                placeholder="000000"
                                disabled={blocked || seconds === 0}
                                className="otp-input"
                            />


                            <small>
                                Entrez le code à 6 chiffres reçu.
                            </small>

                        </div>


                        {/* ================================= */}
                        {/* TIMER */}
                        {/* ================================= */}

                        <div className="timer-section">

                            <div className="timer-label">

                                <span>
                                    Temps restant
                                </span>


                                <strong
                                    className={
                                        seconds === 0
                                            ? "expired"
                                            : ""
                                    }
                                >

                                    {formatTime(seconds)}

                                </strong>

                            </div>


                            {/* PROGRESS BAR */}

                            <div className="progress-container">

                                <div
                                    className="progress-bar"
                                    style={{
                                        width:
                                            `${progress}%`
                                    }}
                                />

                            </div>

                        </div>


                        {/* ================================= */}
                        {/* CONDITIONS OTP */}
                        {/* ================================= */}

                        <div className="otp-rules">

                            <p className="rules-title">
                                Conditions du code OTP
                            </p>


                            <div
                                className={
                                    otp.length === 6
                                        ? "rule valid"
                                        : "rule"
                                }
                            >

                                <span>
                                    {otp.length === 6
                                        ? "✓"
                                        : "○"
                                    }
                                </span>

                                Code composé de 6 chiffres

                            </div>


                            <div
                                className={
                                    seconds > 0
                                        ? "rule valid"
                                        : "rule invalid"
                                }
                            >

                                <span>
                                    {seconds > 0
                                        ? "✓"
                                        : "✕"
                                    }
                                </span>

                                Code non expiré

                            </div>


                            <div
                                className={
                                    attempts < MAX_ATTEMPTS
                                        ? "rule valid"
                                        : "rule invalid"
                                }
                            >

                                <span>
                                    {attempts < MAX_ATTEMPTS
                                        ? "✓"
                                        : "✕"
                                    }
                                </span>

                                Maximum 3 tentatives

                            </div>

                        </div>


                        {/* ================================= */}
                        {/* TENTATIVES */}
                        {/* ================================= */}

                        <div className="attempts-box">

                            <span>
                                Tentatives restantes
                            </span>


                            <strong>

                                {Math.max(
                                    0,
                                    MAX_ATTEMPTS - attempts
                                )}

                                {" / "}

                                {MAX_ATTEMPTS}

                            </strong>

                        </div>


                        {/* ================================= */}
                        {/* EXPIRATION */}
                        {/* ================================= */}

                        {seconds === 0 && (

                            <div className="expired-message">

                                <strong>
                                    ⏱️ Code expiré
                                </strong>

                                <p>

                                    Votre code OTP n'est plus
                                    valide.

                                    <br />

                                    Demandez un nouveau code
                                    pour continuer.

                                </p>

                            </div>

                        )}


                        {/* ================================= */}
                        {/* BLOCAGE */}
                        {/* ================================= */}

                        {blocked && (

                            <div className="blocked-message">

                                <strong>
                                    🚫 Vérification bloquée
                                </strong>

                                <p>

                                    Vous avez atteint le maximum
                                    de 3 tentatives.

                                </p>

                            </div>

                        )}


                        {/* ================================= */}
                        {/* ERROR */}
                        {/* ================================= */}

                        {error && (

                            <div className="otp-error">

                                ⚠️ {error}

                            </div>

                        )}


                        {/* ================================= */}
                        {/* SUCCESS */}
                        {/* ================================= */}

                        {success && (

                            <div className="otp-success">

                                ✓ {success}

                            </div>

                        )}


                        {/* ================================= */}
                        {/* VERIFY BUTTON */}
                        {/* ================================= */}

                        <button
                            type="submit"
                            className="verify-button"
                            disabled={
                                loading ||
                                otp.length !== 6 ||
                                seconds === 0 ||
                                blocked
                            }
                        >

                            {loading
                                ? "Vérification..."
                                : "Vérifier le code"
                            }

                        </button>


                    </form>


                    {/* ================================= */}
                    {/* RESEND */}
                    {/* ================================= */}

                    <div className="resend-container">


                        <p>

                            Vous n'avez pas reçu le code ?

                        </p>


                        <button
                            type="button"
                            className="resend-button"
                            disabled={
                                seconds > 0 ||
                                resending
                            }
                            onClick={handleResend}
                        >

                            {resending
                                ? "Envoi du code..."
                                : "Renvoyer le code"
                            }

                        </button>


                        {seconds > 0 && (

                            <span className="resend-info">

                                Disponible dans{" "}

                                {formatTime(seconds)}

                            </span>

                        )}

                    </div>


                    {/* ================================= */}
                    {/* BACK */}
                    {/* ================================= */}

                    <button
                        type="button"
                        className="back-button"
                        onClick={handleBack}
                    >

                        ← Retour à la connexion

                    </button>


                </div>


                {/* ================================= */}
                {/* PARTIE DROITE */}
                {/* ================================= */}

                <div className="otp-logo">

                    <div className="security-content">

                        <div className="lock-icon">
                            🔐
                        </div>

                        <h2>
                            Authentification sécurisée
                        </h2>

                        <p>

                            Votre identité est vérifiée
                            en deux étapes.

                        </p>


                        <div className="security-step">

                            <span>1</span>

                            <div>

                                <strong>
                                    Mot de passe
                                </strong>

                                <small>
                                    Vérification de votre compte
                                </small>

                            </div>

                        </div>


                        <div className="security-step">

                            <span>2</span>

                            <div>

                                <strong>
                                    Code OTP
                                </strong>

                                <small>
                                    Code à usage unique et limité
                                </small>

                            </div>

                        </div>

                    </div>

                </div>


            </div>

        </div>

        {/* Popup Connecté */}
        <StatusPopup
            type="connected"
            visible={showConnectedPopup}
            onClose={() => setShowConnectedPopup(false)}
            duration={2000}
        />

        </>

    );

}


export default Otp;