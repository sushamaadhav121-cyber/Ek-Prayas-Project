package com.sushama.controllers;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.sushama.entities.ProgressReport;
import com.sushama.response_wrapper.CustomResponse;
import com.sushama.services.ProgressReportService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/v1/progress-report")
public class ProgressReportController
{
    @Autowired
    private ProgressReportService progressReportService;

    @PostMapping("/add/{childId}/{therapistId}")
    public ResponseEntity<?> addProgressReport(
            @Valid @RequestBody ProgressReport progressReport,
            @PathVariable long childId,
            @PathVariable long therapistId)
    {
        ProgressReport savedReport =
                progressReportService.addProgressReport(
                        progressReport,
                        childId,
                        therapistId
                );

        CustomResponse response = new CustomResponse();

        response.setMessage(
                "Progress report added successfully"
        );

        response.setData(savedReport);

        return ResponseEntity.ok(response);
    }

    @GetMapping("/view-child/{childId}")
    public ResponseEntity<?> viewReportsByChild(
            @PathVariable long childId)
    {
        List<ProgressReport> reports =
                progressReportService
                        .viewReportsByChild(childId);

        CustomResponse response = new CustomResponse();

        response.setMessage(
                "Progress reports fetched successfully"
        );

        response.setData(reports);

        return ResponseEntity.ok(response);
    }

    @GetMapping("/view/{id}")
    public ResponseEntity<?> viewProgressReportById(
            @PathVariable long id)
    {
        ProgressReport report =
                progressReportService
                        .viewProgressReportById(id);

        CustomResponse response = new CustomResponse();

        response.setMessage(
                "Progress report fetched successfully"
        );

        response.setData(report);

        return ResponseEntity.ok(response);
    }

    @PutMapping("/update/{id}")
    public ResponseEntity<?> updateProgressReport(
            @PathVariable long id,
            @Valid @RequestBody ProgressReport progressReport)
    {
        ProgressReport updatedReport =
                progressReportService
                        .updateProgressReport(
                                id,
                                progressReport
                        );

        CustomResponse response = new CustomResponse();

        response.setMessage(
                "Progress report updated successfully"
        );

        response.setData(updatedReport);

        return ResponseEntity.ok(response);
    }

    @DeleteMapping("/delete/{id}")
    public ResponseEntity<?> deleteProgressReport(
            @PathVariable long id)
    {
        progressReportService.deleteProgressReport(id);

        CustomResponse response = new CustomResponse();

        response.setMessage(
                "Progress report deleted successfully"
        );

        response.setData(null);

        return ResponseEntity.ok(response);
    }
} 