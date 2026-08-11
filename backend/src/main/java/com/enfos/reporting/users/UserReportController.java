package com.enfos.reporting.users;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/reports/users")
public class UserReportController {

    private final UserReportProvider userReportProvider;

    public UserReportController(UserReportProvider userReportProvider) {
        this.userReportProvider = userReportProvider;
    }

    @GetMapping
    public List<UserDto> getUsersReport() {
        return userReportProvider.rows();
    }
}
