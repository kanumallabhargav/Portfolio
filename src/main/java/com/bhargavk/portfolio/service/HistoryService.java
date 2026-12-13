package com.bhargavk.portfolio.service;

import com.bhargavk.portfolio.dto.AddStatRequestDTO;
import com.bhargavk.portfolio.dto.CurrentVitalsDTO;
import com.bhargavk.portfolio.dto.HistoryDTO;
import com.bhargavk.portfolio.entity.History;
import com.bhargavk.portfolio.repository.HistoryRepository;
import com.bhargavk.portfolio.repository.StatsRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@Slf4j
@RequiredArgsConstructor
public class HistoryService {
    private final HistoryRepository historyRepository;
    private final StatsRepository statsRepository;

    public List<HistoryDTO> getAllHistory() {
        return historyRepository.findAll()
                .stream()
                .map(HistoryDTO::fromEntity)
                .toList();
    }

    @Transactional
    public void saveHistoryItem(AddStatRequestDTO addStatRequestDTO) {

        int currentDayCounter = (int) statsRepository.getTotalRows();
        int requiredIntake = (2500 * currentDayCounter);
        int totalSpent = addListItems(statsRepository.getAllSpent());
        int totalGains = addListItems(statsRepository.getAllGains());
        int totalFatLoss = requiredIntake - (totalGains-totalSpent);
        double currentLoss = (double) totalFatLoss /7700;
        double remainingLoss = 10 - currentLoss;

        History history = new History();
        history.setStatDate(addStatRequestDTO.statDate());
        history.setTotalFatLoss(totalFatLoss);
        history.setCurrentLoss(currentLoss);
        history.setRemainingLoss(remainingLoss);
        history.setEta(((double) (77000 * currentDayCounter) /totalFatLoss)-13);

        historyRepository.save(history);
    }

    private int addListItems(List<Integer> allItems) {
        return allItems
                .stream()
                .mapToInt(Integer::intValue)
                .sum();

    }

    public CurrentVitalsDTO getVitals() {
        List<History> latestRecord = historyRepository.findLatestHistoryRecord(PageRequest.of(0,1));

        return new CurrentVitalsDTO(
                latestRecord.getFirst().getTotalFatLoss(),
                latestRecord.getFirst().getCurrentLoss()
        );
    }
}
