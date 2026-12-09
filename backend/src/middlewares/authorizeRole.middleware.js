import { rolePermissions } from "../config/permissions.js";

export const authorize = (requiredPermission) => {
  return (req, res, next) => {
    console.log("inside authorize", requiredPermission);
    if (!req.user) {
      return res.status(401).json({ message: "Authentication required" });
    }
    const userRole = req.user.userType;
    const permissions = rolePermissions[userRole];
    if (!permissions) {
      console.log("Invalid role");
      return res.status(403).json({ message: "invalid role" });
    }
    if (!permissions.includes(requiredPermission)) {
      return res
        .status(403)
        .json({ message: "Your are not authorized to perform this action" });
    }
    console.log("User is authorized to perform this action");
    return next();
  };
};
