# PLAN.md — Plan de Migration & Standardisation MOKILI

## LOT 0 — Audit & Documentation MOKILI (EN COURS)
- [x] Découverte et validation du Framework MOKILI
- [x] Audit complet du repository (Monorepo React + Vite + Express + MySQL)
- [x] Création des documents de pilotage (`MOKILI-PROJECT-SPEC.md`, `CLAUDE.md`, `PLAN.md`, `SUIVI.md`)
- [x] Rédaction du rapport complet **MOKILI EXISTING PROJECT AUDIT**

## LOT 1 — Sécurité & Variables d'Environnement
- [ ] Isolation des clés secrètes dans `.env`
- [ ] Audit des dépendances & middlewares Express (Helmet, CORS, Rate Limiting)
- [ ] Assainissement des configurations MySQL

## LOT 2 — Consolidation API Backend & Modèles
- [ ] Finalisation des endpoints Express (services, actualités, appels d'offres)
- [ ] Connexion fluide de la base de données MySQL avec fallback de développement

## LOT 3 — Optimisation Frontend & Accessibilité
- [ ] Validation finale du design system ACF sur l'ensemble des pages secondaires
- [ ] Optimisation du bundle Vite & Lazy loading des routes

## LOT 4 — Préparation Déploiement VPS MOKILI (H03)
- [ ] Script de déploiement Nginx + PM2 + SSL Certbot selon le Standard VPS MOKILI V2
