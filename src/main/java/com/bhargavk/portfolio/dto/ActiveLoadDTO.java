package com.bhargavk.portfolio.dto;

import java.time.LocalDate;

public record ActiveLoadDTO(
        LocalDate date,
        Integer active
) {
}
