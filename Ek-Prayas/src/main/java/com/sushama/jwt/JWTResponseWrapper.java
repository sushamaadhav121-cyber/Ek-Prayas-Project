package com.sushama.jwt;

import org.springframework.stereotype.Component;

import lombok.Data;

@Component
@Data
public class JWTResponseWrapper
{
    private long id;

    private String role;

    private String token;
}
