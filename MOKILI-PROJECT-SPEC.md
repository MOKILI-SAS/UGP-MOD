# MOKILI-PROJECT-SPEC — UGP-MOD 2026

**Nom du projet :** UGP-MOD (Unité de Gestion du Projet de Modernisation)  
**Année Horizon :** 2026–2030  
**Framework Référence :** MOKILI (MOKILI TECH CORE v1.1)  
**Profil MOKILI :** Institutional / Public Program Portal (Primary: Vitrine / ASBL / Institution, Secondary: Web App / Portal)  
**Niveau Architectural :** Niveau C — Frontend + Backend API  
**Statut :** Reconstitution et réintégration sous contrôle du Framework MOKILI  

---

## 1. IDENTITÉ & OBJECTIFS DU PROJET
Le projet **UGP-MOD** est la plateforme officielle d'information, de services et de suivi du programme national de modernisation des douanes et frontières (RDC).
Il permet le suivi budgétaire des 5 axes stratégiques (400M USD), la diffusion des appels d'offres, l'accès direct aux e-services douaniers, la publication des actualités et le signalement éthique.

---

## 2. STACK TECHNIQUE
### Frontend (`apps/web`)
- **Framework :** React 18 + Vite 7 + TypeScript 5.9
- **Design System & UI :** Tailwind CSS v4 + DaisyUI 5 + Lucide React + Framer Motion
- **Gestion d'état :** Zustand
- **Formulaires & Validation :** Formik + Yup
- **i18n :** i18next + react-i18next (FR / EN)
- **Recherche :** Fuse.js (recherche floue côté client)

### Backend (`apps/api`)
- **Runtime & Framework :** Node.js 22 + Express 4 + TypeScript (tsx)
- **Base de données :** MySQL 8 (`mysql2`)
- **Sécurité & Middleware :** Helmet, CORS, Morgan, Dotenv, Yup (validation)

### Package Shared (`packages/shared`)
- Types TypeScript partagés, constantes d'axes budgétaires, KPIs, actualités, équipements, services douaniers.

---

## 3. INFRASTRUCTURE & HÉBERGEMENT
- **Famille d'hébergement MOKILI :** **H03 — VPS MOKILI** (Option recommandée pour Node.js API + MySQL + Frontend React).
- **Standard applicable :** Protocole Standard Déploiement VPS & Sécurité MOKILI V2 (Nginx + Systemd / PM2 + SSL Certbot + UFW + Fail2ban).

---

## 4. CONSERVATIONS EXPLICITES (RÈGLE MOKILI "NE RIEN CASSER")
- **Stack React / Vite / Express / MySQL :** Conservée à 100 %. La stack existante est saine, moderne et parfaitement compatible avec les standards MOKILI. Aucune réécriture n'est nécessaire.
- **Design System Action contre la Faim (ACF) :** Charte visuelle Bleu Marine (`#002D62`) et Orange Action (`#EE7203`) validée et intégrée.
- **Données et Contenus :** Données budgétaires, axes, KPIs, appels d'offres et traductions i18n préservées à 100 %.
