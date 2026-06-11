package com.tickethub.backend.service;

import com.tickethub.backend.dto.SeatLayoutResponse;
import com.tickethub.backend.dto.TicketRequest;
import com.tickethub.backend.model.Ticket;
import com.tickethub.backend.model.TicketCategory;
import com.tickethub.backend.repository.TicketRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.cache.annotation.CacheEvict;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.Comparator;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class TicketService {

    private final TicketRepository ticketRepository;
    private final SeatService seatService;

    @Cacheable("all-tickets")
    public List<Ticket> findAll() {
        return ticketRepository.findAll();
    }

    public List<Ticket> findActive() {
        return ticketRepository.findByActiveTrue();
    }

    public Ticket findById(String id) {
        return ticketRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Ticket not found"));
    }

    public List<Ticket> findByCategory(TicketCategory cat) {
        return ticketRepository.findByCategory(cat);
    }

    public List<Ticket> search(String q, String source, String destination, TicketCategory category,
                               LocalDate date, Double minPrice, Double maxPrice, Double minRating,
                               String sort) {
        List<Ticket> list = ticketRepository.searchTickets(q, source, destination, category, date, minPrice, maxPrice, minRating);
        if (sort != null) {
            list = switch (sort.toLowerCase()) {
                case "price_asc" -> list.stream().sorted(Comparator.comparingDouble(Ticket::getPrice)).toList();
                case "price_desc" -> list.stream().sorted(Comparator.comparingDouble(Ticket::getPrice).reversed()).toList();
                case "rating" -> list.stream().sorted(Comparator.comparingDouble(Ticket::getRating).reversed()).toList();
                case "date" -> list.stream()
                        .sorted(Comparator.comparing(Ticket::getTravelDate, Comparator.nullsLast(Comparator.naturalOrder())))
                        .toList();
                default -> list;
            };
        }
        return list;
    }

    @Transactional
    @CacheEvict(value = "all-tickets", allEntries = true)
    public Ticket create(TicketRequest req) {
        Ticket t = Ticket.builder()
                .title(req.getTitle())
                .provider(req.getProvider())
                .source(req.getSource())
                .destination(req.getDestination())
                .travelDate(req.getTravelDate())
                .departureTime(req.getDepartureTime())
                .arrivalTime(req.getArrivalTime())
                .price(req.getPrice())
                .vipPrice(req.getVipPrice() != null ? req.getVipPrice() : 0)
                .premiumPrice(req.getPremiumPrice() != null ? req.getPremiumPrice() : 0)
                .totalSeats(req.getTotalSeats())
                .availableSeats(req.getTotalSeats())
                .rating(req.getRating() != null ? req.getRating() : 0)
                .description(req.getDescription())
                .imageUrl(req.getImageUrl())
                .category(req.getCategory())
                .active(req.getActive() == null || req.getActive())
                .build();
        return ticketRepository.save(t);
    }

    @Transactional
    @CacheEvict(value = "all-tickets", allEntries = true)
    public Ticket update(String id, TicketRequest req) {
        Ticket t = findById(id);
        t.setTitle(req.getTitle());
        t.setProvider(req.getProvider());
        t.setSource(req.getSource());
        t.setDestination(req.getDestination());
        t.setTravelDate(req.getTravelDate());
        t.setDepartureTime(req.getDepartureTime());
        t.setArrivalTime(req.getArrivalTime());
        t.setPrice(req.getPrice());
        if (req.getVipPrice() != null) t.setVipPrice(req.getVipPrice());
        if (req.getPremiumPrice() != null) t.setPremiumPrice(req.getPremiumPrice());
        t.setTotalSeats(req.getTotalSeats());
        // adjust available seats proportionally
        int delta = req.getTotalSeats() - t.getTotalSeats();
        t.setAvailableSeats(Math.max(0, t.getAvailableSeats() + delta));
        if (req.getRating() != null) t.setRating(req.getRating());
        t.setDescription(req.getDescription());
        t.setImageUrl(req.getImageUrl());
        t.setCategory(req.getCategory());
        if (req.getActive() != null) t.setActive(req.getActive());
        return ticketRepository.save(t);
    }

    @Transactional
    @CacheEvict(value = "all-tickets", allEntries = true)
    public void delete(String id) {
        ticketRepository.deleteById(id);
    }

    public SeatLayoutResponse seatLayout(String ticketId) {
        return seatService.getLayout(ticketId);
    }

    public Map<TicketCategory, Long> countByCategory() {
        return ticketRepository.findAll().stream()
                .collect(Collectors.groupingBy(Ticket::getCategory, Collectors.counting()));
    }
}
