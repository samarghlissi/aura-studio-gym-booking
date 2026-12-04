package com.ghlissisamar.gym_booking.service;



import com.ghlissisamar.gym_booking.entity.Cours;
import com.ghlissisamar.gym_booking.repository.CoursRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class CoursService {

    private final CoursRepository coursRepository;

    public CoursService(CoursRepository coursRepository) {
        this.coursRepository = coursRepository;
    }

    public Cours saveCours(Cours cours) {
        return coursRepository.save(cours);
    }

    public List<Cours> getAllCours() {
        return coursRepository.findAll();
    }

    public Optional<Cours> getCoursById(Long id) {
        return coursRepository.findById(id);
    }

    public void deleteCours(Long id) {
        coursRepository.deleteById(id);
    }
    public Cours updateCours(Long id, Cours data) {
        Cours cours = coursRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Cours introuvable"));
        cours.setNom(data.getNom());
        cours.setCoach(data.getCoach());
        cours.setDateHeure(data.getDateHeure());
        cours.setCapaciteMax(data.getCapaciteMax());
        return coursRepository.save(cours);
    }
}


