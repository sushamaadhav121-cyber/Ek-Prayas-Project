package com.sushama.dto;

import com.sushama.enums.Role;

import lombok.Data;

@Data
public class UserRegister
{
    private String userName;

    private String password;

    private Role role;
}