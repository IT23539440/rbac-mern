import mongoose from "mongoose";

const roleModulePermissionsSchema = new mongoose.Schema({
  role: String,
  module: String,
  permissions: [String],
});

export const RoleModulePermissions = mongoose.model(
  "RoleModulePermissions",
  roleModulePermissionsSchema
);
