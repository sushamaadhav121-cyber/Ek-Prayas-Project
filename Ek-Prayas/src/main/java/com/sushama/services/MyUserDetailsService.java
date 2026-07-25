package com.sushama.services;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import com.sushama.entities.User;
import com.sushama.repositories.UserRepository;

@Service
public class MyUserDetailsService implements UserDetailsService {

    @Autowired
    UserRepository userRepository;

    @Override
    public UserDetails loadUserByUsername(String username)
            throws UsernameNotFoundException {

        User existingUser = userRepository.findByUserName(username)
                .orElseThrow(() ->
                        new UsernameNotFoundException(
                                "User not found with username: " + username));

        List<SimpleGrantedAuthority> authorities =
                List.of(new SimpleGrantedAuthority(existingUser.getRole().name()));

        return new org.springframework.security.core.userdetails.User(
                existingUser.getUserName(),
                existingUser.getPassword(),
                authorities
        );
    }
}