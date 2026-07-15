package com.example.backend.services;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.security.SecureRandom;
@Service
@RequiredArgsConstructor

public class OtpServiceImpl implements I_OtpService{

    private static final SecureRandom secureRandom = new SecureRandom();


    @Override
    public String generateOtp() {
        int otp = 100000 + secureRandom.nextInt(900000);

        return String.valueOf(otp);
    }
}
