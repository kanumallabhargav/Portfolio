package com.bhargavk.portfolio.service;

import com.bhargavk.portfolio.dto.ActiveLoadHistoryDTO;
import com.bhargavk.portfolio.dto.ActiveLoadMetricsDTO;
import com.bhargavk.portfolio.dto.AddStatRequestDTO;
import com.bhargavk.portfolio.dto.StatsDTO;
import com.bhargavk.portfolio.entity.Stats;
import com.bhargavk.portfolio.repository.StatsRepository;
import com.bhargavk.portfolio.util.Constants;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@Slf4j
@RequiredArgsConstructor
public class StatsService {

    private final StatsRepository statsRepository;

    public List<StatsDTO> getAllStats() {
        return statsRepository.findAll()
                .stream()
                .map(StatsDTO::fromEntity)
                .toList();
    }

    @Transactional
    public void saveStat(AddStatRequestDTO addStatRequestDTO) {
        int gain = addStatRequestDTO.gain();
        int spent = addStatRequestDTO.spent();
        int netGain = gain - spent;
        int active = addStatRequestDTO.active();

        Stats stat = new Stats();
        stat.setGain(gain);
        stat.setSpent(spent);
        stat.setProtein(addStatRequestDTO.protein());
        stat.setStatDate(addStatRequestDTO.statDate());
        stat.setComments(addStatRequestDTO.comments());
        stat.setNetGain(netGain);
        stat.setTotalDeficit(Constants.BMR - netGain);
        stat.setActive(active);
        stat.setStar(resolveStar(active));
        statsRepository.save(stat);
    }

    private Integer resolveStar(Integer active) {
        return switch (active) {
            case 0 -> 1;
            case Integer n when n < 300 -> 2;
            case Integer n when n < 400 -> 3;
            case Integer n when n < 500 -> 4;
            default -> 5;
        };
    }

    public List<Integer> getAllGains() {
        return statsRepository.getAllGains();
    }

    public List<Integer> getAllSpends() {
        return statsRepository.getAllSpent();
    }

    public String calculateNewTFL() {
        long d = statsRepository.getAllDeficits()
                .stream()
                .mapToInt(Integer::intValue)
                .sum() - (
                statsRepository.getTotalRows()
                        * 500);

        return String.format("%.2f", (float) (d * 10) / 77000);
    }

    public List<ActiveLoadHistoryDTO> getActiveLoadHistory() {
        return statsRepository.getActiveLoadHistory();
    }

    public ActiveLoadMetricsDTO getActiveLoadMetrics() {
        return statsRepository.getActiveLoadMetrics();
    }
}
