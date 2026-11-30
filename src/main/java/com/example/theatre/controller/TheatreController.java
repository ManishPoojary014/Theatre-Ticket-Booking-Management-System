package com.example.theatre.controller;

import com.example.theatre.entity.TheatreBooking;
import com.example.theatre.service.TheatreService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;
import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/v1/theatre-bookings")
@CrossOrigin(origins = "*")
public class TheatreController {

    @Autowired
    private TheatreService service;

    @PostMapping
    public ResponseEntity<TheatreBooking> addBooking(@Valid @RequestBody TheatreBooking booking) {
        return new ResponseEntity<>(service.createBooking(booking), HttpStatus.CREATED);
    }

    @GetMapping
    public ResponseEntity<List<TheatreBooking>> displayAll() {
        return ResponseEntity.ok(service.getAllBookings());
    }

    @GetMapping("/{id}")
    public ResponseEntity<TheatreBooking> getById(@PathVariable Integer id) {
        return ResponseEntity.ok(service.getBookingById(id));
    }

    @PutMapping("/{id}")
    public ResponseEntity<TheatreBooking> updateBooking(@PathVariable Integer id, @Valid @RequestBody TheatreBooking booking) {
        return ResponseEntity.ok(service.updateBooking(id, booking));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> cancelBooking(@PathVariable Integer id) {
        service.cancelBooking(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/reports/date")
    public ResponseEntity<List<TheatreBooking>> reportByDate(@RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate showDate) {
        return ResponseEntity.ok(service.getByShowDate(showDate));
    }

    @GetMapping("/reports/movie")
    public ResponseEntity<List<TheatreBooking>> reportByMovie(@RequestParam String movieName) {
        return ResponseEntity.ok(service.getByMovieName(movieName));
    }

    @GetMapping("/reports/customer")
    public ResponseEntity<List<TheatreBooking>> reportByCustomer(@RequestParam String customerName) {
        return ResponseEntity.ok(service.getByCustomerName(customerName));
    }

    @GetMapping("/booked-seats")
    public ResponseEntity<List<Integer>> getBookedSeats(
            @RequestParam String movieName,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate showDate,
            @RequestParam String showTime) {
        
        List<TheatreBooking> bookings = service.getBookingsByMovieDateAndTime(movieName, showDate, showTime);
        List<Integer> bookedSeats = new ArrayList<>();
        
        for (TheatreBooking b : bookings) {
            if (b.getSeatNumbers() != null && !b.getSeatNumbers().isEmpty()) {
                String[] seats = b.getSeatNumbers().split(",");
                for (String seat : seats) {
                    bookedSeats.add(Integer.parseInt(seat.trim()));
                }
            }
        }
        return ResponseEntity.ok(bookedSeats);
    }
}