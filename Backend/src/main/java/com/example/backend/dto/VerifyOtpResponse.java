package com.example.backend.dto;

/**
 * DTO pour la réponse de vérification OTP.
 * Retourné en JSON : { "success": true/false, "message": "..." }
 */
public class VerifyOtpResponse {

    private boolean success;
    private String  message;

    public VerifyOtpResponse() {}

    public VerifyOtpResponse(boolean success, String message) {
        this.success = success;
        this.message = message;
    }

    public boolean isSuccess()            { return success; }
    public void setSuccess(boolean success){ this.success = success; }

    public String getMessage()            { return message; }
    public void setMessage(String message){ this.message = message; }
}
