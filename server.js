// Importation des modules nécessaires
const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");

// Import du modèle User
const User = require("./models/User");

// Charger les variables d'environnement
dotenv.config({ path: "./config/.env" });

// Initialiser express
const app = express();

// Middleware pour lire les données JSON envoyées dans le body
app.use(express.json());

// Connexion à MongoDB
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ Connecté à MongoDB"))
  .catch((err) => console.error("❌ Erreur de connexion:", err));

// ====================== ROUTES CRUD ======================

// GET : Récupérer tous les utilisateurs
app.get("/api/getusers", async (req, res) => {
  try {
    const users = await User.find(); // récupère tous les documents
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST : Ajouter un nouvel utilisateur
app.post("/users", async (req, res) => {
  try {
    const newUser = new User(req.body); // créer un nouvel utilisateur
    const savedUser = await newUser.save(); // sauvegarde dans MongoDB
    res.status(201).json(savedUser);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// PUT : Modifier un utilisateur par ID
app.put("/users/:id", async (req, res) => {
  try {
    const updatedUser = await User.findByIdAndUpdate(
      req.params.id, // ID passé dans l'URL
      req.body,      // données envoyées
      { new: true }  // renvoie le nouvel objet mis à jour
    );
    if (!updatedUser) {
      return res.status(404).json({ message: "Utilisateur non trouvé" });
    }
    res.json(updatedUser);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// DELETE : Supprimer un utilisateur par ID
app.delete("/users/:id", async (req, res) => {
  try {
    const deletedUser = await User.findByIdAndDelete(req.params.id);
    if (!deletedUser) {
      return res.status(404).json({ message: "Utilisateur non trouvé" });
    }
    res.json({ message: "Utilisateur supprimé avec succès" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// =========================================================

// Lancer le serveur
app.listen(process.env.PORT, () =>
  console.log(`🚀 Serveur DataStorm démarré sur le port ${process.env.PORT}`)
);
 
