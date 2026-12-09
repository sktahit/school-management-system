export const rolePermissions = {
  admin: [
    "teacher:create",
    "teacher:read",
    "teacher:update",
    "teacher:delete",

    "event:create",
    "event:read",
    "event:update",
    "event:delete",

    "notice:create",
    "notice:read",
    "notice:update",
    "notice:delete",

    "gallery:update",
    "gallery:delete",
    "gallery:create",

    "contact:read",
    "contact:delete",
  ],

  principal: [
    "teacher:create",
    "teacher:read",
    "teacher:update",

    "event:create",
    "event:read",
    "event:update",
    "event:delete",

    "notice:create",
    "notice:read",
    "notice:update",
    "notice:delete",

    "gallery:update",
    "gallery:delete",
    "gallery:create",

    "contact:read",
    "contact:delete",
  ],
};
