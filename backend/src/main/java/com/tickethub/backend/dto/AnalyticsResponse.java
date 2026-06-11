package com.tickethub.backend.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;
import java.util.Map;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class AnalyticsResponse {

    private double totalRevenue;
    private double dailyRevenue;
    private double monthlyRevenue;
    private long totalBookings;
    private long totalUsers;
    private long totalTickets;
    private Map<String, Long> bookingsByCategory;
    private List<RouteStat> popularRoutes;
    private List<MonthlyRevenue> monthlyTrend;

    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class RouteStat {
        private String label;
        private String source;
        private String destination;
        private long bookingCount;
        private double revenue;
    }

    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class MonthlyRevenue {
        private String month;
        private double revenue;
        private long bookings;
    }
}