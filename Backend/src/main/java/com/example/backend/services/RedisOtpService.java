package com.example.backend.services;


import lombok.RequiredArgsConstructor;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.stereotype.Service;

import java.time.Duration;

@Service
@RequiredArgsConstructor
public class RedisOtpService {
    private final RedisTemplate<String,String> redisTemplate;


    // durée de vie OTP = 180 secondes
    private static final long OTP_EXPIRATION = 180;



    public void saveOtp(String email, String otp){


        // création de la clé Redis
        String key = "OTP:" + email;



        redisTemplate.opsForValue()
                .set(
                        key,
                        otp,
                        Duration.ofSeconds(OTP_EXPIRATION)
                );

    }


    public String getOtp(String email) {
        String key = "OTP:" + email;
        return redisTemplate.opsForValue().get(key);
    }


    public void deleteOtp(String email) {
        String key = "OTP:" + email;
        redisTemplate.delete(key);
    }

    // ─── Rate Limiting ───────────────────────────────────────────────────────────

    private static final long BLOCK_DURATION_SECONDS = 300; // 5 minutes
    private static final int  MAX_ATTEMPTS            = 3;

    /**
     * Incrémente le compteur d'échecs pour cet email.
     * Le compteur expire automatiquement en même temps que l'OTP (180 s).
     * @return le nombre de tentatives après incrémentation
     */
    public int incrementFailedAttempts(String email) {
        String key = "OTP_ATTEMPTS:" + email;
        Long count = redisTemplate.opsForValue().increment(key);
        // On fixe un TTL la première fois (expire avec l'OTP)
        if (count != null && count == 1) {
            redisTemplate.expire(key, Duration.ofSeconds(OTP_EXPIRATION));
        }
        return count != null ? count.intValue() : 1;
    }

    /**
     * Bloque l'utilisateur pendant BLOCK_DURATION_SECONDS.
     */
    public void blockUser(String email) {
        String key = "OTP_BLOCKED:" + email;
        redisTemplate.opsForValue()
                .set(key, "blocked", Duration.ofSeconds(BLOCK_DURATION_SECONDS));
    }

    /**
     * Retourne true si l'utilisateur est actuellement bloqué.
     */
    public boolean isUserBlocked(String email) {
        String key = "OTP_BLOCKED:" + email;
        return Boolean.TRUE.equals(redisTemplate.hasKey(key));
    }

    /**
     * Réinitialise le compteur d'échecs après une vérification réussie.
     */
    public void resetFailedAttempts(String email) {
        redisTemplate.delete("OTP_ATTEMPTS:" + email);
    }
}
