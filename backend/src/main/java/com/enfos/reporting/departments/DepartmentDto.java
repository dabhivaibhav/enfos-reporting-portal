package com.enfos.reporting.departments;

public record DepartmentDto(
        String departmentId,
        String departmentName,
        String manager,
        int employeeCount,
        String location) {
}
