package com.ghlissisamar.gym_booking.service;

import com.ghlissisamar.gym_booking.entity.User;
import com.ghlissisamar.gym_booking.repository.UserRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class UserService {

    private final UserRepository userRepository;

    public UserService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    // Ajouter un utilisateur
    public User saveUser(User user) {
        return userRepository.save(user);
    }

    // Afficher tous les utilisateurs
    public List<User> getAllUsers() {
        return userRepository.findAll();
    }

    // Chercher un utilisateur par ID
    public Optional<User> getUserById(Long id) {
        return userRepository.findById(id);
    }

    // Supprimer un utilisateur
    public void deleteUser(Long id) {
        userRepository.deleteById(id);
    }
}
