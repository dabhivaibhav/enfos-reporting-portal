package com.enfos.reporting.catalog;

import java.time.Instant;

public record ReportMetadataDto(
        String id,
        String name,
        String description,
        Instant lastUpdated,
        int rowCount) {
}
