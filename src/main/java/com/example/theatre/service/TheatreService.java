package com.example.theatre.service;

import com.example.theatre.entity.TheatreBooking;
import java.time.LocalDate;
import java.util.List;

public interface TheatreService {
    TheatreBooking createBooking(TheatreBooking booking);
    List<TheatreBooking> getAllBookings();
    TheatreBooking getBookingById(Integer id);
    TheatreBooking updateBooking(Integer id, TheatreBooking booking);
    void cancelBooking(Integer id);
    List<TheatreBooking> getByShowDate(LocalDate date);
    List<TheatreBooking> getByMovieName(String movieName);
    List<TheatreBooking> getByCustomerName(String customerName);
    
    List<TheatreBooking> getBookingsByMovieDateAndTime(String movieName, LocalDate showDate, String showTime);
}