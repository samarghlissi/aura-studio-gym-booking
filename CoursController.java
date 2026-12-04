package com.ghlissisamar.gym_booking.controller;

import com.ghlissisamar.gym_booking.entity.Cours;
import com.ghlissisamar.gym_booking.service.CoursService;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/cours")
public class CoursController {

    private final CoursService coursService;

    public CoursController(CoursService coursService) {
        this.coursService = coursService;
    }

    @GetMapping
    public List<Cours> getAll() {
        return coursService.getAllCours();
    }

    @GetMapping("/{id}")
    public Cours getOne(@PathVariable Long id) {
        return coursService.getCoursById(id)
                .orElseThrow(() -> new RuntimeException("Cours introuvable"));
    }

    @PostMapping
    public Cours create(@RequestBody Cours cours) {
        return coursService.saveCours(cours);
    }

    @PutMapping("/{id}")
    public Cours update(@PathVariable Long id, @RequestBody Cours cours) {
        return coursService.updateCours(id, cours);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        coursService.deleteCours(id);
    }
}

