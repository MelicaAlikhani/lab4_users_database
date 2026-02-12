const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },

  username: {
    type: String,
    required: true,
    minlength: 4,
    maxlength: 100
  },

  email: {
    type: String,
    required: true,
    unique: true,
    match: [/^\S+@\S+\.\S+$/, "Invalid email"]
  },

  address: {
    street: { type: String, required: true },
    suite: { type: String, required: true },

    city: {
      type: String,
      required: true,
      match: [/^[A-Za-z\s]+$/, "City letters only"]
    },

    zipcode: {
      type: String,
      required: true,
      match: [/^\d{5}-\d{4}$/, "Zip format DDDDD-DDDD"]
    }
  },

  phone: {
    type: String,
    required: true,
    match: [/^\d-\d{3}-\d{3}-\d{4}$/, "Phone D-DDD-DDD-DDDD"]
  },

  website: {
    type: String,
    required: true,
    match: [/^https?:\/\/.+/, "Invalid URL"]
  }
});

module.exports = mongoose.model("User", userSchema);
