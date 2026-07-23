package com.example.backend.services;

import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.security.SecureRandom;

@Service
@RequiredArgsConstructor
public class OtpServiceImpl implements I_OtpService {

    private static final SecureRandom secureRandom = new SecureRandom();

    // Injection via @RequiredArgsConstructor (Lombok génère le constructeur)
    private final RedisOtpService redisOtpService;


    @Override
    public String generateOtp() {
        int otp = 100000 + secureRandom.nextInt(900000);
        return String.valueOf(otp);
    }


    @Override
    public String verifyOtp(String email, String otp) {

        // 1️⃣  Vérifier si l'utilisateur est bloqué (trop de tentatives)
        if (redisOtpService.isUserBlocked(email)) {
            throw new ResponseStatusException(
                    HttpStatus.TOO_MANY_REQUESTS,           // 429
                    "Compte temporairement bloqué après 3 tentatives échouées. " +
                    "Veuillez réessayer dans 10 minutes."
            );
        }

        // 2️⃣  Récupération de l'OTP stocké dans Redis
        String savedOtp = redisOtpService.getOtp(email);

        // OTP introuvable ou expiré (TTL Redis dépassé)
        if (savedOtp == null) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "OTP expiré ou inexistant. Veuillez en demander un nouveau."
            );
        }

        // 3️⃣  Comparaison sécurisée
        if (!savedOtp.equals(otp)) {

            // Incrémenter le compteur d'échecs
            int attempts = redisOtpService.incrementFailedAttempts(email);

            if (attempts >= 3) {
                // Bloquer l'utilisateur et supprimer l'OTP
                redisOtpService.blockUser(email);
                redisOtpService.deleteOtp(email);
                throw new ResponseStatusException(
                        HttpStatus.TOO_MANY_REQUESTS,       // 429
                        "Compte bloqué après 3 tentatives échouées. " +
                        "Veuillez réessayer dans 10 minutes."
                );
            }

            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Code OTP invalide. Tentative " + attempts + "/3."
            );
        }

        // 4️⃣  Succès : supprimer l'OTP + réinitialiser le compteur (anti-rejeu)
        redisOtpService.deleteOtp(email);
        redisOtpService.resetFailedAttempts(email);

        return "OTP vérifié avec succès. Authentification accordée.";
    }
}
