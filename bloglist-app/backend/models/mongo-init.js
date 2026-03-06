db.createUser({
  user: "the_username",
  pwd: "the_password",
  roles: [
    {
      role: "dbOwner",
      db: "the_database",
    },
  ],
});

db.createCollection("users");

db.users.insertOne({
  username: "admin",
  name: "Administrator",
  passwordHash: "$2b$10$eT5sJCbAuzH9teNIsEuTweFSq/AI1A1ymDakP2qLdSWPuLDgbgaGy",
});
