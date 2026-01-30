# API Stock de Livres

API REST simple pour gérer un inventaire de livres, développée avec Express et TypeScript.

## Installation

```bash
npm install
```

## Lancement

```bash
npm start
```

Le serveur démarre sur le port `3000`.

## Endpoints


### POST /api/books - Ajouter un livre

```
POST /api/books
```

**Body (JSON) :**

| Champ   | Type   | Requis | Description              |
|---------|--------|--------|--------------------------|
| title   | string | Oui    | Titre du livre           |
| ISBN    | string | Oui    | Numéro ISBN              |
| type    | string | Oui    | Genre/catégorie du livre |
| stock   | number | Non    | Quantité en stock        |

**Exemple :**

```json
{
  "title": "Le Petit Prince",
  "ISBN": "978-2-07-040850-4",
  "type": "Fiction",
  "stock": 10
}
```

**Tester avec Postman :**
1. Créer une nouvelle requête
2. Sélectionner la méthode **POST**
3. Entrer l'URL : `http://localhost:3000/api/books`
4. Aller dans l'onglet **Body**
5. Sélectionner **raw** puis **JSON**
6. Entrer le corps de la requête (voir exemple ci-dessus)
7. Cliquer sur **Send**

---

### GET /api/books - Récupérer tous les livres

```
GET /api/books
```

**Réponse :** Liste de tous les livres en stock.

**Tester avec Postman :**
1. Créer une nouvelle requête
2. Sélectionner la méthode **GET**
3. Entrer l'URL : `http://localhost:3000/api/books`
4. Cliquer sur **Send**

---

### PATCH /api/books/:id/stock - Mettre à jour le stock

```
PATCH /api/books/:id/stock
```

**Paramètres :**
- `id` : Identifiant du livre

**Body (JSON) :**

| Champ      | Type   | Description                                      |
|------------|--------|--------------------------------------------------|
| adjustement| number | Valeur à ajouter/retirer du stock (peut être négatif) |

**Exemple :**

```json
{
  "adjustement": -2
}
```

**Tester avec Postman :**
1. Créer une nouvelle requête
2. Sélectionner la méthode **PATCH**
3. Entrer l'URL : `http://localhost:3000/api/books/1/stock` (remplacer `1` par l'id du livre)
4. Aller dans l'onglet **Body**
5. Sélectionner **raw** puis **JSON**
6. Entrer le corps de la requête (voir exemple ci-dessus)
7. Cliquer sur **Send**

> **Note :** Utilisez une valeur négative pour retirer du stock (ex: `"adjustement": -3`)

---

## Structure des données

```typescript
interface book {
  id: number;      // Généré automatiquement
  title: string;
  ISBN: string;
  type: string;
  stock: number;
  sku?: string;
}
```

## Technologies

- Node.js
- Express
- TypeScript
