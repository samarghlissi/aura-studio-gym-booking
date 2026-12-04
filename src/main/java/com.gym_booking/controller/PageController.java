package com.ghlissisamar.gym_booking.controller;

import com.ghlissisamar.gym_booking.service.CoursService;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class PageController {

    private final CoursService coursService;

    public PageController(CoursService coursService) {
        this.coursService = coursService;
    }

    @GetMapping({"/", "/cours"})
    public String listeCours(Model model) {
        model.addAttribute("coursList", coursService.getAllCours());
        return "cours";
    }
}
