export const authorizeCreateUser = (req, res, next) => {
  const creatorRole = req.user.userType;
  const requestedRole = req.body.userType;

  const permissions = {
    admin: ["principal", "teacher"],
    principal: ["teacher"],
    teacher: [],
  };

  if (!permissions[creatorRole]?.includes(requestedRole)) {
    return res
      .status(401)
      .json({ message: "You are not allowed to create this account" });
  }
  next();
};
