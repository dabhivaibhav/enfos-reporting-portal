package com.enfos.reporting.projects;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/reports/projects")
public class ProjectReportController {

    private final ProjectReportProvider projectReportProvider;

    public ProjectReportController(ProjectReportProvider projectReportProvider) {
        this.projectReportProvider = projectReportProvider;
    }

    @GetMapping
    public List<ProjectDto> getProjectsReport() {
        return projectReportProvider.rows();
    }
}
