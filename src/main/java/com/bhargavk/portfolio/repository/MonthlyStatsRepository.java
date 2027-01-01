package com.bhargavk.portfolio.repository;

import com.bhargavk.portfolio.entity.MonthlyStats;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface MonthlyStatsRepository extends JpaRepository<MonthlyStats, Long> {

    @Query("SELECT count(*) from MonthlyStats s WHERE s.month = :prevMonth")
    Integer isPreviousMonthUpdated(@Param("prevMonth") String prevMonth);
}
