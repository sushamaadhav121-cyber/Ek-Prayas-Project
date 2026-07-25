package com.sushama.dto;

import java.time.LocalDate;

import lombok.Data;

@Data
public class SpecialChildDTO {

    private String childName;

    private Integer age;

    private String gender;

    private LocalDate birthDate;

    private String disabilityType;

    private String address;
}