package com.enfos.reporting.users;

import com.enfos.reporting.common.report.ReportProvider;
import org.springframework.stereotype.Component;

import java.time.Instant;
import java.time.LocalDate;
import java.util.List;

@Component
public class UserReportProvider implements ReportProvider<UserDto> {

    private static final Instant LAST_UPDATED = Instant.parse("2026-08-10T09:30:00Z");

    private final List<UserDto> users = List.of(
            new UserDto("USR-1001", "Amara Osei", "amara.osei@enfos.com", "Administrator", "Active", LocalDate.of(2023, 1, 17)),
            new UserDto("USR-1002", "Daniel Whitfield", "daniel.whitfield@enfos.com", "Project Manager", "Active", LocalDate.of(2023, 2, 3)),
            new UserDto("USR-1003", "Priya Raghavan", "priya.raghavan@enfos.com", "Analyst", "Active", LocalDate.of(2023, 4, 22)),
            new UserDto("USR-1004", "Marcus Lindqvist", "marcus.lindqvist@enfos.com", "Engineer", "Inactive", LocalDate.of(2023, 6, 9)),
            new UserDto("USR-1005", "Sofia Delgado", "sofia.delgado@enfos.com", "Analyst", "Active", LocalDate.of(2023, 8, 14)),
            new UserDto("USR-1006", "Kenji Nakamura", "kenji.nakamura@enfos.com", "Engineer", "Active", LocalDate.of(2023, 9, 28)),
            new UserDto("USR-1007", "Hannah Brooks", "hannah.brooks@enfos.com", "Controller", "Active", LocalDate.of(2024, 1, 11)),
            new UserDto("USR-1008", "Tobias Meyer", "tobias.meyer@enfos.com", "Project Manager", "Suspended", LocalDate.of(2024, 3, 5)),
            new UserDto("USR-1009", "Leila Haddad", "leila.haddad@enfos.com", "Analyst", "Active", LocalDate.of(2024, 5, 19)),
            new UserDto("USR-1010", "Grace Okonkwo", "grace.okonkwo@enfos.com", "Administrator", "Active", LocalDate.of(2024, 7, 30)),
            new UserDto("USR-1011", "Victor Almeida", "victor.almeida@enfos.com", "Engineer", "Inactive", LocalDate.of(2024, 10, 2)),
            new UserDto("USR-1012", "Nina Petrova", "nina.petrova@enfos.com", "Controller", "Active", LocalDate.of(2025, 1, 23)),
            new UserDto("USR-1013", "Elliot Chen", "elliot.chen@enfos.com", "Analyst", "Active", LocalDate.of(2025, 4, 8)),
            new UserDto("USR-1014", "Rosa Martinez", "rosa.martinez@enfos.com", "Project Manager", "Active", LocalDate.of(2025, 6, 16)));

    @Override
    public String id() {
        return "users";
    }

    @Override
    public String name() {
        return "Users";
    }

    @Override
    public String description() {
        return "People with access to the system, their roles and account status.";
    }

    @Override
    public Instant lastUpdated() {
        return LAST_UPDATED;
    }

    @Override
    public List<UserDto> rows() {
        return users;
    }
}
