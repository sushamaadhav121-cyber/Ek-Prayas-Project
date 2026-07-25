package com.sushama.controllers;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.sushama.dto.UserLogin;
import com.sushama.entities.User;
import com.sushama.services.UserService;

@RestController
@RequestMapping("/api/v1")

public class UserController
{
    @Autowired
    UserService userService;

    // Register API
    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody User user)
    {
        return userService.register(user);
    }

    // Login API
    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody UserLogin userLogin)
    {
        return userService.login(userLogin);
    }
    
    @GetMapping("/users")
    public ResponseEntity<?> getAllUsers()
    {
        return userService.getAllUsers();
    }
}
