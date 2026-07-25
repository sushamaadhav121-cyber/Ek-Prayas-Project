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
public class Activity
{
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    private long id;

    @Column(nullable = false)
    @Size(min = 3, max = 50, message = "Activity name must be 3-50 characters")
    private String activityName;

    @Column(nullable = false)
    private String activityType;

    @Column(nullable = false)
    private LocalDate activityDate;

    @Column(nullable = false)
    @Size(min = 5, max = 200, message = "Description must be 5-200 characters")
    private String description;

    @ManyToOne
    private SpecialChild specialChild;
}