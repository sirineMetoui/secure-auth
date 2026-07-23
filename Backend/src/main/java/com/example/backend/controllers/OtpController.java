package com.example.backend.controllers;

import com.example.backend.dto.VerifyOtpRequest;
import com.example.backend.dto.VerifyOtpResponse;
import com.example.backend.services.I_OtpService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

/**
 * Controller OTP — mappé sous /api/auth
 *
 *  POST /api/auth/verify-otp  →  vérification du code OTP reçu par email
 *  GET  /api/auth/test-otp    →  génère un OTP (dev / debug uniquement)
 */
@RestController
@RequestMapping("/api/auth")
public class OtpController {

    private final I_OtpService otpService;

    public OtpController(I_OtpService otpService) {
        this.otpService = otpService;
    }


    // ─────────────────────────────────────────────────────────────────────────
    //  POST /api/auth/verify-otp
    //
    //  Body JSON attendu :
    //  {
    //    "email" : "utilisateur@exemple.com",
    //    "otp"   : "483921"
    //  }
    //
    //  Réponses possibles :
    //    200 OK  → { "success": true,  "message": "OTP vérifié avec succès. Authentification accordée." }
    //    400 BAD REQUEST → { "success": false, "message": "Code OTP invalide." }
    //    400 BAD REQUEST → { "success": false, "message": "OTP expiré ou inexistant. Veuillez en demander un nouveau." }
    // ─────────────────────────────────────────────────────────────────────────
    @PostMapping("/verify-otp")
    public ResponseEntity<VerifyOtpResponse> verifyOtp(
            @RequestBody VerifyOtpRequest request) {

        // Validation basique des champs
        if (request.getEmail() == null || request.getEmail().isBlank()) {
            return ResponseEntity
                    .status(HttpStatus.BAD_REQUEST)
                    .body(new VerifyOtpResponse(false, "Le champ 'email' est obligatoire."));
        }

        if (request.getOtp() == null || request.getOtp().isBlank()) {
            return ResponseEntity
                    .status(HttpStatus.BAD_REQUEST)
                    .body(new VerifyOtpResponse(false, "Le champ 'otp' est obligatoire."));
        }

        try {
            String message = otpService.verifyOtp(
                    request.getEmail().trim(),
                    request.getOtp().trim()
            );
            return ResponseEntity.ok(new VerifyOtpResponse(true, message));

        } catch (ResponseStatusException ex) {
            return ResponseEntity
                    .status(ex.getStatusCode())
                    .body(new VerifyOtpResponse(false, ex.getReason()));
        }
    }


    @GetMapping("/test-otp")
    public ResponseEntity<String> testOTP() {
        return ResponseEntity.ok(otpService.generateOtp());
    }
}
