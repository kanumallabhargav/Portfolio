package com.bhargavk.portfolio.dto;

public record CurrentMonthOverviewDTO(
        Integer currentGain,
        Integer currentSpent,
        Integer remainingGain
) {
}
