package com.sushama.controllers;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.sushama.dto.ParentDTO;
import com.sushama.dto.TherapistDTO;
import com.sushama.services.AdminService;
import org.springframework.web.bind.annotation.PutMapping;

import com.sushama.entities.Parent;
import com.sushama.entities.Therapist;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/v1/admin")
public class AdminController {
    @Autowired
    private AdminService adminService;

    // Add Parent
    @PostMapping("/add-parent")
    public ResponseEntity<?> addParent(
            @Valid @RequestBody ParentDTO parentDTO) {

        return adminService.addParent(parentDTO);
    }

    // Add Therapist
    @PostMapping("/add-therapist")
    public ResponseEntity<?> addTherapist(
            @Valid @RequestBody TherapistDTO therapistDTO) {

        return adminService.addTherapist(therapistDTO);
    }

    // Get All Parents
    @GetMapping("/parents")
    public ResponseEntity<?> getAllParents() {

        return adminService.getAllParents();
    }

    // Get All Therapists
    @GetMapping("/therapists")
    public ResponseEntity<?> getAllTherapists() {

        return adminService.getAllTherapists();
    }

    // Get All Special Children
    @GetMapping("/children")
    public ResponseEntity<?> getAllChildren() {

        return adminService.getAllChildren();
    }
    
    //deleteParent
    @DeleteMapping("/delete-parent/{parentId}")
    public ResponseEntity<?> deleteParent(
            @PathVariable long parentId
    ) {
        return adminService.deleteParent(parentId);
    }
    
    //deleteTherapist
    @DeleteMapping("/delete-therapist/{therapistId}")
    public ResponseEntity<?> deleteTherapist(
            @PathVariable long therapistId
    ) {
        return adminService.deleteTherapist(therapistId);
    }
    
 // Update Therapist
    @PutMapping("/update-therapist/{therapistId}")
    public ResponseEntity<?> updateTherapist(
            @PathVariable long therapistId,
            @RequestBody Therapist therapist
    ) {
        return adminService.updateTherapist(therapistId, therapist);
    }
    
 // Update Parent
    @PutMapping("/update-parent/{parentId}")
    public ResponseEntity<?> updateParent(
            @PathVariable long parentId,
            @RequestBody Parent parent
    ) {
        return adminService.updateParent(parentId, parent);
    }
}