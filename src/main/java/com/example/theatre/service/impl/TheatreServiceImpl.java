package com.example.theatre.service.impl;

import com.example.theatre.entity.TheatreBooking;
import com.example.theatre.repository.TheatreRepository;
import com.example.theatre.service.TheatreService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

@Service
public class TheatreServiceImpl implements TheatreService {

    @Autowired
    private TheatreRepository repository;

    private static final BigDecimal UNIT_PRICE = new BigDecimal("10.00");

    @Override
    public TheatreBooking createBooking(TheatreBooking booking) {
        validateBooking(booking);
        booking.setTotalAmount(UNIT_PRICE.multiply(new BigDecimal(booking.getSeatsBooked())));
        return repository.save(booking);
    }

    private void validateBooking(TheatreBooking booking) {
        if (booking.getSeatsBooked() == null || booking.getSeatsBooked() <= 0) {
            throw new IllegalArgumentException("Seats booked must be greater than 0");
        }
        if (booking.getShowTime() == null || !booking.getShowTime().matches("^(0[1-9]|1[0-2]):[0-5][0-9]\\s?(AM|PM)$|^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$")) {
            throw new IllegalArgumentException("Invalid show time format.");
        }
    }

    @Override
    public List<TheatreBooking> getAllBookings() { return repository.findAll(); }

    @Override
    public TheatreBooking getBookingById(Integer id) {
        return repository.findById(id).orElseThrow(() -> new RuntimeException("Booking not found"));
    }

    @Override
    public TheatreBooking updateBooking(Integer id, TheatreBooking updated) {
        TheatreBooking existing = getBookingById(id);
        validateBooking(updated);
        
        existing.setCustomerName(updated.getCustomerName());
        existing.setMovieName(updated.getMovieName());
        existing.setShowDate(updated.getShowDate());
        existing.setShowTime(updated.getShowTime());
        existing.setSeatsBooked(updated.getSeatsBooked());
        existing.setSeatNumbers(updated.getSeatNumbers());
        existing.setTotalAmount(UNIT_PRICE.multiply(new BigDecimal(updated.getSeatsBooked())));
        
        return repository.save(existing);
    }

    @Override
    public void cancelBooking(Integer id) { repository.deleteById(id); }

    @Override
    public List<TheatreBooking> getByShowDate(LocalDate date) { return repository.findByShowDate(date); }

    @Override
    public List<TheatreBooking> getByMovieName(String movieName) { return repository.findByMovieNameIgnoreCase(movieName); }

    @Override
    public List<TheatreBooking> getByCustomerName(String customerName) { return repository.findByCustomerNameIgnoreCase(customerName); }

    @Override
    public List<TheatreBooking> getBookingsByMovieDateAndTime(String movieName, LocalDate showDate, String showTime) {
        return repository.findByMovieNameIgnoreCaseAndShowDateAndShowTime(movieName, showDate, showTime);
    }
}