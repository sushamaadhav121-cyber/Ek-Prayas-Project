package com.sushama.services;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.sushama.entities.ProgressReport;
import com.sushama.entities.SpecialChild;
import com.sushama.entities.Therapist;
import com.sushama.repositories.ProgressReportRepository;
import com.sushama.repositories.SpecialChildRepository;
import com.sushama.repositories.TherapistRepository;

@Service
public class ProgressReportService
{
    @Autowired
    private ProgressReportRepository progressReportRepository;

    @Autowired
    private SpecialChildRepository specialChildRepository;

    @Autowired
    private TherapistRepository therapistRepository;

    public ProgressReport addProgressReport(
            ProgressReport progressReport,
            long childId,
            long therapistId)
    {
        SpecialChild specialChild =
                specialChildRepository.findById(childId)
                .orElseThrow(() ->
                    new RuntimeException(
                        "Special child not found with id: " + childId
                    )
                );

        Therapist therapist =
                therapistRepository.findById(therapistId)
                .orElseThrow(() ->
                    new RuntimeException(
                        "Therapist not found with id: " + therapistId
                    )
                );

        progressReport.setSpecialChild(specialChild);
        progressReport.setTherapist(therapist);

        return progressReportRepository.save(progressReport);
    }

    public List<ProgressReport> viewReportsByChild(long childId)
    {
        return progressReportRepository
                .findBySpecialChildId(childId);
    }

    public ProgressReport viewProgressReportById(long id)
    {
        return progressReportRepository.findById(id)
                .orElseThrow(() ->
                    new RuntimeException(
                        "Progress report not found with id: " + id
                    )
                );
    }

    public ProgressReport updateProgressReport(
            long id,
            ProgressReport updatedReport)
    {
        ProgressReport existingReport =
                viewProgressReportById(id);

        existingReport.setReportDate(
                updatedReport.getReportDate()
        );

        existingReport.setProgressLevel(
                updatedReport.getProgressLevel()
        );

        existingReport.setComments(
                updatedReport.getComments()
        );

        existingReport.setRecommendations(
                updatedReport.getRecommendations()
        );

        return progressReportRepository.save(existingReport);
    }

    public void deleteProgressReport(long id)
    {
        ProgressReport existingReport =
                viewProgressReportById(id);

        progressReportRepository.delete(existingReport);
    }
}