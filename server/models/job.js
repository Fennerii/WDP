const con = require("./db_connect");

async function createCategoryTable() {
  let sql = `CREATE TABLE IF NOT EXISTS Category (
    CategoryID   INT          NOT NULL AUTO_INCREMENT,
    CategoryName VARCHAR(50)  NOT NULL UNIQUE,
    Description  VARCHAR(255),
    CONSTRAINT categoryPK PRIMARY KEY(CategoryID)
  );`
  await con.query(sql)

  sql = `INSERT IGNORE INTO Category(CategoryName, Description) VALUES
    ('Junk Removal', 'Hauling and getting rid of stuff'),
    ('Pet Sitting', 'Dog walking and pet sitting'),
    ('Contracting', 'Repairs and small building jobs');`
  await con.query(sql)
}

async function createJobTable() {
  let sql = `CREATE TABLE IF NOT EXISTS Job (
    JobID       INT           NOT NULL AUTO_INCREMENT,
    Title       VARCHAR(100)  NOT NULL,
    Description TEXT          NOT NULL,
    Location    VARCHAR(150)  NOT NULL,
    PayRate     DECIMAL(8,2)  NOT NULL,
    DatePosted  DATETIME      NOT NULL DEFAULT CURRENT_TIMESTAMP,
    Expiry      DATETIME,
    Status      ENUM('Open', 'Filled', 'Closed') NOT NULL DEFAULT 'Open',
    UserID      INT           NOT NULL,
    CategoryID  INT           NOT NULL,
    CONSTRAINT jobPK PRIMARY KEY(JobID),
    CONSTRAINT jobUserFK FOREIGN KEY(UserID) REFERENCES User(UserID) ON DELETE CASCADE,
    CONSTRAINT jobCategoryFK FOREIGN KEY(CategoryID) REFERENCES Category(CategoryID)
  );`
  await con.query(sql)
}

async function createTables() {
  await createCategoryTable()
  await createJobTable()
}
createTables()

async function getJob(jobID) {
  let sql = `
    SELECT * FROM Job
    WHERE JobID=?
  `
  const con = require("./db_connect");

async function createCategoryTable() {
  let sql = `CREATE TABLE IF NOT EXISTS Category (
    CategoryID   INT          NOT NULL AUTO_INCREMENT,
    CategoryName VARCHAR(50)  NOT NULL UNIQUE,
    Description  VARCHAR(255),
    CONSTRAINT categoryPK PRIMARY KEY(CategoryID)
  );`
  await con.query(sql)

  sql = `INSERT IGNORE INTO Category(CategoryName, Description) VALUES
    ('Junk Removal', 'Hauling and getting rid of stuff'),
    ('Pet Sitting', 'Dog walking and pet sitting'),
    ('Contracting', 'Repairs and small building jobs');`
  await con.query(sql)
}

async function createJobTable() {
  let sql = `CREATE TABLE IF NOT EXISTS Job (
    JobID       INT           NOT NULL AUTO_INCREMENT,
    Title       VARCHAR(100)  NOT NULL,
    Description TEXT          NOT NULL,
    Location    VARCHAR(150)  NOT NULL,
    PayRate     DECIMAL(8,2)  NOT NULL,
    DatePosted  DATETIME      NOT NULL DEFAULT CURRENT_TIMESTAMP,
    Expiry      DATETIME,
    Status      ENUM('Open', 'Filled', 'Closed') NOT NULL DEFAULT 'Open',
    UserID      INT           NOT NULL,
    CategoryID  INT           NOT NULL,
    CONSTRAINT jobPK PRIMARY KEY(JobID),
    CONSTRAINT jobUserFK FOREIGN KEY(UserID) REFERENCES User(UserID) ON DELETE CASCADE,
    CONSTRAINT jobCategoryFK FOREIGN KEY(CategoryID) REFERENCES Category(CategoryID)
  );`
  await con.query(sql)
}

async function createTables() {
  await createCategoryTable()
  await createJobTable()
}
createTables()

async function getJob(jobID) {
  let sql = `
    SELECT * FROM Job
    WHERE JobID=?
  `
  let job = await con.query(sql, [jobID])
  if(!job[0]) throw Error("Job not found!")
  return job[0]
}

async function createJob(job) {
  if(!job.title || !job.description || !job.location || !job.payrate || !job.userID || !job.categoryID) {
    throw Error("Please fill out all fields!")
  }

  let sql = `
    INSERT INTO Job(Title, Description, Location, PayRate, Expiry, UserID, CategoryID)
    VALUES(?, ?, ?, ?, ?, ?, ?)
  `
  let result = await con.query(sql, [job.title, job.description, job.location, job.payrate, job.expiry || null, job.userID, job.categoryID])

  return await getJob(result.insertId)
}

async function updateJob(jobId, job) {
  await getJob(jobId);

  let sql = `
    UPDATE Job
    SET Title = ?, Description = ?, Location = ?, PayRate = ?, Expiry = ?, Status = ?, CategoryID = ?
    WHERE JobID = ?
  `;

    let result = await con.query(sql, [job.title, job.description, job.location, job.payrate, job.expiry || null, job.status || 'Open', job.categoryID, jobID]);


  return await getJob(jobID);

}


module.exports = { getJob, createJob }
  let job = await con.query(sql, [jobID])
  if(!job[0]) throw Error("Job not found!")
  return job[0]
}

async function createJob(job) {
  if(!job.title || !job.description || !job.location || !job.payrate || !job.userID || !job.categoryID) {
    throw Error("Please fill out all fields!")
  }

  let sql = `
    INSERT INTO Job(Title, Description, Location, PayRate, Expiry, UserID, CategoryID)
    VALUES(?, ?, ?, ?, ?, ?, ?)
  `
  let result = await con.query(sql, [job.title, job.description, job.location, job.payrate, job.expiry || null, job.userID, job.categoryID])

  return await getJob(result.insertId)
}


module.exports = { getJob, createJob }