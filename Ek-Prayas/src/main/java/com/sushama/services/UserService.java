package com.sushama.services;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.sushama.dto.UserLogin;
import com.sushama.entities.Admin;
import com.sushama.entities.Parent;
import com.sushama.entities.Therapist;
import com.sushama.entities.User;
import com.sushama.jwt.JWTResponseWrapper;
import com.sushama.jwt.JWTTokenGenerator;
import com.sushama.repositories.AdminRepository;
import com.sushama.repositories.ParentRepository;
import com.sushama.repositories.TherapistRepository;
import com.sushama.repositories.UserRepository;
import com.sushama.response_wrapper.UniversalResponse;

@Service
public class UserService {

    @Autowired
    UniversalResponse response;

    @Autowired
    UserRepository userRepository;

    @Autowired
    PasswordEncoder passwordEncoder;

    @Autowired
    AuthenticationManager authenticationManager;

    @Autowired
    MyUserDetailsService myUserDetailsService;

    @Autowired
    JWTTokenGenerator jwtTokenGenerator;

    @Autowired
    JWTResponseWrapper jwtResponseWrapper;
    
    @Autowired
    ParentRepository parentRepository;

    @Autowired
    TherapistRepository therapistRepository;

    @Autowired
    AdminRepository adminRepository;

    // Register
    public ResponseEntity<?> register(User user)
    {
        if (userRepository.existsByUserName(user.getUserName()))
        {
            return response.send("Username already exists", null, HttpStatus.FOUND);
        }

        user.setPassword(passwordEncoder.encode(user.getPassword()));

        User savedUser = userRepository.save(user);

        return response.send("Registration Success", savedUser, HttpStatus.OK);
    }

    // Login
    public ResponseEntity<?> login(UserLogin userLogin) {

        try {

            authenticationManager.authenticate(new UsernamePasswordAuthenticationToken(
					                            userLogin.getUserName(),
					                            userLogin.getPassword()));

        } catch (BadCredentialsException e) {

            return response.send("Bad Credentials", null, HttpStatus.NOT_FOUND);
        }

        UserDetails userDetails = myUserDetailsService.loadUserByUsername(userLogin.getUserName());

        User existingUser = userRepository.findByUserName(userLogin.getUserName()).get();

        String role = existingUser.getRole().name();

        String jwtToken = jwtTokenGenerator.generateToken(userDetails, role);

        jwtResponseWrapper.setId(existingUser.getId());
        jwtResponseWrapper.setRole(role);
        jwtResponseWrapper.setToken(jwtToken);

        return response.send("Login Success", jwtResponseWrapper, HttpStatus.OK);
     }
     
    //get All Users
    public ResponseEntity<?> getAllUsers()
    {
        return response.send("All Users", userRepository.findAll(), HttpStatus.OK);
    }
    
}
