package com.sushama.controllers;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.sushama.dto.ParentDTO;
import com.sushama.services.ParentService;

@RestController
@RequestMapping("/api/v1/parent")
@CrossOrigin(origins = "http://localhost:3000")
public class ParentController {

    @Autowired
    ParentService parentService;

    @PostMapping("/save-profile/{userId}")
    public ResponseEntity<?> saveProfile(@PathVariable Long userId,
                                         @RequestBody ParentDTO parentDTO) {
    	
    	System.out.println("Inside Parent Controller");  //***new add this part****

        return parentService.saveProfile(userId, parentDTO);
    }
}