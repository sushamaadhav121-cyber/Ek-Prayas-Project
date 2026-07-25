package com.sushama.services;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import com.sushama.entities.Assessment;
import com.sushama.entities.SpecialChild;
import com.sushama.repositories.AssessmentRepository;
import com.sushama.repositories.SpecialChildRepository;
import com.sushama.response_wrapper.UniversalResponse;

@Service
public class AssessmentService {

    @Autowired
    AssessmentRepository assessmentRepository;

    @Autowired
    SpecialChildRepository specialChildRepository;

    @Autowired
    UniversalResponse response;

    // Add Assessment
    public ResponseEntity<?> addAssessment(Long childId, Assessment assessment)
    {
        Optional<SpecialChild> optionalChild = specialChildRepository.findById(childId);

        if(optionalChild.isEmpty())
        {
            return response.send("Child Not Found", null, HttpStatus.NOT_FOUND);
        }

        assessment.setSpecialChild(optionalChild.get());
        
        assessment.setAssessmentDate(LocalDate.now());
        Assessment savedAssessment = assessmentRepository.save(assessment);

        return response.send("Assessment Added Successfully", savedAssessment, HttpStatus.OK);
    }
    
 // View Assessment
    public ResponseEntity<?> viewAssessment(Long childId)
    {
        Optional<SpecialChild> optionalChild = specialChildRepository.findById(childId);

        if(optionalChild.isEmpty())
        {
            return response.send("Child Not Found", null, HttpStatus.NOT_FOUND);
        }

        List<Assessment> assessmentList = assessmentRepository.findBySpecialChild(optionalChild.get());

        return response.send("Assessment List", assessmentList, HttpStatus.OK);
    }
    
 // Update Assessment
    public ResponseEntity<?> updateAssessment(Long id, Assessment assessment)
    {
        Optional<Assessment> optionalAssessment = assessmentRepository.findById(id);

        if(optionalAssessment.isEmpty())
        {
            return response.send("Assessment Not Found", null, HttpStatus.NOT_FOUND);
        }

        Assessment existingAssessment = optionalAssessment.get();

        assessment.setId(existingAssessment.getId());
        assessment.setSpecialChild(existingAssessment.getSpecialChild());

        Assessment updatedAssessment = assessmentRepository.save(assessment);

        return response.send("Assessment Updated Successfully", updatedAssessment, HttpStatus.OK);
    }
    
 // Delete Assessment
    public ResponseEntity<?> deleteAssessment(Long id)
    {
        Optional<Assessment> optionalAssessment = assessmentRepository.findById(id);

        if(optionalAssessment.isEmpty())
        {
            return response.send("Assessment Not Found", null, HttpStatus.NOT_FOUND);
        }

        assessmentRepository.deleteById(id);

        return response.send("Assessment Deleted Successfully", null, HttpStatus.OK);
    }

}