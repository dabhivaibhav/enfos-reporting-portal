package com.enfos.reporting.users;

import java.time.LocalDate;

public record UserDto(
        String userId,
        String name,
        String email,
        String role,
        String status,
        LocalDate createdDate) {
}
