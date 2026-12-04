package com.ghlissisamar.gym_booking.service;


import com.ghlissisamar.gym_booking.entity.Cours;
import com.ghlissisamar.gym_booking.entity.Reservation;
import com.ghlissisamar.gym_booking.entity.User;
import com.ghlissisamar.gym_booking.repository.CoursRepository;
import com.ghlissisamar.gym_booking.repository.ReservationRepository;
import com.ghlissisamar.gym_booking.repository.UserRepository;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class ReservationService {

    private final ReservationRepository reservationRepository;
    private final CoursRepository coursRepository;
    private final UserRepository userRepository;

    @Transactional
    public Reservation reserver(Long userId, Long coursId) {
        Cours cours = coursRepository.findById(coursId)
                .orElseThrow(() -> new RuntimeException("Cours introuvable"));
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("Utilisateur introuvable"));

        if (reservationRepository.existsByUserIdAndCoursId(userId, coursId)) {
            throw new RuntimeException("Vous avez déjà réservé ce cours");
        }
        if (reservationRepository.countByCoursId(coursId) >= cours.getCapaciteMax()) {
            throw new RuntimeException("Ce cours est complet");
        }

        Reservation r = new Reservation();
        r.setUser(user);
        r.setCours(cours);
        return reservationRepository.save(r);
    }

    public List<Reservation> mesReservations(Long userId) {
        return reservationRepository.findByUserId(userId);
    }

    public void annuler(Long reservationId) {
        reservationRepository.deleteById(reservationId);
    }
}

