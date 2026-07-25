package com.sushama.repositories;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.sushama.entities.Therapist;
import com.sushama.entities.User;

public interface TherapistRepository
        extends JpaRepository<Therapist, Long> {

    Optional<Therapist> findByUser(User user);

    boolean existsByEmail(String email);

    boolean existsByContactNo(String contactNo);

    List<Therapist> findByActiveTrue();

    boolean existsByEmailAndIdNot(String email, long id);

    boolean existsByContactNoAndIdNot(String contactNo, long id);
}