package com.bhargavk.portfolio.dto;

import java.time.LocalDate;

public record AddStatRequestDTO(
        Integer gain,
        Integer spent,
        Integer protein,
        LocalDate statDate,
        String comments,
        Integer active
) {
}
