package com.sushama.entities;

import java.time.LocalDate;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.ManyToOne;
import jakarta.validation.constraints.Size;
import lombok.Data;

@Entity
@Data

public class ProgressReport
{
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    private long id;

    @Column(nullable = false)
    private LocalDate reportDate;

    @Column(nullable = false)
    private String progressLevel;

    @Column(nullable = false)
    @Size(min = 5, max = 200, message = "Comments must be 5-150 characters")
    private String comments;

    @Column(nullable = false)
    @Size(min = 5, max = 200, message = "Recommendations must be 5-150 characters")
    private String recommendations;

    @ManyToOne
    private SpecialChild specialChild;
    
    @ManyToOne
    private Therapist therapist;
}