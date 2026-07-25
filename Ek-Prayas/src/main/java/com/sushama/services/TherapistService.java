package com.sushama.services;

import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import com.sushama.entities.Therapist;
import com.sushama.entities.User;
import com.sushama.repositories.TherapistRepository;
import com.sushama.repositories.UserRepository;
import com.sushama.response_wrapper.UniversalResponse;

@Service
public class TherapistService {

    @Autowired
    TherapistRepository therapistRepository;

    @Autowired
    UserRepository userRepository;

    @Autowired
    UniversalResponse response;
    
    
    //Add Therapist
    public ResponseEntity<?> addTherapist(Long userId, Therapist therapist)
    {
        Optional<User> optionalUser = userRepository.findById(userId);

        if (optionalUser.isEmpty())
        {
            return response.send("User Not Found", null, HttpStatus.NOT_FOUND
            );
        }

        Optional<Therapist> optionalTherapist = therapistRepository.findByUser(optionalUser.get());

        if (optionalTherapist.isPresent())
        {
            return response.send("Therapist Profile Already Exists", null, HttpStatus.BAD_REQUEST
            );
        }

        therapist.setUser(optionalUser.get());

        Therapist addedTherapist = therapistRepository.save(therapist);

        return response.send("Therapist Added Successfully", addedTherapist, HttpStatus.OK
        );
    }
    
    
    //View Therapist
    public ResponseEntity<?> viewTherapist(Long userId)
    {
        Optional<User> optionalUser = userRepository.findById(userId);

        if(optionalUser.isEmpty())
        {
            return response.send("User Not Found", null, HttpStatus.NOT_FOUND);
        }

        Optional<Therapist> optionalTherapist = therapistRepository.findByUser(optionalUser.get());

        if(optionalTherapist.isEmpty())
        {
            return response.send("Therapist Profile Not Found", null, HttpStatus.NOT_FOUND);
        }

        return response.send("Therapist Profile", optionalTherapist.get(), HttpStatus.OK
        );
    }
    
    //Update Therapist
    public ResponseEntity<?> updateTherapist(Long id, Therapist therapist)
    {
        Optional<Therapist> optionalTherapist = therapistRepository.findById(id);

        if(optionalTherapist.isEmpty())
        {
            return response.send("Therapist Not Found", null, HttpStatus.NOT_FOUND
            );
        }

        Therapist existingTherapist = optionalTherapist.get();

        existingTherapist.setFullName(therapist.getFullName());
        existingTherapist.setEmail(therapist.getEmail());
        existingTherapist.setSpecialization(therapist.getSpecialization());
        existingTherapist.setQualification(therapist.getQualification());
        existingTherapist.setContactNo(therapist.getContactNo());

        Therapist updatedTherapist = therapistRepository.save(existingTherapist);

        return response.send("Therapist Updated Successfully", updatedTherapist, HttpStatus.OK
        );
    }
}