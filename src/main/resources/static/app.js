const API_USERS = "/users";
const API_COURS_CANDIDATES = ["/api/cours", "/cours"];
const API_RESERVATIONS = "/api/reservations";

let coursList = [];
let reservationsList = [];
let membresList = [];
let activeCoursUrl = "/api/cours";

function afficherAlerte(message, type = "info") {
    const zone = document.getElementById("alertZone") || document.getElementById("alertsContainer");
    if (!zone) {
        console.log(`[${type.toUpperCase()}] ${message}`);
        return;
    }
    const iconMap = {
        success: "check-circle-fill",
        danger: "exclamation-triangle-fill",
        warning: "exclamation-circle-fill",
        info: "info-circle-fill"
    };
    const icon = iconMap[type] || "info-circle-fill";
    zone.innerHTML = `
        <div class="alert alert-${type} alert-dismissible fade show shadow-sm rounded-3 border-0 mb-3" role="alert">
            <i class="bi bi-${icon} me-2"></i>${message}
            <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Fermer"></button>
        </div>
    `;
}

async function fetchFirstOk(urls, options = {}) {
    let lastRes = null;
    for (const url of urls) {
        const res = await fetch(url, options);
        if (res.ok) return { res, url };
        if (res.status !== 404 && res.status !== 405) return { res, url };
        lastRes = res;
    }
    return { res: lastRes, url: urls[0] };
}

function formaterDateHeure(val) {
    if (!val) return "À définir";
    const date = new Date(val);
    if (isNaN(date.getTime())) return String(val);
    return date.toLocaleString("fr-FR", {
        weekday: "short",
        day: "2-digit",
        month: "short",
        hour: "2-digit",
        minute: "2-digit"
    });
}

function mettreAJourStats() {
    const elCours = document.getElementById("statTotalCours");
    const elRes = document.getElementById("statTotalReservations");
    const elUsers = document.getElementById("statTotalUsers");

    if (elCours) elCours.textContent = coursList.length;
    if (elRes) elRes.textContent = reservationsList.length;
    if (elUsers) elUsers.textContent = membresList.length;
}

function getMembreActifId() {
    const select = document.getElementById("userSelect") || document.getElementById("selectMembreActif");
    if (select && select.value) return Number(select.value);
    if (membresList.length > 0 && membresList[0].id != null) return Number(membresList[0].id);
    return 1;
}

// ==================== COURS ====================

async function chargerCours() {
    try {
        const { res, url } = await fetchFirstOk(API_COURS_CANDIDATES);
        if (!res || !res.ok) throw new Error(`HTTP ${res ? res.status : "erreur"}`);
        activeCoursUrl = url;
        const data = await res.json();
        coursList = Array.isArray(data) ? data : [];
        mettreAJourStats();
        afficherCours(coursList);
    } catch (err) {
        console.error("Erreur chargement cours :", err);
    }
}

