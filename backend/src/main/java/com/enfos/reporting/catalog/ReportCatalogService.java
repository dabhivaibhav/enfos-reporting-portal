package com.enfos.reporting.catalog;

import com.enfos.reporting.common.report.ReportProvider;
import org.springframework.stereotype.Service;

import java.util.Comparator;
import java.util.List;

@Service
public class ReportCatalogService {

    private final List<ReportProvider<?>> providers;

    public ReportCatalogService(List<ReportProvider<?>> providers) {
        this.providers = providers;
    }

    public List<ReportMetadataDto> listReports() {
        return providers.stream()
                .map(provider -> new ReportMetadataDto(
                        provider.id(),
                        provider.name(),
                        provider.description(),
                        provider.lastUpdated(),
                        provider.rows().size()))
                .sorted(Comparator.comparing(ReportMetadataDto::name))
                .toList();
    }
}
