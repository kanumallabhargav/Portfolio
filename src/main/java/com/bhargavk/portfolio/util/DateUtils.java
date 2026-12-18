package com.bhargavk.portfolio.util;

import java.time.DayOfWeek;
import java.time.LocalDate;
import java.time.YearMonth;
import java.time.format.DateTimeFormatter;
import java.time.temporal.IsoFields;
import java.util.HashMap;
import java.util.Locale;
import java.util.Map;

public class DateUtils {

    public static LocalDate getCurrentDate() {
        return LocalDate.now();
    }

    public static LocalDate yesterday() {
        return getCurrentDate().minusDays(1);
    }

    public static LocalDate thirtyDaysAgo() {
        return getCurrentDate().minusDays(30);
    }

    public static int getCurrentWeek() {
        return getCurrentDate().get(IsoFields.WEEK_OF_WEEK_BASED_YEAR);
    }

    public static LocalDate getFirstDayOfPreviousMonth() {
        return LocalDate.now()
                .minusMonths(1)
                .withDayOfMonth(1);
    }

    public static Map<String, String> getWeekInfo(int weekOfYear) {

        int currentYear = LocalDate.now().getYear();

        LocalDate firstDay = LocalDate.of(currentYear, 1, 4)
                .with(IsoFields.WEEK_OF_WEEK_BASED_YEAR, weekOfYear)
                .with(DayOfWeek.MONDAY);

        LocalDate lastDay = firstDay.plusDays(6);

        DateTimeFormatter formatter =
                DateTimeFormatter.ofPattern(Constants.DATE_FORMAT);

        Map<String, String> weekMap = new HashMap<>();
        weekMap.put(Constants.MONDAY, firstDay.format(formatter));
        weekMap.put(Constants.SUNDAY, lastDay.format(formatter));

        return weekMap;
    }

    public static int getTotalDays(LocalDate date) {
        return YearMonth.from(date).lengthOfMonth();
    }

    public static LocalDate getFirstDayOfCurrentMonth() {
        return LocalDate.now()
                .withDayOfMonth(1);
    }

    public static String resolveMonthFormat() {
        return LocalDate.now()
                .minusMonths(1)
                .format(DateTimeFormatter.ofPattern("MMM yyyy", Locale.ENGLISH));
    }
}
