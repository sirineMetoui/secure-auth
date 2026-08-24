import { useEffect } from "react";
import "./StatusPopup.css";

/**
 * StatusPopup
 *
 * Affiche une popup flottante pour informer l'utilisateur
 * de son état de connexion (connecté / déconnecté).
 *
 * Props :
 *  - type     : "connected" | "disconnected"
 *  - visible  : boolean
 *  - onClose  : function — appelée après la durée d'affichage
 *  - duration : (optionnel) durée en ms avant fermeture automatique (défaut 2500)
 */
function StatusPopup({ type, visible, onClose, duration = 2500 }) {

    // Fermeture automatique après `duration` ms
    useEffect(() => {

        if (!visible) return;

        const timer = setTimeout(() => {
            onClose();
        }, duration);

        return () => clearTimeout(timer);

    }, [visible, duration, onClose]);


    if (!visible) return null;


    const isConnected = type === "connected";

    return (

        <div className={`status-popup ${isConnected ? "popup-connected" : "popup-disconnected"}`}>

            {/* Icône */}
            <div className="popup-icon">
                {isConnected ? "✓" : "✕"}
            </div>

            {/* Texte */}
            <div className="popup-text">
                <span className="popup-title">
                    {isConnected ? "Connecté" : "Déconnecté"}
                </span>
                <span className="popup-subtitle">
                    {isConnected
                        ? "Vous êtes maintenant connecté."
                        : "Vous avez été déconnecté avec succès."
                    }
                </span>
            </div>

            {/* Barre de progression */}
            <div
                className="popup-progress"
                style={{ animationDuration: `${duration}ms` }}
            />

        </div>

    );
}

export default StatusPopup;
