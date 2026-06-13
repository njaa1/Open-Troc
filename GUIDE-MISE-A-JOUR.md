# 📱 Mode d'emploi — Gérer les meubles & mettre le site en ligne

Ce guide est fait pour être suivi pas à pas, sans connaissances techniques.

---

## PARTIE 1 — Préparer ta base Airtable (15 min, une seule fois)

### Étape 1.1 — Créer la table des produits

1. Ouvre Airtable (appli ou site)
2. Crée une nouvelle **Base** → appelle-la **« Open Troc »**
3. Dans cette base, tu as une table par défaut. Renomme-la **« Produits »** (clic sur le nom de l'onglet)

### Étape 1.2 — Créer les colonnes (champs)

Crée EXACTEMENT ces colonnes (le nom doit être identique, accents compris) :

| Nom de la colonne | Type Airtable        | Exemple              |
|-------------------|----------------------|----------------------|
| **Nom**           | Texte (Single line)  | Canapé 3 places gris |
| **Prix**          | Nombre (Number)      | 380                  |
| **Categorie**     | Liste (Single select)| Meubles              |
| **Etat**          | Liste (Single select)| Très bon état        |
| **Photo**         | Pièce jointe (Attachment) | (la photo)      |
| **Badge**         | Texte (Single line)  | Coup de cœur         |
| **Disponible**    | Case à cocher (Checkbox) | ✅ coché          |

> 💡 Pour **Categorie**, mets ces options : `Meubles`, `Décoration`, `Électroménager`, `Antiquités`, `Divers`
> 💡 Pour **Etat** : `Excellent état`, `Très bon état`, `Bon état`
> 💡 **Badge** est optionnel (laisse vide si pas besoin). Valeurs utiles : `Coup de cœur`, `Nouveauté`, `Promo`, `Rare`
> 💡 **Disponible** : décoche la case quand un meuble est vendu → il disparaît du site automatiquement !

### Étape 1.3 — Ajouter ton premier meuble (test)

Ajoute une ligne, remplis les champs, ajoute une photo, coche **Disponible**. Voilà ! 🎉

---

## PARTIE 2 — Récupérer tes 2 codes secrets (10 min, une seule fois)

Le site a besoin de 2 informations pour lire ta base : un **token** et un **Base ID**.

### Étape 2.1 — Le Token (clé d'accès)

1. Va sur **airtable.com/create/tokens** (sur ordinateur, plus simple)
2. Clique **« Create new token »**
3. **Nom** : tape `Site Open Troc`
4. **Scopes** (permissions) : clique « + Add a scope » et ajoute :
   - `data.records:read`
5. **Access** : clique « + Add a base » → sélectionne ta base **Open Troc**
6. Clique **« Create token »**
7. ⚠️ **COPIE LE TOKEN IMMÉDIATEMENT** (il commence par `pat...`) et colle-le dans tes notes. Il ne sera plus jamais réaffiché !

### Étape 2.2 — Le Base ID

1. Va sur **airtable.com/api** (ou airtable.com/developers/web/api/introduction)
2. Clique sur ta base **Open Troc**
3. Tu verras une ligne du genre : *« The ID of this base is **appXXXXXXXXXXXXXX** »*
4. Copie ce code `app...` dans tes notes

> Tu as maintenant tes 2 codes : le **token** (`pat...`) et le **Base ID** (`app...`). Garde-les précieusement.

---

## PARTIE 3 — Mettre le site en ligne sur Vercel (20 min)

C'est la méthode la plus simple, gratuite, et qui gère tout automatiquement.

### Étape 3.1 — Mettre le code sur GitHub

1. Crée un compte gratuit sur **github.com**
2. Installe **GitHub Desktop** (desktop.github.com) — interface simple, pas de ligne de commande
3. Dans GitHub Desktop : **File → Add Local Repository** → sélectionne ton dossier `open-troc`
4. Clique **« Publish repository »** (laisse « Keep this code private » coché)

### Étape 3.2 — Déployer sur Vercel

1. Va sur **vercel.com** → **« Sign Up »** → choisis **« Continue with GitHub »**
2. Clique **« Add New… → Project »**
3. Sélectionne ton dépôt **open-troc** → **« Import »**
4. **AVANT de cliquer Deploy**, ouvre la section **« Environment Variables »** et ajoute tes 3 variables :

   | Name (nom)            | Value (valeur)            |
   |-----------------------|---------------------------|
   | `AIRTABLE_TOKEN`      | ton token `pat...`        |
   | `AIRTABLE_BASE_ID`    | ton Base ID `app...`      |
   | `AIRTABLE_TABLE_NAME` | `Produits`                |

5. Clique **« Deploy »** → attends 1-2 min ⏳
6. 🎉 Ton site est EN LIGNE ! Vercel te donne une adresse type `open-troc.vercel.app`

### Étape 3.3 — (Optionnel) Ton vrai nom de domaine

Si tu achètes `open-troc-latrinite.fr` (chez OVH, Gandi…), tu peux le brancher dans Vercel :
**Project → Settings → Domains → Add**. Vercel t'explique quoi configurer.

---

## ✅ AU QUOTIDIEN — Ajouter un meuble (30 secondes !)

1. Ouvre l'appli **Airtable** sur ton téléphone
2. Ouvre la base **Open Troc → Produits**
3. Appuie sur **« + »** pour ajouter une ligne
4. Remplis : Nom, Prix, Catégorie, État
5. Appuie sur **Photo** → **prends la photo directement** 📸
6. Coche **Disponible** ✅
7. Fini ! Le meuble apparaît sur le site **dans la minute** qui suit.

**Pour retirer un meuble vendu** : décoche simplement la case **Disponible**. Il disparaît du site tout seul.

---

## ❓ En cas de souci

- **Le meuble n'apparaît pas ?** Vérifie que **Disponible** est coché et patiente 1 min (le site se met à jour toutes les 60 secondes).
- **Les photos ne s'affichent pas ?** Vérifie que la colonne s'appelle bien **Photo** (avec majuscule).
- **Erreur sur Vercel ?** Vérifie que les 3 variables d'environnement sont bien orthographiées.

> Sans les codes Airtable, le site affiche des meubles de démonstration — c'est normal, ça te permet de voir le rendu avant de tout configurer.
