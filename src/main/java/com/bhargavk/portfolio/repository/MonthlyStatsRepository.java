package com.bhargavk.portfolio.repository;

import com.bhargavk.portfolio.entity.MonthlyStats;
import org.springframework.data.jpa.repository.JpaRepository;

public interface MonthlyStatsRepository extends JpaRepository<MonthlyStats, Long> {
}
