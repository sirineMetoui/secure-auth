package com.example.backend.services;

public interface I_OtpService {
    String generateOtp();
    String verifyOtp(String email, String otp) ;

    }
