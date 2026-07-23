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
}
