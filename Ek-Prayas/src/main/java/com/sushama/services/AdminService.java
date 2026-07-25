package com.sushama.services;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.sushama.dto.ParentDTO;
import com.sushama.dto.TherapistDTO;
import com.sushama.entities.Parent;
import com.sushama.entities.Therapist;
import com.sushama.entities.User;
import com.sushama.enums.Role;
import com.sushama.repositories.ParentRepository;
import com.sushama.repositories.SpecialChildRepository;
import com.sushama.repositories.TherapistRepository;
import com.sushama.repositories.UserRepository;
import com.sushama.response_wrapper.UniversalResponse;
//import com.sushama.repositories.ProgressReportRepository;
//import com.sushama.repositories.TherapySessionRepository;

@Service
public class AdminService {

    @Autowired
    private UniversalResponse response;

    @Autowired
    private ParentRepository parentRepository;

    @Autowired
    private TherapistRepository therapistRepository;

    @Autowired
    private SpecialChildRepository specialChildRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;
    
//    @Autowired
//    private TherapySessionRepository therapySessionRepository;
//
//    @Autowired
//    private ProgressReportRepository progressReportRepository;

    // Add Parent
    @Transactional
    public ResponseEntity<?> addParent(ParentDTO request) {

        if (userRepository.existsByUserName(request.getUserName())) {
            return response.send(
                    "Username already exists",
                    null,
                    HttpStatus.BAD_REQUEST
            );
        }

        if (parentRepository.existsByEmail(request.getEmail())) {
            return response.send(
                    "Email already exists",
                    null,
                    HttpStatus.BAD_REQUEST
            );
        }

        if (parentRepository.existsByPhone(request.getPhone())) {
            return response.send(
                    "Phone number already exists",
                    null,
                    HttpStatus.BAD_REQUEST
            );
        }

        User user = new User();
        user.setUserName(request.getUserName());
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        user.setRole(Role.PARENT);

        User savedUser = userRepository.save(user);

        Parent parent = new Parent();
        parent.setFullName(request.getFullName());
        parent.setEmail(request.getEmail());
        parent.setPhone(request.getPhone());
        parent.setAddress(request.getAddress());
        parent.setUser(savedUser);

        Parent savedParent = parentRepository.save(parent);

        return response.send(
                "Parent added successfully",
                savedParent,
                HttpStatus.CREATED
        );
    }

    // Add Therapist
    @Transactional
    public ResponseEntity<?> addTherapist(TherapistDTO request) {

        if (userRepository.existsByUserName(request.getUserName())) {
            return response.send(
                    "Username already exists",
                    null,
                    HttpStatus.BAD_REQUEST
            );
        }

        if (therapistRepository.existsByEmail(request.getEmail())) {
            return response.send(
                    "Email already exists",
                    null,
                    HttpStatus.BAD_REQUEST
            );
        }

        if (therapistRepository.existsByContactNo(request.getContactNo())) {
            return response.send(
                    "Contact number already exists",
                    null,
                    HttpStatus.BAD_REQUEST
            );
        }

        User user = new User();
        user.setUserName(request.getUserName());
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        user.setRole(Role.THERAPIST);

        User savedUser = userRepository.save(user);

        Therapist therapist = new Therapist();
        therapist.setFullName(request.getFullName());
        therapist.setEmail(request.getEmail());
        therapist.setSpecialization(request.getSpecialization());
        therapist.setQualification(request.getQualification());
        therapist.setContactNo(request.getContactNo());
        therapist.setActive(true);
        therapist.setUser(savedUser);

        Therapist savedTherapist = therapistRepository.save(therapist);

        return response.send(
                "Therapist added successfully",
                savedTherapist,
                HttpStatus.CREATED
        );
    }

    // Get All Parents
    public ResponseEntity<?> getAllParents() {
        return response.send(
                "All Parents",
                parentRepository.findAll(),
                HttpStatus.OK
        );
    }

