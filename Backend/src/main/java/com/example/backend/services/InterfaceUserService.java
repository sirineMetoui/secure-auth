package com.example.backend.services;


import com.example.backend.entity.User;
import org.springframework.stereotype.Service;

public interface InterfaceUserService {


    String register(User user);
    String login(User request);

    String loginotp(String email,String password);
}
