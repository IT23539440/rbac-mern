const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
require("dotenv").config();

const User = require("./models/User"); // Adjust path if needed

const seedUsers = async () => {
  try {
    // 1. Connect to MongoDB
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connected");

    // 2. Delete all existing users
    await User.deleteMany({});
    console.log("All existing users deleted");

    // 3. Users data
    const users = [
      { name: "amaya", email: "amaya@example.com", password: "amaya2025", role: "admin" },
      { name: "malitha", email: "malitha@example.com", password: "malitha2025", role: "teacher" },
      { name: "kosala", email: "kosala@example.com", password: "kosala2025", role: "teacher" },
      { name: "sachila", email: "sachila@example.com", password: "sachila2025", role: "student" },
      { name: "adithya", email: "adithya@example.com", password: "adithya2025", role: "finance" },
      { name: "amayaowner", email: "amayaowner@example.com", password: "amayaowner2025", role: "admin" },
    ];

    // 4. Hash passwords
    for (let i = 0; i < users.length; i++) {
      users[i].password = await bcrypt.hash(users[i].password, 10);
    }

    // 5. Insert into database
    await User.insertMany(users);
    console.log("Users seeded successfully!");

    // 6. Close connection
    mongoose.connection.close();
  } catch (err) {
    console.error("Error seeding users:", err);
  }
};

seedUsers();
