package com.enfos.reporting.departments;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/reports/departments")
public class DepartmentReportController {

    private final DepartmentReportProvider departmentReportProvider;

    public DepartmentReportController(DepartmentReportProvider departmentReportProvider) {
        this.departmentReportProvider = departmentReportProvider;
    }

    @GetMapping
    public List<DepartmentDto> getDepartmentsReport() {
        return departmentReportProvider.rows();
    }
}
