package com.example.backend.controllers;

import com.example.backend.entity.User;
import com.example.backend.services.InterfaceUserService;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

@RestController
@RequestMapping("/api/auth")

public class userController {

    private final InterfaceUserService userService;

    public userController(InterfaceUserService userService) {
        this.userService = userService;
    }

    @PostMapping("/register")
    public String register(@RequestBody User user) {
        return userService.register(user);
    }

    @PostMapping("/login")
    public ResponseEntity<String> login(
            @RequestBody User request
    ) {
        try {
            String message = userService.login(request);
            return ResponseEntity.ok(message);

        } catch (RuntimeException e) {


            return ResponseEntity
                    .status(401)
                    .body(e.getMessage());
        }
    }

    @PostMapping("/loginotp")
    public ResponseEntity<String> loginotp(
            @RequestBody User user
    ) {

        try {

            String result = userService.loginotp(
                    user.getEmail(),
                    user.getPassword()
            );

            return ResponseEntity.ok(result);

        } catch (ResponseStatusException e) {

            return ResponseEntity
                    .status(e.getStatusCode())
                    .body(e.getReason());
        }
    }
}