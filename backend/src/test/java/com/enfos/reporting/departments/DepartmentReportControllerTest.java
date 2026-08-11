package com.enfos.reporting.departments;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.web.servlet.MockMvc;

import static org.hamcrest.Matchers.empty;
import static org.hamcrest.Matchers.not;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
class DepartmentReportControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Test
    void returnsDepartmentRowsWithAllRequiredColumns() throws Exception {
        mockMvc.perform(get("/api/reports/departments"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$").value(not(empty())))
                .andExpect(jsonPath("$[0].departmentId").exists())
                .andExpect(jsonPath("$[0].departmentName").exists())
                .andExpect(jsonPath("$[0].manager").exists())
                .andExpect(jsonPath("$[0].employeeCount").exists())
                .andExpect(jsonPath("$[0].location").exists());
    }
}
