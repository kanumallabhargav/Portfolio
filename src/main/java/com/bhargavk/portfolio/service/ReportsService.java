package com.bhargavk.portfolio.service;

import com.bhargavk.portfolio.dto.CurrentMonthOverviewDTO;
import com.bhargavk.portfolio.dto.CurrentWeekGainsDTO;
import com.bhargavk.portfolio.dto.CurrentWeekSpendsDTO;
import com.bhargavk.portfolio.entity.MonthlyStats;
import com.bhargavk.portfolio.entity.WeeklyStats;
import com.bhargavk.portfolio.repository.MonthlyStatsRepository;
import com.bhargavk.portfolio.repository.StatsRepository;
import com.bhargavk.portfolio.repository.WeeklyStatsRepository;
import com.bhargavk.portfolio.util.Constants;
import com.bhargavk.portfolio.util.DateUtils;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.format.TextStyle;
import java.util.HashMap;
import java.util.List;
import java.util.Locale;
import java.util.Map;

@Service
@Slf4j
@RequiredArgsConstructor
public class ReportsService {

    private final WeeklyStatsRepository weeklyStatsRepository;
    private final StatsRepository statsRepository;
    private final MonthlyStatsRepository monthlyStatsRepository;

    @Transactional
    public void updateWeeklyReport() {

        List<Integer> maxCounterValue = weeklyStatsRepository.getLastUpdatedWeek();

        if (maxCounterValue.getFirst() != null &&
                DateUtils.getCurrentWeek() > maxCounterValue.getFirst() + 1) {

            if (!statsRepository.getLastUpdatedDate().equals(DateUtils.yesterday())) {
                logMessages();
                return;
            }

            log.info("Updating weekly stats now...");

            WeeklyStats weeklyStats = new WeeklyStats();
            Map<String, String> requiredWeekDates = DateUtils.getWeekInfo(DateUtils.getCurrentWeek() - 1);

            //Set all values
            weeklyStats.setWeek(DateUtils.getCurrentWeek() - 1);
            weeklyStats.setStartDate(LocalDate.parse(requiredWeekDates.get(Constants.MONDAY)));
            weeklyStats.setEndDate(LocalDate.parse(requiredWeekDates.get(Constants.SUNDAY)));
            weeklyStats.setTotalGain(statsRepository.getWeeklyGain(weeklyStats.getStartDate()));
            weeklyStats.setTotalSpent(statsRepository.getWeeklySpent(weeklyStats.getStartDate()));
            weeklyStats.setTotalDeficit(Constants.WEEKLY_LIMIT - (statsRepository.getWeeklyNetGains(weeklyStats.getStartDate())));
            weeklyStats.setActive(statsRepository.getWeeklyActive(weeklyStats.getStartDate()));
            weeklyStats.setWeeklyLoss((double) statsRepository.getWeeklyDeficit(weeklyStats.getStartDate()) / Constants.KILO_CALS);

            weeklyStatsRepository.save(weeklyStats);
            log.info("Stats updated for week: {}", DateUtils.getCurrentWeek() - 1);
            return;
        }
        log.info("Skipping weekly stat update...");
        log.info("Stats will be updated at the beginning of a new week.");
    }

    public List<WeeklyStats> allWeeks() {
        return weeklyStatsRepository.findAll();
    }

    public Map<String, Integer> getCurrentWeekProgress() {
        Map<String, String> requiredWeekDates = DateUtils.getWeekInfo(DateUtils.getCurrentWeek());
        LocalDate startDate = LocalDate.parse(requiredWeekDates.get(Constants.MONDAY));

        if(DateUtils.getCurrentWeek() == 53)
            startDate = LocalDate.parse("2026-12-28");

        int currentDividend = statsRepository.getCurrentWeekDividend(startDate);
        int currentLimit = (Constants.WEEKLY_LIMIT / 7) * currentDividend;
        int currentGain = statsRepository.getWeeklyGain(startDate) == null ? 0 : statsRepository.getWeeklyGain(startDate);
        int remainingGain = Constants.WEEKLY_LIMIT - currentGain;

        Map<String, Integer> currentWeekProgressMap = new HashMap<>();
        currentWeekProgressMap.put(Constants.CURRENT_GAIN, currentDividend == 0 ? 0 : currentGain);
        currentWeekProgressMap.put(Constants.GAIN_LIMIT, currentDividend == 0 ? 1714 : currentLimit);
        currentWeekProgressMap.put(Constants.CURRENT_SPENT, currentDividend == 0 ? 0 : statsRepository.getWeeklySpent(startDate));
        currentWeekProgressMap.put(Constants.REMAINING_GAIN, remainingGain);
        currentWeekProgressMap.put(Constants.DAILY_LIMIT, currentDividend == 0 ? 1714 : remainingGain / calculateDenominator(currentDividend));

        return currentWeekProgressMap;
    }

