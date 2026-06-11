package com.tickethub.backend.repository;

import com.tickethub.backend.model.Booking;
import com.tickethub.backend.model.BookingStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface BookingRepository extends JpaRepository<Booking, String> {
    List<Booking> findByUserIdOrderByBookingDateDesc(String userId);
    List<Booking> findByTicketId(String ticketId);
    List<Booking> findByStatus(BookingStatus status);
    long countByStatus(BookingStatus status);
    long countByUserIdAndStatus(String userId, BookingStatus status);
}
