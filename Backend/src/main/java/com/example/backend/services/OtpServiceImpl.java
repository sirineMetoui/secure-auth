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

        // Récupération de l'OTP stocké dans Redis
        String savedOtp = redisOtpService.getOtp(email);

        // OTP introuvable ou expiré (TTL Redis dépassé)
        if (savedOtp == null) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "OTP expiré ou inexistant. Veuillez en demander un nouveau."
            );
        }

        // Comparaison sécurisée
        if (!savedOtp.equals(otp)) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Code OTP invalide."
            );
        }

        // Suppression de l'OTP après vérification réussie (anti-rejeu)
        redisOtpService.deleteOtp(email);

        return "OTP vérifié avec succès. Authentification accordée.";
    }
}
