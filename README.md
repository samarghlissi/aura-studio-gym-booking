# AURA STUDIO — Plateforme de Réservation de Cours de Sport

Application web full-stack de gestion et de réservation de séances sportives développée avec **Spring Boot**, **Spring Data JPA**, **MySQL** et une interface web réactive en **HTML5**, **Bootstrap 5**, **CSS3** et **JavaScript (Fetch API)**.

## Fonctionnalités principales
- **Catalogue des cours :** consultation en temps réel des séances (discipline, coach, horaire, capacité) et recherche instantanée.
- **Gestion des membres :** inscription, listage et suppression des membres avec sélection du membre actif.
- **Réservation & annulation :** réservation d'une séance pour un membre actif, consultation des réservations par utilisateur et annulation avec mise à jour des données.
- **Gestion des cours :** création et suppression de séances depuis l'interface.

## Architecture technique
- **Backend :** Java, Spring Boot, Spring Web
- **Base de données :** MySQL (`gymdb`)
- **Frontend :** HTML, CSS, JavaScript 
- **Endpoints REST :**
  - `/users` (`GET`, `POST`, `DELETE`) — gestion des utilisateurs/membres
  - `/api/cours` (ou `/cours`) — gestion du catalogue de cours
  - `/api/reservations` (`POST` avec `userId` & `coursId`, `GET /user/{userId}`, `DELETE /{id}`) — gestion des réservations

