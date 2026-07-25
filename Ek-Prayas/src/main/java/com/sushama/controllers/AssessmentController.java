package com.sushama.controllers;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.sushama.entities.Assessment;
import com.sushama.services.AssessmentService;

@RestController
@RequestMapping("/api/v1/assessment")
@CrossOrigin(origins = "http://localhost:3000")
public class AssessmentController {

    @Autowired
    AssessmentService assessmentService;

    @PostMapping("/add/{childId}")
    public ResponseEntity<?> addAssessment(@PathVariable Long childId, @RequestBody Assessment assessment)
    {
        return assessmentService.addAssessment(childId, assessment);
    }
    
    @GetMapping("/view/{childId}")
    public ResponseEntity<?> viewAssessment(@PathVariable Long childId)
    {
        return assessmentService.viewAssessment(childId);
    }
    
    //update
    @PutMapping("/update/{id}")
    public ResponseEntity<?> updateAssessment(@PathVariable Long id, @RequestBody Assessment assessment)
    {
        return assessmentService.updateAssessment(id, assessment);
    }
    
    //Delete
    @DeleteMapping("/delete/{id}")
    public ResponseEntity<?> deleteAssessment(@PathVariable Long id)
    {
        return assessmentService.deleteAssessment(id);
    }
}