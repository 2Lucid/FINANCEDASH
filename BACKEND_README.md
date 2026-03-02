# Documentation Architecture Backend

Ce document décrit l'architecture backend de l'application Linxea Dashboard. L'application utilise **Next.js (App Router)** pour l'API et **Supabase** comme base de données PostgreSQL et service d'authentification.

## 🏗 Vue d'ensemble

- **Framework** : Next.js (API Routes)
- **Base de données** : Supabase (PostgreSQL)
- **Authentification** : Supabase Auth
- **Services Externes** : Yahoo Finance (via `yahoo-finance2`) pour la récupération des prix en temps réel.

---

## 🗄 Schéma de Base de Données

Les données sont stockées dans trois tables principales dans le schéma `public`.

### 1. `assets` (Portefeuille Financier)
Stocke les actifs financiers issus des imports Linxea (Fonds, ETFs, etc.).

| Colonne | Type | Description |
| :--- | :--- | :--- |
| `id` | uuid | Clé primaire (générée automatiquement) |
| `user_id` | uuid | ID de l'utilisateur propriétaire (optionnel actuellement) |
| `isin` | text | Code ISIN unique de l'actif |
| `name` | text | Nom de l'actif |
| `quantity` | numeric | Nombre de parts |
| `average_price` | numeric | Prix de revient moyen (PRU) |
| `current_value` | numeric | Valeur actuelle totale (issue de l'import) |
| `last_price` | numeric | Dernier prix unitaire récupéré via Yahoo Finance |
| `last_price_update` | timestamptz | Date de la dernière mise à jour du prix |
| `price_source` | text | Source du prix ('yahoo', 'manual', etc.) |

**Politique RLS** : `Enable all access for now` (Permissive - À sécuriser pour la production).

### 2. `crypto_assets` (Cryptomonnaies)
Stocke les investissements en cryptomonnaies.

| Colonne | Type | Description |
| :--- | :--- | :--- |
| `id` | uuid | Clé primaire |
| `user_id` | uuid | ID de l'utilisateur (Liaison `auth.users`) |
| `symbol` | text | Symbole (ex: BTC, ETH) |
| `quantity` | numeric | Quantité détenue |
| `purchase_price` | numeric | Prix d'achat total ou unitaire (selon logique app) |
| `purchase_date` | timestamptz | Date d'achat |

**Politique RLS** : Accès strict restreint à l'utilisateur propriétaire (`auth.uid() = user_id`).

### 3. `real_estate_assets` (Immobilier)
Stocke les biens immobiliers.

| Colonne | Type | Description |
| :--- | :--- | :--- |
| `id` | uuid | Clé primaire |
| `user_id` | uuid | ID de l'utilisateur (Liaison `auth.users`) |
| `name` | text | Nom du bien |
| `purchase_price` | numeric | Prix d'achat |
| `estimated_value` | numeric | Estimation actuelle |
| `description` | text | Description optionnelle |

**Politique RLS** : Accès strict restreint à l'utilisateur propriétaire (`auth.uid() = user_id`).

---

## 🔌 API Endpoints

Les routes API se trouvent dans `src/app/api/`.

### 1. Assets (`/api/assets`)
- **GET** : Récupère la liste des actifs.
    - **Logique** :
        1. Récupère les actifs depuis la BDD.
        2. Vérifie si les prix sont à jour (< 4h).
        3. Si obsolète, interroge **Yahoo Finance** (recherche par ISIN ou Symbole).
        4. Met à jour la BDD (`assets`) avec le nouveau prix.
        5. Retourne les données enrichies (Performance, Plus-value).

### 2. Crypto (`/api/crypto`)
- **GET** : Récupère les cryptos de l'utilisateur.
    - **Logique** : Récupère les avoirs et enrichit avec le prix actuel via Yahoo Finance (sans persistance en BDD).
- **POST** : Ajoute une nouvelle transaction crypto.
- **DELETE** : Supprime une transaction.

### 3. Real Estate (`/api/real-estate`)
- **CRUD complet** (GET, POST, PUT, DELETE) pour la gestion manuelle des biens.

### 4. Upload (`/api/upload`)
- **POST** : Import de fichiers Linxea (Excel `.xlsx` ou CSV).
    - **Parsing** : Détecte automatiquement le format (colonnes Linxea standards).
    - **Traitement** :
        - Nettoyage des nombres (format français).
        - Gestion des doublons (agrégation des quantités et `current_value`).
    - **Stockage** : Upsert (Mise à jour ou Insertion) dans la table `assets` basé sur l'`isin`.

---

## 🔒 Sécurité & RLS (Row Level Security)

Actuellement, deux niveaux de sécurité sont en place :

1.  **Public** : La table `assets` est actuellement accessible à tous (`Enable all access for now`). C'est un point d'attention pour la future mise en production multi-utilisateurs.
2.  **Privé** : Les tables `crypto_assets` et `real_estate_assets` sont correctement sécurisées via RLS pour que chaque utilisateur ne voie que ses propres données.

## 🛠 Services & Utilitaires

### `src/lib/priceService.ts`
Service centralisé pour interagir avec Yahoo Finance.
- Gère le cache (ne redemande pas si < 4h).
- Gère le "Rate Limiting" (requêtes par lots de 5).
- Tente de trouver le symbole Yahoo correspondant à un ISIN.
