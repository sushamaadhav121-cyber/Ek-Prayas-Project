package com.sushama.controllers;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.sushama.entities.Therapist;
import com.sushama.services.TherapistService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/v1/therapist")
public class TherapistController {

    @Autowired
    private TherapistService therapistService;

    @PostMapping("/add/{userId}")
    public ResponseEntity<?> addTherapist(@PathVariable Long userId, @Valid @RequestBody Therapist therapist) 
    {
        return therapistService.addTherapist(userId, therapist);
    }
    
    @GetMapping("/view/{userId}")
    public ResponseEntity<?> viewTherapist(@PathVariable Long userId)
    {
        return therapistService.viewTherapist(userId);
    }
    
    @PutMapping("/update/{id}")
    public ResponseEntity<?> updateTherapist(
            @PathVariable Long id,
            @Valid @RequestBody Therapist therapist
    )
    {
        return therapistService.updateTherapist(id, therapist);
    }
}