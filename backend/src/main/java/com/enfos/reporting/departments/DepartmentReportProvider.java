package com.enfos.reporting.departments;

import com.enfos.reporting.common.report.ReportProvider;
import org.springframework.stereotype.Component;

import java.time.Instant;
import java.util.List;

@Component
public class DepartmentReportProvider implements ReportProvider<DepartmentDto> {

    private static final Instant LAST_UPDATED = Instant.parse("2026-08-08T16:45:00Z");

    private final List<DepartmentDto> departments = List.of(
            new DepartmentDto("DEP-01", "Environmental Services", "Amara Osei", 34, "Houston, TX"),
            new DepartmentDto("DEP-02", "Engineering", "Kenji Nakamura", 58, "Austin, TX"),
            new DepartmentDto("DEP-03", "Finance", "Hannah Brooks", 19, "Chicago, IL"),
            new DepartmentDto("DEP-04", "Field Operations", "Daniel Whitfield", 72, "Bakersfield, CA"),
            new DepartmentDto("DEP-05", "Legal & Compliance", "Nina Petrova", 12, "New York, NY"),
            new DepartmentDto("DEP-06", "Data & Analytics", "Priya Raghavan", 23, "Remote"),
            new DepartmentDto("DEP-07", "Client Success", "Rosa Martinez", 27, "Denver, CO"));

    @Override
    public String id() {
        return "departments";
    }

    @Override
    public String name() {
        return "Departments";
    }

    @Override
    public String description() {
        return "Organisational structure, department managers and headcount by location.";
    }

    @Override
    public Instant lastUpdated() {
        return LAST_UPDATED;
    }

    @Override
    public List<DepartmentDto> rows() {
        return departments;
    }
}
