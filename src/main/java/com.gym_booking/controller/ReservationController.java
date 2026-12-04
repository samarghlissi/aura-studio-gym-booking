package com.ghlissisamar.gym_booking.controller;


import com.ghlissisamar.gym_booking.entity.Reservation;
import com.ghlissisamar.gym_booking.service.ReservationService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/reservations")
@RequiredArgsConstructor
public class ReservationController {

    private final ReservationService reservationService;

    @PostMapping
    public Reservation reserver(@RequestParam Long userId, @RequestParam Long coursId) {
        return reservationService.reserver(userId, coursId);
    }

    @GetMapping("/user/{userId}")
    public List<Reservation> mesReservations(@PathVariable Long userId) {
        return reservationService.mesReservations(userId);
    }

    @DeleteMapping("/{id}")
    public void annuler(@PathVariable Long id) {
        reservationService.annuler(id);
    }
}

