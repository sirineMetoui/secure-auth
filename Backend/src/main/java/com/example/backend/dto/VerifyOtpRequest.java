package com.example.backend.dto;

/**
 * DTO pour la requête de vérification OTP.
 * Reçu dans le body JSON : { "email": "...", "otp": "..." }
 */
public class VerifyOtpRequest {

    private String email;
    private String otp;

    public VerifyOtpRequest() {}

    public VerifyOtpRequest(String email, String otp) {
        this.email = email;
        this.otp   = otp;
    }

    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }

    public String getOtp() { return otp; }
    public void setOtp(String otp) { this.otp = otp; }
}
