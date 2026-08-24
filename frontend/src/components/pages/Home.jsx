import { useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { logout } from "../../services/authService.js";
import StatusPopup from "./StatusPopup.jsx";
import "./Home.css";

function Home() {
    const navigate = useNavigate();

    // ============================
    // STATES
    // ============================

    const [logoutLoading, setLogoutLoading] = useState(false);
    const [showDisconnectedPopup, setShowDisconnectedPopup] = useState(false);

    // ============================
    // LOGOUT
    // ============================

    const handleLogout = async () => {
        setLogoutLoading(true);
        try {
            await logout();
            // Afficher la popup "Déconnecté"
            setShowDisconnectedPopup(true);
            // Naviguer vers /login après le délai de la popup
            setTimeout(() => {
                navigate("/login");
            }, 2500);
        } catch (error) {
            console.error("Erreur lors de la déconnexion :", error);
            setLogoutLoading(false);
        }
    };

    const handleClosePopup = useCallback(() => {
        setShowDisconnectedPopup(false);
    }, []);

    // ============================
    // RENDER
    // ============================

    return (
        <div className="home-page">
            <div className="home-card">
                <div className="home-icon">
                    ✓
                </div>

                <h1>
                    Authentification réussie
                </h1>

                <p className="home-subtitle">
                    Bienvenue dans votre espace.
                </p>

                <button
                    type="button"
                    onClick={handleLogout}
                    className={`logout-button ${logoutLoading ? "logout-loading" : ""}`}
                    disabled={logoutLoading}
                >
                    {logoutLoading ? (
                        <>
                            <span className="logout-spinner" />
                            Déconnexion...
                        </>
                    ) : (
                        "Se déconnecter"
                    )}
                </button>
            </div>

            {/* Popup Déconnecté */}
            <StatusPopup
                type="disconnected"
                visible={showDisconnectedPopup}
                onClose={handleClosePopup}
                duration={2500}
            />
        </div>
    );
}

export default Home;