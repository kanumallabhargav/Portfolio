package com.bhargavk.portfolio.repository;

import com.bhargavk.portfolio.dto.*;
import com.bhargavk.portfolio.entity.Stats;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.time.LocalDate;
import java.util.List;

public interface StatsRepository extends JpaRepository<Stats, Long> {

    @Query("SELECT s.gain FROM Stats s")
    List<Integer> getAllGains();

    @Query("SELECT s.spent FROM Stats s")
    List<Integer> getAllSpent();

    @Query("SELECT s.totalDeficit FROM Stats s")
    List<Integer> getAllDeficits();

    @Query("SELECT count(s) from Stats s")
    long getTotalRows();

    @Query("""
                SELECT s.statDate, s.gain, s.spent
                FROM Stats s
                WHERE s.statDate >= :statDate
                            order by s.statDate
            """)
    List<GainSpendTrendDTO> getGainSpendTrendData(@Param("statDate") LocalDate statDate);

    @Query("SELECT sum(s.gain) from Stats s WHERE s.statDate >= :weekDate")
    Integer getWeeklyGain(@Param("weekDate") LocalDate weekDate);

    @Query("SELECT sum(s.spent) from Stats s WHERE s.statDate >= :weekDate")
    Integer getWeeklySpent(@Param("weekDate") LocalDate weekDate);

    @Query("SELECT sum(s.active) FROM Stats s WHERE s.statDate >= :weekDate")
    Integer getWeeklyActive(@Param("weekDate") LocalDate weekDate);

    @Query("SELECT sum(s.netGain) from Stats s WHERE s.statDate >= :weekDate")
    Integer getWeeklyNetGains(@Param("weekDate") LocalDate weekDate);

    @Query("SELECT sum(s.totalDeficit) from Stats s WHERE s.statDate >= :weekDate")
    Integer getWeeklyDeficit(@Param("weekDate") LocalDate weekDate);

    @Query("SELECT count(*) from Stats s WHERE s.statDate >= :weekDate")
    Integer getCurrentWeekDividend(@Param("weekDate") LocalDate weekDate);

    @Query("""
                SELECT s.statDate
                FROM Stats s
                order by s.statDate desc
                limit 1
            """)
    LocalDate getLastUpdatedDate();

    @Query("SELECT s.statDate, s.spent FROM Stats s WHERE s.statDate >= :weekDate")
    List<LastThirtyDaysSpendsDTO> getAllSpent(@Param("weekDate") LocalDate weekDate);

    @Query("""
            SELECT new com.bhargavk.portfolio.dto.CurrentWeekGainsProjection(s.statDate, s.gain)
            FROM Stats s
            WHERE s.statDate >= :weekDate
            ORDER BY s.statDate
            """)
    List<CurrentWeekGainsProjection> getCurrentWeekGains(@Param("weekDate") LocalDate weekDate);

    @Query("""
            SELECT new com.bhargavk.portfolio.dto.CurrentWeekSpendsProjection(s.statDate, s.spent)
            FROM Stats s
            WHERE s.statDate >= :weekDate
            ORDER BY s.statDate
            """)
    List<CurrentWeekSpendsProjection> getCurrentWeekSpends(@Param("weekDate") LocalDate weekDate);

    @Query("SELECT s.statDate, s.active FROM Stats s WHERE s.statDate >= :date")
    List<ActiveLoadDTO> getActiveLoad(@Param("date") LocalDate date);

    @Query("SELECT s.statDate, s.active, s.star FROM Stats s")
    List<ActiveLoadHistoryDTO> getActiveLoadHistory();

    @Query("""
    SELECT NEW com.bhargavk.portfolio.dto.ActiveLoadMetricsDTO(
        MAX(s.active),
        SUM(CASE WHEN s.star = 1 THEN 1 ELSE 0 END),
        SUM(CASE WHEN s.star = 2 THEN 1 ELSE 0 END),
        SUM(CASE WHEN s.star = 3 THEN 1 ELSE 0 END),
        SUM(CASE WHEN s.star = 4 THEN 1 ELSE 0 END),
        SUM(CASE WHEN s.star = 5 THEN 1 ELSE 0 END)
    )
    FROM Stats s
""")
    ActiveLoadMetricsDTO getActiveLoadMetrics();
}
