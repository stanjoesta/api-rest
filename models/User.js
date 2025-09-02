const mongoose = require("mongoose");

// Définition du schéma User
// Ici on définit les champs que chaque utilisateur aura
const UserSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true, // le nom est obligatoire
  },
  email: {
    type: String,
    required: true,
    unique: true, // pas de doublon d'email
  },
  age: {
    type: Number,
    default: 18, // âge par défaut
  },
});

// Export du modèle pour l'utiliser dans server.js
module.exports = mongoose.model("User", UserSchema);
 
