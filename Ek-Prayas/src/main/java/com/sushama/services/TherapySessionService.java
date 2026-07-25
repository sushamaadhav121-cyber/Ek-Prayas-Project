package com.sushama.services;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import com.sushama.entities.SpecialChild;
import com.sushama.entities.Therapist;
import com.sushama.entities.TherapySession;
import com.sushama.repositories.SpecialChildRepository;
import com.sushama.repositories.TherapistRepository;
import com.sushama.repositories.TherapySessionRepository;
import com.sushama.response_wrapper.UniversalResponse;

@Service
public class TherapySessionService {

    @Autowired
    TherapySessionRepository therapySessionRepository;

    @Autowired
    SpecialChildRepository specialChildRepository;

    @Autowired
    TherapistRepository therapistRepository;

    @Autowired
    UniversalResponse response;

    // Add Therapy Session
    public ResponseEntity<?> addTherapySession(
            Long childId,
            Long therapistId,
            TherapySession therapySession
    ) {
        Optional<SpecialChild> optionalChild =
                specialChildRepository.findById(childId);

        if (optionalChild.isEmpty()) {
            return response.send(
                    "Child Not Found",
                    null,
                    HttpStatus.NOT_FOUND
            );
        }

        Optional<Therapist> optionalTherapist =
                therapistRepository.findById(therapistId);

        if (optionalTherapist.isEmpty()) {
            return response.send(
                    "Therapist Not Found",
                    null,
                    HttpStatus.NOT_FOUND
            );
        }

        therapySession.setSpecialChild(optionalChild.get());
        therapySession.setTherapist(optionalTherapist.get());

        TherapySession savedSession =
                therapySessionRepository.save(therapySession);

        return response.send(
                "Therapy Session Added Successfully",
                savedSession,
                HttpStatus.OK
        );
    }

    // View Therapy Sessions By Child
    public ResponseEntity<?> viewSessionsByChild(Long childId) {
        Optional<SpecialChild> optionalChild =
                specialChildRepository.findById(childId);

        if (optionalChild.isEmpty()) {
            return response.send(
                    "Child Not Found",
                    null,
                    HttpStatus.NOT_FOUND
            );
        }

        List<TherapySession> sessionList =
                therapySessionRepository
                        .findBySpecialChild(optionalChild.get());

        return response.send(
                "Therapy Session List",
                sessionList,
                HttpStatus.OK
        );
    }

    // View Therapy Sessions By Therapist
    public ResponseEntity<?> viewSessionsByTherapist(Long therapistId) {
        Optional<Therapist> optionalTherapist =
                therapistRepository.findById(therapistId);

        if (optionalTherapist.isEmpty()) {
            return response.send(
                    "Therapist Not Found",
                    null,
                    HttpStatus.NOT_FOUND
            );
        }

        List<TherapySession> sessionList =
                therapySessionRepository
                        .findByTherapist(optionalTherapist.get());

        return response.send(
                "Therapist Session List",
                sessionList,
                HttpStatus.OK
        );
    }

    // Update Therapy Session
    public ResponseEntity<?> updateTherapySession(
            Long id,
            TherapySession therapySession
    ) {
        Optional<TherapySession> optionalSession =
                therapySessionRepository.findById(id);

        if (optionalSession.isEmpty()) {
            return response.send(
                    "Therapy Session Not Found",
                    null,
                    HttpStatus.NOT_FOUND
            );
        }

        TherapySession existingSession = optionalSession.get();

        therapySession.setId(existingSession.getId());
        therapySession.setSpecialChild(
                existingSession.getSpecialChild()
        );
        therapySession.setTherapist(
                existingSession.getTherapist()
        );

        TherapySession updatedSession =
                therapySessionRepository.save(therapySession);

        return response.send(
                "Therapy Session Updated Successfully",
                updatedSession,
                HttpStatus.OK
        );
    }

    // Delete Therapy Session
    public ResponseEntity<?> deleteTherapySession(Long id) {
        Optional<TherapySession> optionalSession =
                therapySessionRepository.findById(id);

        if (optionalSession.isEmpty()) {
            return response.send(
                    "Therapy Session Not Found",
                    null,
                    HttpStatus.NOT_FOUND
            );
        }

        therapySessionRepository.deleteById(id);

        return response.send(
                "Therapy Session Deleted Successfully",
                null,
                HttpStatus.OK
        );
    }
}