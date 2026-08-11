package com.enfos.reporting.catalog;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/reports")
public class ReportCatalogController {

    private final ReportCatalogService catalogService;

    public ReportCatalogController(ReportCatalogService catalogService) {
        this.catalogService = catalogService;
    }

    @GetMapping
    public List<ReportMetadataDto> listReports() {
        return catalogService.listReports();
    }
}
