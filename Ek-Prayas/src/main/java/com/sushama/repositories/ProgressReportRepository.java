package com.sushama.repositories;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.sushama.entities.ProgressReport;

@Repository
public interface ProgressReportRepository
        extends JpaRepository<ProgressReport, Long> {

    List<ProgressReport> findBySpecialChildId(long childId);

    boolean existsByTherapistId(long therapistId);
}