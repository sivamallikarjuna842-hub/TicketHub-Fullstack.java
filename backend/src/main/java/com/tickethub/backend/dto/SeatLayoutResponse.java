package com.tickethub.backend.dto;

import com.tickethub.backend.model.SeatCategory;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class SeatLayoutResponse {

    private int totalSeats;
    private int rows;
    private int cols;
    private List<Seat> seats;
    private List<String> occupiedSeats;

    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class Seat {
        private int seatId;
        private int row;
        private int col;
        private String label;
        private boolean available;
        private SeatCategory category;
        private double price;
    }
}