function afficherCours(liste) {
    const container = document.getElementById("coursContainer") || document.getElementById("listeCours");
    if (!container) return;

    if (!liste || liste.length === 0) {
        container.innerHTML = `
            <div class="col-12">
                <div class="text-center py-5 text-muted">Aucun cours disponible pour le moment.</div>
            </div>
        `;
        return;
    }

    const gradients = [
        "linear-gradient(90deg, #06b6d4, #3b82f6)",
        "linear-gradient(90deg, #f43f5e, #f97316)",
        "linear-gradient(90deg, #8b5cf6, #ec4899)",
        "linear-gradient(90deg, #10b981, #14b8a6)"
    ];

    container.innerHTML = liste.map((c, idx) => {
        const id = c.id ?? idx + 1;
        const nom = c.nom || c.titre || c.name || "Cours";
        const coach = c.coach || c.professeur || c.instructeur || "Coach";
        const horaire = formaterDateHeure(c.dateHeure || c.date || c.horaire);
        const places = c.capaciteMax ?? c.placesDisponibles ?? c.capacite ?? 10;
        const barStyle = gradients[idx % gradients.length];

        return `
            <div class="col-md-6 col-lg-4 mb-4">
                <div class="card border-0 shadow-sm rounded-4 h-100 overflow-hidden">
                    <div style="height: 6px; background: ${barStyle};"></div>
                    <div class="card-body p-4 d-flex flex-column justify-content-between">
                        <div>
                            <div class="d-flex justify-content-between align-items-center mb-3">
                                <span class="badge bg-primary-subtle text-primary rounded-pill px-3 py-2">Séance #${id}</span>
                                <span class="badge bg-light text-dark border rounded-pill px-3 py-2">${places} places</span>
                            </div>
                            <h5 class="fw-bold mb-1">${nom}</h5>
                            <p class="text-muted small mb-3"><i class="bi bi-person-badge me-1"></i>Coach : ${coach}</p>
                            <div class="bg-light rounded-3 px-3 py-2 small text-secondary mb-4">
                                <i class="bi bi-clock text-danger me-1"></i>${horaire}
                            </div>
                        </div>
                        <div class="d-flex gap-2">
                            <button type="button" class="btn btn-danger flex-grow-1 fw-semibold rounded-3" onclick="reserverCours(${id})">
                                Réserver
                            </button>
                            <button type="button" class="btn btn-outline-secondary rounded-3" title="Supprimer" onclick="supprimerCours(${id})">
                                <i class="bi bi-trash"></i>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }).join("");
}

function filtrerCours() {
    const q = (document.getElementById("searchCours")?.value || "").toLowerCase().trim();
    if (!q) {
        afficherCours(coursList);
        return;
    }
    const filtres = coursList.filter(c => {
        const nom = String(c.nom || c.titre || "").toLowerCase();
        const coach = String(c.coach || c.professeur || "").toLowerCase();
        return nom.includes(q) || coach.includes(q);
    });
    afficherCours(filtres);
}

async function creerCours(event) {
    if (event) event.preventDefault();

    const nom = (document.getElementById("coursNom")?.value || "").trim();
    const coach = (document.getElementById("coursCoach")?.value || "").trim();
    const dateHeure = document.getElementById("coursDate")?.value || "";
    const capaciteMax = Number(document.getElementById("coursCapacite")?.value || 10);

    const payload = {
        nom,
        titre: nom,
        coach,
        dateHeure,
        date: dateHeure,
        capaciteMax,
        placesDisponibles: capaciteMax
    };

    try {
        const { res } = await fetchFirstOk(API_COURS_CANDIDATES, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload)
        });
        if (!res || !res.ok) throw new Error(`HTTP ${res ? res.status : "erreur"}`);

        document.getElementById("formCreerCours")?.reset();
        afficherAlerte("Cours ajouté avec succès !", "success");
        await chargerCours();
    } catch (err) {
        console.error("Erreur création cours :", err);
        afficherAlerte("Impossible d'ajouter le cours.", "danger");
    }
}

async function supprimerCours(id) {
    try {
        const res = await fetch(`${activeCoursUrl}/${id}`, { method: "DELETE" });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        afficherAlerte("Cours supprimé.", "success");
        await chargerCours();
    } catch (err) {
        console.error("Erreur suppression cours :", err);
        afficherAlerte("Impossible de supprimer le cours.", "danger");
    }
}

// ==================== MEMBRES ====================

async function chargerMembres() {
    try {
        const res = await fetch(API_USERS);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        membresList = Array.isArray(data) ? data : [];
        mettreAJourStats();

        const tbody = document.getElementById("membresTableBody") || document.getElementById("listeMembres");
        const selectMembre = document.getElementById("userSelect") || document.getElementById("selectMembreActif");

        if (tbody) {
            tbody.innerHTML = membresList.map(u => {
                const nomAff = u.nom || u.nomComplet || u.fullName || u.name || u.email || `Membre #${u.id}`;
                return `
                    <tr>
                        <td>#${u.id}</td>
                        <td>${nomAff}</td>
                        <td>${u.email || ""}</td>
                        <td>
                            <button type="button" class="btn btn-sm btn-outline-danger" onclick="supprimerMembre(${u.id})">
                                Supprimer
                            </button>
                        </td>
                    </tr>
                `;
            }).join("");
        }

        if (selectMembre) {
            if (membresList.length > 0) {
                selectMembre.innerHTML = membresList.map(u => {
                    const nomAff = u.nom || u.nomComplet || u.fullName || u.name || `Membre #${u.id}`;
                    return `<option value="${u.id}">${nomAff}</option>`;
                }).join("");
            } else {
                selectMembre.innerHTML = `<option value="1">Membre #1</option>`;
            }
        }
    } catch (err) {
        console.error("Erreur chargement membres :", err);
    }
}
window.chargerUsers = chargerMembres;

