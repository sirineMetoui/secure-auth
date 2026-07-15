package com.example.backend.services;


import com.example.backend.entity.User;
import com.example.backend.repository.userRepository;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import java.security.SecureRandom;

@Service
public class userServiceImp implements InterfaceUserService {

    private final userRepository userRepository;
    private final PasswordEncoder passwordEncoder;


    public userServiceImp(userRepository userRepository,
                          PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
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
}


