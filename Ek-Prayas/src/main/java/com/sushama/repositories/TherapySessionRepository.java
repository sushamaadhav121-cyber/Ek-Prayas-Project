package com.sushama.repositories;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.sushama.entities.SpecialChild;
import com.sushama.entities.Therapist;
import com.sushama.entities.TherapySession;

public interface TherapySessionRepository extends JpaRepository<TherapySession, Long> {

    List<TherapySession> findBySpecialChild(SpecialChild specialChild);
    List<TherapySession> findByTherapist(Therapist therapist);
    boolean existsByTherapistId(long therapistId);

}