    // Get All Therapists
    public ResponseEntity<?> getAllTherapists() {

        return response.send(
                "All Active Therapists",
                therapistRepository.findByActiveTrue(),
                HttpStatus.OK
        );
    }

    // Get All Special Children
    public ResponseEntity<?> getAllChildren() {
        return response.send(
                "All Special Children",
                specialChildRepository.findAll(),
                HttpStatus.OK
        );
    }
    
 // deleteParent
    @Transactional
    public ResponseEntity<?> deleteParent(long parentId) {

        Parent parent = parentRepository.findById(parentId)
                .orElseThrow(() ->
                        new RuntimeException("Parent not found with id: " + parentId)
                );

        User user = parent.getUser();

        parentRepository.delete(parent);

        if (user != null) {
            userRepository.delete(user);
        }

        return response.send(
                "Parent deleted successfully",
                null,
                HttpStatus.OK
        );
    }
    
    //deleteTherapist
    @Transactional
    public ResponseEntity<?> deleteTherapist(long therapistId) {

        Therapist therapist = therapistRepository.findById(therapistId)
                .orElse(null);

        if (therapist == null) {
            return response.send(
                    "Therapist not found with id: " + therapistId,
                    null,
                    HttpStatus.NOT_FOUND
            );
        }

        // Already inactive?
        if (!therapist.isActive()) {
            return response.send(
                    "Therapist is already deleted",
                    null,
                    HttpStatus.BAD_REQUEST
            );
        }

        // Soft Delete
        therapist.setActive(false);
        therapistRepository.save(therapist);

        return response.send(
                "Therapist deleted successfully",
                null,
                HttpStatus.OK
        );
    }
    
    //updateTherapist
    @Transactional
    public ResponseEntity<?> updateTherapist(long therapistId, Therapist therapist) {

        Therapist existingTherapist = therapistRepository.findById(therapistId)
                .orElse(null);

        if (existingTherapist == null) {
            return response.send(
                    "Therapist not found",
                    null,
                    HttpStatus.NOT_FOUND
            );
        }

        if (therapistRepository.existsByEmailAndIdNot(
                therapist.getEmail(), therapistId)) {

            return response.send(
                    "Email already exists",
                    null,
                    HttpStatus.BAD_REQUEST
            );
        }

        if (therapistRepository.existsByContactNoAndIdNot(
                therapist.getContactNo(), therapistId)) {

            return response.send(
                    "Contact number already exists",
                    null,
                    HttpStatus.BAD_REQUEST
            );
        }

        existingTherapist.setFullName(therapist.getFullName());
        existingTherapist.setEmail(therapist.getEmail());
        existingTherapist.setSpecialization(therapist.getSpecialization());
        existingTherapist.setQualification(therapist.getQualification());
        existingTherapist.setContactNo(therapist.getContactNo());

        therapistRepository.save(existingTherapist);

        return response.send(
                "Therapist updated successfully",
                existingTherapist,
                HttpStatus.OK
        );
    }
    
 // Update Parent
    @Transactional
    public ResponseEntity<?> updateParent(long parentId, Parent parent) {

        Parent existingParent = parentRepository.findById(parentId)
                .orElse(null);

        if (existingParent == null) {
            return response.send(
                    "Parent not found",
                    null,
                    HttpStatus.NOT_FOUND
            );
        }

        if (parentRepository.existsByEmailAndIdNot(
                parent.getEmail(), parentId)) {

            return response.send(
                    "Email already exists",
                    null,
                    HttpStatus.BAD_REQUEST
            );
        }

        if (parentRepository.existsByPhoneAndIdNot(
                parent.getPhone(), parentId)) {

            return response.send(
                    "Phone number already exists",
                    null,
                    HttpStatus.BAD_REQUEST
            );
        }

        existingParent.setFullName(parent.getFullName());
        existingParent.setEmail(parent.getEmail());
        existingParent.setPhone(parent.getPhone());
        existingParent.setAddress(parent.getAddress());

        parentRepository.save(existingParent);

        return response.send(
                "Parent updated successfully",
                existingParent,
                HttpStatus.OK
        );
    }
}