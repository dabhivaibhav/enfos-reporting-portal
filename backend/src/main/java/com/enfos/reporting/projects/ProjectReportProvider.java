package com.enfos.reporting.projects;

import com.enfos.reporting.common.report.ReportProvider;
import org.springframework.stereotype.Component;

import java.time.Instant;
import java.time.LocalDate;
import java.util.Arrays;
import java.util.Collections;
import java.util.List;

@Component
public class ProjectReportProvider implements ReportProvider<ProjectDto> {

    private static final Instant LAST_UPDATED = Instant.parse("2026-08-11T07:15:00Z");

    // In-progress projects intentionally carry a null end date so the table exercises empty-cell rendering.
    private final List<ProjectDto> projects = Collections.unmodifiableList(Arrays.asList(
            new ProjectDto("PRJ-2001", "Groundwater Monitoring Phase II", "Environmental Services", "Amara Osei", "In Progress", LocalDate.of(2025, 3, 1), null),
            new ProjectDto("PRJ-2002", "Cost Recovery Automation", "Finance", "Hannah Brooks", "Completed", LocalDate.of(2024, 5, 6), LocalDate.of(2025, 2, 28)),
            new ProjectDto("PRJ-2003", "Field Data Capture Rollout", "Field Operations", "Daniel Whitfield", "In Progress", LocalDate.of(2025, 6, 15), null),
            new ProjectDto("PRJ-2004", "Legacy Platform Migration", "Engineering", "Kenji Nakamura", "In Progress", LocalDate.of(2025, 1, 20), null),
            new ProjectDto("PRJ-2005", "Remediation Site Closure - Kern", "Environmental Services", "Sofia Delgado", "Completed", LocalDate.of(2023, 9, 11), LocalDate.of(2024, 12, 19)),
            new ProjectDto("PRJ-2006", "Vendor Compliance Audit", "Legal & Compliance", "Nina Petrova", "On Hold", LocalDate.of(2025, 2, 3), null),
            new ProjectDto("PRJ-2007", "Executive Reporting Dashboard", "Data & Analytics", "Priya Raghavan", "In Progress", LocalDate.of(2025, 7, 1), null),
            new ProjectDto("PRJ-2008", "Client Onboarding Redesign", "Client Success", "Rosa Martinez", "Completed", LocalDate.of(2024, 8, 5), LocalDate.of(2025, 5, 30)),
            new ProjectDto("PRJ-2009", "Air Quality Sensor Pilot", "Environmental Services", "Leila Haddad", "Cancelled", LocalDate.of(2024, 4, 14), LocalDate.of(2024, 10, 1)),
            new ProjectDto("PRJ-2010", "Invoice Reconciliation Engine", "Finance", "Victor Almeida", "In Progress", LocalDate.of(2025, 5, 12), null),
            new ProjectDto("PRJ-2011", "Mobile Inspection App", "Engineering", "Elliot Chen", "On Hold", LocalDate.of(2025, 3, 24), null),
            new ProjectDto("PRJ-2012", "Regulatory Filing Archive", "Legal & Compliance", "Tobias Meyer", "Completed", LocalDate.of(2023, 11, 6), LocalDate.of(2024, 9, 13))));

    @Override
    public String id() {
        return "projects";
    }

    @Override
    public String name() {
        return "Projects";
    }

    @Override
    public String description() {
        return "Active and past project work, owners and delivery timelines.";
    }

    @Override
    public Instant lastUpdated() {
        return LAST_UPDATED;
    }

    @Override
    public List<ProjectDto> rows() {
        return projects;
    }
}
