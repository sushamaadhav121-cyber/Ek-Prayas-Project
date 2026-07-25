package com.sushama.entities;

import java.time.LocalDate;

import com.fasterxml.jackson.annotation.JsonIgnore;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.ManyToOne;
import lombok.Data;

@Entity
@Data
public class Assessment
{
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    private long id;
    
   
    private LocalDate assessmentDate;

    @Column(nullable = false)
    private String communicationSkill;

    @Column(nullable = false)
    private String motorSkill;

    @Column(nullable = false)
    private String socialSkill;

    @Column(nullable = false)
    private String remarks;

    @ManyToOne
    @JsonIgnore
    private SpecialChild specialChild;
}