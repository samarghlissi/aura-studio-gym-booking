package com.ghlissisamar.gym_booking.repository;

import com.ghlissisamar.gym_booking.entity.Reservation;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ReservationRepository extends JpaRepository<Reservation, Long> {
    long countByCoursId(Long coursId);
    boolean existsByUserIdAndCoursId(Long userId, Long coursId);
    List<Reservation> findByUserId(Long userId);
}
