const con = require("./db_connect");
const bcrypt = require("bcrypt");

async function createUserTable() {
  let sql = `CREATE TABLE IF NOT EXISTS User (
    UserID     INT          NOT NULL AUTO_INCREMENT,
    FirstName  VARCHAR(50)  NOT NULL,
    LastName   VARCHAR(50)  NOT NULL,
    Username   VARCHAR(50)  NOT NULL UNIQUE,
    Password   VARCHAR(255) NOT NULL,
    Email      VARCHAR(255) UNIQUE,
    Phone      VARCHAR(20),
    DateJoined DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT userPK PRIMARY KEY(UserID)
  );`
  await con.query(sql)
}
createUserTable()

async function userExists(user) {
  let sql = `
    SELECT * FROM User
    WHERE Username=? OR Email=?
  `
  let cuser = await con.query(sql, [user.username, user.email])
  return cuser[0]
}

async function register(user) {
  let cuser = await userExists(user)
  if(cuser) throw Error("Username or Email already in use!")

  let hashedPassword = await bcrypt.hash(user.password, 10)

  let sql = `
    INSERT INTO User(FirstName, LastName, Username, Password, Email, Phone)
    VALUES(?, ?, ?, ?, ?, ?)
  `
  await con.query(sql, [user.firstname, user.lastname, user.username, hashedPassword, user.email, user.phone])

  cuser = await userExists(user)
  return cuser
}

async function login(user) {
  let cuser = await userExists(user)
  if(!cuser) throw Error("Username or email not in use!")

  let match = await bcrypt.compare(user.password, cuser.Password)
  if(!match) throw Error("Password incorrect!")

  return cuser
}

async function getAllUsers() {
  let sql = `
    SELECT * FROM User;
  `
  return await con.query(sql)
}

async function getUserByID(userID) {
  let sql = `SELECT * FROM User WHERE UserID = ?`
  let users = await con.query(sql, [userID])
  return users[0]
}

async function updateUser(userID, user) {
  let existingUser = await getUserByID(userID)
  if(!existingUser) throw Error("User not found!")

  let sql = `
    UPDATE User
    SET FirstName = ?, LastName = ?, Username = ?, Email = ?, Phone = ?
    WHERE UserID = ?
  `
  await con.query(sql, [user.firstname, user.lastname, user.username, user.email, user.phone, userID])
  return await getUserByID(userID)
}

async function deleteUser(userID) {
  let existingUser = await getUserByID(userID)
  if(!existingUser) throw Error("User not found!")

  let sql = `
    DELETE FROM User
    WHERE UserID = ?
  `
  await con.query(sql, [userID])
}

module.exports = {
  createUserTable,
  userExists,
  register,
  login,
  getAllUsers,
  getUserByID,
  updateUser,
  deleteUser
};