async function creerMembre(event) {
    if (event) event.preventDefault();

    const nomVal = (document.getElementById("membreNom")?.value || "").trim();
    const emailVal = (document.getElementById("membreEmail")?.value || "").trim();
    const passVal = document.getElementById("membrePassword")?.value || "";

    if (!nomVal || !emailVal) {
        afficherAlerte("Veuillez renseigner le nom complet et l'email.", "warning");
        return;
    }

    const payload = {
        nom: nomVal,
        nomComplet: nomVal,
        name: nomVal,
        email: emailVal,
        password: passVal,
        motDePasse: passVal
    };

    try {
        const res = await fetch(API_USERS, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload)
        });

        if (!res.ok) {
            const errBody = await res.text();
            console.error("Réponse serveur POST /users :", res.status, errBody);
            throw new Error(errBody || `HTTP ${res.status}`);
        }

        document.getElementById("formCreerMembre")?.reset();
        afficherAlerte("Membre créé avec succès !", "success");
        await chargerMembres();
        await chargerReservations();
    } catch (err) {
        console.error("Erreur création membre :", err);
        afficherAlerte("Impossible de créer le membre.", "danger");
    }
}

async function supprimerMembre(id) {
    try {
        const res = await fetch(`${API_USERS}/${id}`, { method: "DELETE" });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        afficherAlerte("Membre supprimé.", "success");
        await chargerMembres();
        await chargerReservations();
    } catch (err) {
        console.error("Erreur suppression membre :", err);
        afficherAlerte("Impossible de supprimer le membre.", "danger");
    }
}

// ==================== RÉSERVATIONS ====================

async function chargerReservations() {
    const userId = getMembreActifId();
    try {
        const res = await fetch(`${API_RESERVATIONS}/user/${encodeURIComponent(userId)}`);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        reservationsList = Array.isArray(data) ? data : [];
        mettreAJourStats();
        afficherReservations(reservationsList);
    } catch (err) {
        console.error("Erreur chargement réservations :", err);
    }
}

function afficherReservations(liste) {
    const tbody = document.getElementById("reservationsTableBody") || document.getElementById("listeReservations");
    if (!tbody) return;

    if (!liste || liste.length === 0) {
        tbody.innerHTML = `<tr><td colspan="4" class="text-center text-muted py-4">Aucune réservation pour le moment.</td></tr>`;
        return;
    }

    tbody.innerHTML = liste.map(r => {
        const coursNom = r.cours?.nom || r.cours?.titre || r.nomCours || `Cours #${r.coursId ?? r.cours?.id ?? ""}`;
        const membreNom = r.user?.nom || r.user?.nomComplet || r.user?.email || r.membreNom || `Membre #${r.userId ?? r.user?.id ?? ""}`;
        return `
            <tr>
                <td>#${r.id}</td>
                <td>${coursNom}</td>
                <td>${membreNom}</td>
                <td>
                    <button type="button" class="btn btn-sm btn-outline-danger" onclick="annulerReservation(${r.id})">
                        Annuler
                    </button>
                </td>
            </tr>
        `;
    }).join("");
}

async function reserverCours(coursId) {
    const userId = getMembreActifId();
    try {
        const res = await fetch(
            `${API_RESERVATIONS}?userId=${encodeURIComponent(userId)}&coursId=${encodeURIComponent(coursId)}`,
            { method: "POST" }
        );
        if (!res.ok) {
            const errText = await res.text();
            console.error("Erreur réservation :", res.status, errText);
            throw new Error(errText || `HTTP ${res.status}`);
        }
        afficherAlerte("Séance réservée avec succès !", "success");
        await Promise.all([chargerCours(), chargerReservations()]);
    } catch (err) {
        console.error("Erreur réservation :", err);
        afficherAlerte("Impossible d'effectuer la réservation.", "danger");
    }
}

async function annulerReservation(id) {
    try {
        const res = await fetch(`${API_RESERVATIONS}/${id}`, { method: "DELETE" });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        afficherAlerte("Réservation annulée.", "success");
        await Promise.all([chargerCours(), chargerReservations()]);
    } catch (err) {
        console.error("Erreur annulation réservation :", err);
        afficherAlerte("Impossible d'annuler la réservation.", "danger");
    }
}

// ==================== INITIALISATION ====================

document.addEventListener("DOMContentLoaded", () => {
    document.title = "AURA STUDIO — Plateforme de Réservation";
    document.getElementById("formCreerMembre")?.addEventListener("submit", creerMembre);
    document.getElementById("formCreerCours")?.addEventListener("submit", creerCours);
    document.getElementById("searchCours")?.addEventListener("input", filtrerCours);
    document.getElementById("selectMembreActif")?.addEventListener("change", chargerReservations);

    chargerCours();
    chargerMembres();
    chargerReservations();
});
