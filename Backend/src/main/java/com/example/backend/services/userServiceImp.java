package com.example.backend.services;


import com.example.backend.entity.User;
import com.example.backend.repository.userRepository;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

@Service

public class userServiceImp implements InterfaceUserService {

    private final userRepository userRepository;
    private final PasswordEncoder passwordEncoder;


    public userServiceImp(userRepository userRepository,
                          PasswordEncoder passwordEncoder, I_OtpService otpService, RedisOtpService redisOtpService, ServiceEmail emailService) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.otpService = otpService;
        this.redisOtpService = redisOtpService;
        this.emailService = emailService;
    }


    @Override
    public String register(User user) {


        if (userRepository.findByEmail(user.getEmail()).isPresent()) {
            return "User already exists";
        }


        user.setPassword(
                passwordEncoder.encode(user.getPassword())
        );

        userRepository.save(user);
        return "User registered successfully";
    }



    @Override
    public String login(User request) {


        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() ->
                        new RuntimeException("Email not found")
                );


        if (!passwordEncoder.matches(
                request.getPassword(),
                user.getPassword()
        )) {

            throw new RuntimeException("Invalid password");
        }


        return "Login successful";
    }



    private final I_OtpService otpService;

    private final RedisOtpService redisOtpService;
    private final ServiceEmail emailService;


    public String loginotp(String email, String password) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Email not found"));

        // Vérification du mot de passe
        if (!passwordEncoder.matches(password, user.getPassword())) {
            throw new ResponseStatusException(
                    HttpStatus.UNAUTHORIZED,
                    "Incorrect password");
        }

        String otp = otpService.generateOtp();

        redisOtpService.saveOtp(user.getEmail(), otp);

        emailService.sendOtp(user.getEmail(), otp);

        System.out.println("OTP envoyé : " + otp);
        System.out.println("OTP envoyé à : " + user.getEmail());

        return "OTP generated successfully";
    }




    }




















