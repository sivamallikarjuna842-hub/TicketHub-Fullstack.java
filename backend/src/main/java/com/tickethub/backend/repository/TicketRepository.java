package com.tickethub.backend.repository;

import com.tickethub.backend.model.Ticket;
import com.tickethub.backend.model.TicketCategory;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;

@Repository
public interface TicketRepository extends JpaRepository<Ticket, String> {

    List<Ticket> findByCategory(TicketCategory category);

    List<Ticket> findByActiveTrue();

    @Query("SELECT t FROM Ticket t WHERE " +
           "(:q IS NULL OR LOWER(t.title) LIKE LOWER(CONCAT('%', :q, '%')) " +
           "  OR LOWER(t.provider) LIKE LOWER(CONCAT('%', :q, '%')) " +
           "  OR LOWER(t.source) LIKE LOWER(CONCAT('%', :q, '%')) " +
           "  OR LOWER(t.destination) LIKE LOWER(CONCAT('%', :q, '%'))) " +
           "AND (:source IS NULL OR LOWER(t.source) = LOWER(:source)) " +
           "AND (:destination IS NULL OR LOWER(t.destination) = LOWER(:destination)) " +
           "AND (:category IS NULL OR t.category = :category) " +
           "AND (:date IS NULL OR t.travelDate = :date) " +
           "AND (:minPrice IS NULL OR t.price >= :minPrice) " +
           "AND (:maxPrice IS NULL OR t.price <= :maxPrice) " +
           "AND (:minRating IS NULL OR t.rating >= :minRating)")
    List<Ticket> searchTickets(@Param("q") String q,
                                @Param("source") String source,
                                @Param("destination") String destination,
                                @Param("category") TicketCategory category,
                                @Param("date") LocalDate date,
                                @Param("minPrice") Double minPrice,
                                @Param("maxPrice") Double maxPrice,
                                @Param("minRating") Double minRating);
}
