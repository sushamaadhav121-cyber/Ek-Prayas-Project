package com.sushama.controllers;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.sushama.entities.TherapySession;
import com.sushama.services.TherapySessionService;

@RestController
@RequestMapping("/api/v1/therapy-session")
@CrossOrigin(origins = "http://localhost:3000")
public class TherapySessionController {

    @Autowired
    TherapySessionService therapySessionService;

    // Add Therapy Session
    @PostMapping("/add/{childId}/{therapistId}")
    public ResponseEntity<?> addTherapySession(
            @PathVariable Long childId,
            @PathVariable Long therapistId,
            @RequestBody TherapySession therapySession
    ) {
        return therapySessionService.addTherapySession(
                childId,
                therapistId,
                therapySession
        );
    }

    // View Therapy Sessions By Child
    @GetMapping("/view-child/{childId}")
    public ResponseEntity<?> viewSessionsByChild(
            @PathVariable Long childId
    ) {
        return therapySessionService
                .viewSessionsByChild(childId);
    }

    // View Therapy Sessions By Therapist
    @GetMapping("/view-therapist/{therapistId}")
    public ResponseEntity<?> viewSessionsByTherapist(
            @PathVariable Long therapistId
    ) {
        return therapySessionService
                .viewSessionsByTherapist(therapistId);
    }

    // Update Therapy Session
    @PutMapping("/update/{id}")
    public ResponseEntity<?> updateTherapySession(
            @PathVariable Long id,
            @RequestBody TherapySession therapySession
    ) {
        return therapySessionService
                .updateTherapySession(id, therapySession);
    }

    // Delete Therapy Session
    @DeleteMapping("/delete/{id}")
    public ResponseEntity<?> deleteTherapySession(
            @PathVariable Long id
    ) {
        return therapySessionService
                .deleteTherapySession(id);
    }
}