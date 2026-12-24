package com.bhargavk.portfolio.controller;

import com.bhargavk.portfolio.dto.ActiveLoadHistoryDTO;
import com.bhargavk.portfolio.dto.ActiveLoadMetricsDTO;
import com.bhargavk.portfolio.dto.AddStatRequestDTO;
import com.bhargavk.portfolio.dto.StatsDTO;
import com.bhargavk.portfolio.service.HistoryService;
import com.bhargavk.portfolio.service.StatsService;
import jakarta.validation.Valid;
import lombok.AllArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@AllArgsConstructor
@Slf4j
@RequestMapping("/api/stats")
public class StatsController {

    private final StatsService statsService;
    private final HistoryService historyService;

    @GetMapping("/list")
    public List<StatsDTO> allStats() {
        return statsService.getAllStats();
    }

    @PostMapping("/add")
    public ResponseEntity<String> createStat(@Valid @RequestBody AddStatRequestDTO addStatRequestDTO) {
        statsService.saveStat(addStatRequestDTO);
        historyService.saveHistoryItem(addStatRequestDTO);
        return ResponseEntity.status(HttpStatus.CREATED).body("Created record");
    }

    @GetMapping("/getNewTfl")
    public String getNewTFL() {
        return statsService.calculateNewTFL();
    }

    @GetMapping("/active-load-history")
    public ResponseEntity<List<ActiveLoadHistoryDTO>> getActiveLoadHistory() {
        return ResponseEntity.status(HttpStatus.OK).body(
                statsService.getActiveLoadHistory()
        );
    }

    @GetMapping("/active-load-metrics")
    public ResponseEntity<ActiveLoadMetricsDTO> getActiveLoadMetrics() {
        return ResponseEntity.status(HttpStatus.OK).body(
                statsService.getActiveLoadMetrics()
        );
    }
}
