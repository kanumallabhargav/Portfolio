package com.bhargavk.portfolio.dto;

import java.time.LocalDate;

public record ActiveLoadHistoryDTO(
        LocalDate date,
        Integer active,
        Integer star
) {
}
