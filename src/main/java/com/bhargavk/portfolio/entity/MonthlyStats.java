package com.bhargavk.portfolio.entity;

import jakarta.persistence.*;
import lombok.*;

@Getter
@Setter
@ToString
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name = "monthly_stats")
public class MonthlyStats {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id")
    private Long id;

    @Column(name = "month", nullable = false)
    private String month;

    @Column(name = "total_gain", nullable = false)
    private Integer totalGain;

    @Column(name = "total_spent", nullable = false)
    private Integer totalSpent;

    @Column(name = "deficit", nullable = false)
    private Integer deficit;

    @Column(name = "active")
    private Integer active;

    @Column(name = "monthly_loss", nullable = false)
    private double loss;
}
