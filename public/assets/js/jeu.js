// Moteur du jeu : codes, progression et accès aux étapes.
// La partie est gardée dans le navigateur (localStorage).
(function () {
    const CLE = 'datacorp-partie';

    // Attention : ces codes sont lisibles par n'importe quel joueur curieux.
    const CODES = {
        code_etape1: 'ksum',
        code_etape2: 'poison',
        code_etape3: 'instalike',
        code_formateur: 'DATA-X24-SG',
    };

    function lire() {
        try {
            return JSON.parse(localStorage.getItem(CLE)) || {};
        } catch (e) {
            return {};
        }
    }

    function ecrire(partie) {
        localStorage.setItem(CLE, JSON.stringify(partie));
    }

    // partie = { ouvertes: [1, 2], enCours: 2, siteVu: true, formateur: true }
    const partie = Object.assign({ ouvertes: [], enCours: 0 }, lire());
    const estOuverte = (etape) => partie.ouvertes.includes(etape);

    // Page réservée : retour à la saisie des codes si l'étape n'est pas débloquée
    const requise = Number(document.documentElement.dataset.etape || 0);
    if (requise && !estOuverte(requise)) {
        location.replace('insert-code.html');
        return;
    }

    // Visiter la page du personnel débloque les documents de l'étape 1
    if (document.documentElement.dataset.page === 'personnel') {
        partie.siteVu = true;
        ecrire(partie);
    }

    function ouvrir(etape) {
        if (!estOuverte(etape)) partie.ouvertes.push(etape);
    }

    // Renvoie la page à afficher, ou null si aucun code n'est bon
    function verifier(saisie) {
        let suite = null;
        [1, 2, 3].forEach((etape) => {
            const nom = 'code_etape' + etape;
            if (saisie[nom] && saisie[nom].toLowerCase() === CODES[nom]) {
                ouvrir(etape);
                partie.enCours = etape;
                suite = etape === 1 ? 'dashboard.html' : 'etape' + etape + '.html';
            }
        });
        if (saisie.code_formateur && saisie.code_formateur.toUpperCase() === CODES.code_formateur) {
            [1, 2, 3].forEach(ouvrir);
            partie.enCours = 1;
            partie.formateur = true;
            suite = 'dashboard.html';
        }
        return suite;
    }

    function afficher() {
        document.querySelectorAll('[data-si]').forEach((el) => {
            el.hidden = !partie[el.dataset.si];
        });

        [1, 2, 3].forEach((etape) => {
            const faite = partie.enCours > etape;

            const statut = document.getElementById('status-etape-' + etape);
            if (statut) statut.textContent = faite ? 'fait' : 'à faire';

            const bouton = document.querySelector('[data-bouton="' + etape + '"]');
            if (bouton) {
                bouton.classList.toggle('is-success', faite);
                bouton.classList.toggle('is-warning', !faite);
            }

            const champ = document.querySelector('[data-code="' + etape + '"]');
            if (champ && estOuverte(etape)) {
                const info = document.createElement('div');
                info.className = 'notification ' + (faite ? 'is-success' : 'is-warning');
                info.textContent = 'Étape ' + etape + (faite ? ' validée' : ' en cours');
                champ.replaceWith(info);
            }
        });
    }

    document.addEventListener('DOMContentLoaded', () => {
        afficher();

        document.querySelectorAll('[data-reset]').forEach((lien) => {
            lien.addEventListener('click', () => localStorage.removeItem(CLE));
        });

        const formulaire = document.getElementById('codes');
        if (formulaire) {
            formulaire.addEventListener('submit', (e) => {
                e.preventDefault();
                const saisie = {};
                new FormData(formulaire).forEach((valeur, nom) => {
                    saisie[nom] = valeur.trim();
                });
                const suite = verifier(saisie);
                if (!suite) {
                    document.getElementById('code-erreur').hidden = false;
                    return;
                }
                ecrire(partie);
                location.href = suite;
            });
        }
    });

    // Un autre onglet a fait avancer la partie (ex. page du personnel visitée) : on se met à jour
    window.addEventListener('storage', (e) => {
        if (e.key === CLE) location.reload();
    });
})();
