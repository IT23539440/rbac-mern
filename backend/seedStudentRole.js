// seedStudentRole.js
const mongoose = require("mongoose");
require("dotenv").config();

const RoleModulePermissions = require("./models/RoleModulePermissions");

const studentPermissions = [
  { role: "student", module: "subjects", permissions: ["read"] },
  { role: "student", module: "exams", permissions: ["read"] },
  { role: "student", module: "fees", permissions: ["read"] },
  { role: "student", module: "inquiries", permissions: ["read", "create"] },
];

async function seedStudentRole() {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log("✅ Connected to MongoDB");

    for (const entry of studentPermissions) {
      const exists = await RoleModulePermissions.findOne({
        role: entry.role,
        module: entry.module,
      });

      if (exists) {
        console.log(`ℹ️  Student permissions for module "${entry.module}" already exist. Skipping.`);
      } else {
        await RoleModulePermissions.create(entry);
        console.log(`🎉 Inserted Student permissions for module "${entry.module}"`);
      }
    }

    console.log("✅ Student role seeding complete.");
  } catch (err) {
    console.error("❌ Error seeding student role:", err);
  } finally {
    await mongoose.disconnect();
    process.exit();
  }
}

seedStudentRole();
