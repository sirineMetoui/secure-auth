package com.example.backend.services;

import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;


@Service

public class ServiceEmail {


        private final JavaMailSender mailSender;


        public ServiceEmail(JavaMailSender mailSender) {
            this.mailSender = mailSender;
        }


        public void sendOtp(String email, String otp) {

            SimpleMailMessage message = new SimpleMailMessage();

            message.setFrom("sirine.meteoui@gmail.com");
            message.setTo(email);

            message.setSubject("Votre code OTP");

            message.setText(
                    "Bonjour,\n\n" +
                            "Votre code OTP est : " + otp +
                            "\n\nCe code expire dans 3 minutes.\n\n" +
                            "Ne partagez jamais ce code.\n\n"

            );


            mailSender.send(message);
        }
    }

