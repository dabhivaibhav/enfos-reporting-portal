package com.enfos.reporting.common.report;

import java.time.Instant;
import java.util.List;

/**
 * Contract every report feature implements. The catalog endpoint discovers all
 * implementations via Spring injection, so adding a report never requires editing
 * the catalog or any other report package.
 */
public interface ReportProvider<T> {

    String id();

    String name();

    String description();

    Instant lastUpdated();

    List<T> rows();
}
