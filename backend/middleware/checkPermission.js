// checkPermission.js
import { RoleModulePermissions } from "../models/RoleModulePermissions.js";

export default (module, action) => async (req, res, next) => {
  const role = req.user.role;
  const perm = await RoleModulePermissions.findOne({ role, module });
  if (!perm || !perm.permissions.includes(action)) {
    return res.status(403).json({ error: "Forbidden" });
  }
  next();
};
