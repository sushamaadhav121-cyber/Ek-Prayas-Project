package com.sushama.repositories;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.sushama.entities.Assessment;
import com.sushama.entities.SpecialChild;

public interface AssessmentRepository extends JpaRepository<Assessment, Long> {

	List<Assessment> findBySpecialChild(SpecialChild specialChild);

}