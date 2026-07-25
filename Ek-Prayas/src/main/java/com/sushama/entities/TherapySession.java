package com.sushama.entities;

import java.time.LocalDate;

import com.fasterxml.jackson.annotation.JsonIgnore;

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
public class TherapySession
{
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    private long id;

    @Column(nullable = false)
    private LocalDate sessionDate;

    @Column(nullable = false)
    private String therapyType;

    @Column(nullable = false)
    private int duration;

    @Column(nullable = false)
    @Size(min = 5, max = 200, message = "Notes must be 5-200 characters")
    private String notes;

    @ManyToOne
    @JsonIgnore
    private SpecialChild specialChild;

    @ManyToOne
    @JsonIgnore
    private Therapist therapist;
}