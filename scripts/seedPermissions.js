// scripts/seedPermissions.js
const mongoose = require("mongoose");
const RoleModulePermissions = require("../backend/models/RoleModulePermissions"); // adjust path if needed

const MONGO_URI = "mongodb://127.0.0.1:27017/SMI";

const seedPermissions = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log("✅ MongoDB connected");

    const permissions = [
      { role: "student", module: "dashboard", permissions: ["read"] },
      { role: "student", module: "courses", permissions: ["read"] },
      { role: "teacher", module: "dashboard", permissions: ["read"] },
      { role: "teacher", module: "courses", permissions: ["create", "read", "update"] },
      { role: "admin", module: "dashboard", permissions: ["create", "read", "update", "delete"] },
      { role: "admin", module: "courses", permissions: ["create", "read", "update", "delete"] },
    ];

    for (const perm of permissions) {
      await RoleModulePermissions.findOneAndUpdate(
        { role: perm.role, module: perm.module },
        { $set: { permissions: perm.permissions } },
        { upsert: true } // create if missing
      );
      console.log(`✅ Permissions for ${perm.role} - ${perm.module} seeded`);
    }

    console.log("🎉 All permissions seeded successfully");
    process.exit(0);
  } catch (err) {
    console.error("❌ Error seeding permissions:", err);
    process.exit(1);
  }
};

seedPermissions();
