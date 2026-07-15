package com.example.backend.controllers;


import com.example.backend.services.I_OtpService;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class OtpController {


    private final I_OtpService otpService;


    public OtpController(I_OtpService otpService) {
        this.otpService = otpService;
    }



    @GetMapping("/test_OTP")
    public String testOTP(){


        return otpService.generateOtp();
    }
}