    private int calculateDenominator(int currentDividend) {
        return currentDividend == 7 ? 1 : 7 - currentDividend;
    }

    public List<CurrentWeekGainsDTO> getCurrentWeekGains() {
        Map<String, String> requiredWeekDates = DateUtils.getWeekInfo(DateUtils.getCurrentWeek());
        LocalDate startDate = LocalDate.parse(requiredWeekDates.get(Constants.MONDAY));

        return statsRepository.getCurrentWeekGains(startDate)
                .stream()
                .map(s -> new CurrentWeekGainsDTO(
                        s.statDate().getDayOfWeek()
                                .getDisplayName(TextStyle.SHORT, Locale.ENGLISH),
                        s.gain()
                ))
                .toList();

    }

    public List<CurrentWeekSpendsDTO> getCurrentWeekSpends() {
        Map<String, String> requiredWeekDates = DateUtils.getWeekInfo(DateUtils.getCurrentWeek());
        LocalDate startDate = LocalDate.parse(requiredWeekDates.get(Constants.MONDAY));

        return statsRepository.getCurrentWeekSpends(startDate)
                .stream()
                .map(s -> new CurrentWeekSpendsDTO(
                        s.statDate().getDayOfWeek()
                                .getDisplayName(TextStyle.SHORT, Locale.ENGLISH),
                        s.spent()
                ))
                .toList();
    }

    public List<MonthlyStats> getMonthlyStats() {
        return monthlyStatsRepository.findAll();
    }

    public CurrentMonthOverviewDTO getCurrentMonthProgress() {
        Integer currentGain = statsRepository.getWeeklyGain(DateUtils.getFirstDayOfCurrentMonth());
        Integer currentSpent = statsRepository.getWeeklySpent(DateUtils.getFirstDayOfCurrentMonth());
        return new CurrentMonthOverviewDTO(
                currentGain == null ? 0 : currentGain,
                currentSpent == null ? 0 : currentSpent,
                (Constants.DAILY_LIMIT_VALUE * DateUtils.getTotalDays(DateUtils.getCurrentDate())) - (currentGain == null ? 0 : currentGain)
        );
    }

    @Transactional
    public void updateMonthlyReport() {

        if (DateUtils.getCurrentDate().getDayOfMonth() != 1
                        || monthlyStatsRepository.isPreviousMonthUpdated(DateUtils.resolveMonthFormat()) > 0) {
            log.info("Monthly stats will be updated at the start of a new month");
            return;
        }
        if (!statsRepository.getLastUpdatedDate().equals(DateUtils.yesterday())) {
            logMessages();
            return;
        }
        LocalDate startDate = DateUtils.getFirstDayOfPreviousMonth();
        int deficit = statsRepository.getWeeklyDeficit(startDate);

        MonthlyStats monthlyStats = new MonthlyStats();
        monthlyStats.setMonth(DateUtils.resolveMonthFormat());
        monthlyStats.setTotalGain(statsRepository.getWeeklyGain(startDate));
        monthlyStats.setTotalSpent(statsRepository.getWeeklySpent(startDate));
        monthlyStats.setDeficit(deficit);
        monthlyStats.setActive(statsRepository.getWeeklyActive(startDate));
        monthlyStats.setLoss((double) deficit / Constants.KILO_CALS);

        monthlyStatsRepository.save(monthlyStats);
        log.info("Monthly stats saved for Month: {}", DateUtils.resolveMonthFormat());
    }

    private void logMessages() {
        log.warn("Yesterday's stats are not updated.");
        log.warn("Update yesterday's stats and restart the application.");
    }
}
