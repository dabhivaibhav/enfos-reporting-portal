package com.enfos.reporting.projects;

import java.time.LocalDate;

public record ProjectDto(
        String projectId,
        String projectName,
        String department,
        String owner,
        String status,
        LocalDate startDate,
        LocalDate endDate) {
}
