# WDP Job Board
This Project is a small job board built with Node.js, Express and MySQL. users can register, log in, and post job ads. Project uses local storage. 

a. What problem does your app solve or what purpose does it serve?
    Odd Jobs, gig work for Odd Jobs
    It serves as a way for people to post odd jobs, junk removal / dog sitting / contracting

b. Who is the intended user?

people who need something done but don't know who to call.

c. What actions will users be able to perform (e.g., sign up, add items, search,
comment, etc.)?

actions can be 
for employers -> post job, look at listings
employees -> apply for jobs, look at listings

like fivver or another free lancing option
connecting jobs to people

![Jonathan Fenner WDP](public/images/UpdatedWDPFenner.png)

# Relations
User can post zero or many jobs
Jobs can belong to one user and only one user

One and only one user can can send zero or many applications 
A job can receive zero or many applications
one and only one application per job

a job is categorized by one and only one category
a category can have zero or many jobs in a specific category

# Database Implementation

**Database system:** MySQL

**Tables implemented:** `User`, `Job`, and `Category`

**How the tables are related:** `User` stores the people who register and log in. `Job` stores the jobs they post. This is a one-to-many relationship: a user can post zero or many jobs, and each job belongs to exactly one user through the `UserID` foreign key. `Category` is an additional table with the same kind of relationship: a category can have zero or many jobs, and each job has exactly one category through the `CategoryID` foreign key.

**Schema:** [schema.sql](server/schema.sql) 

## Screenshots

### Table Creation and Created Tables
![Successful table creation and SHOW TABLES output](public/screenshots/Screenshot%20from%202026-11-03%2023-59-29.png)

### Table Structure
![DESCRIBE output for the User, Category, and Job tables](public/screenshots/Screenshot%20from%202026-11-04%2000-02-42.png)

### How to run localy
1. Install required software
   - Node.js
   - MySQL server
   - Git

To check if they are installed
 ```
node -v
npm -v
mysql --version
```
### 2. Downloading
    ```
    git clone https://github.com/Fennerii/WDP.git
    cd WDP
    ```
### 3. Install Packages
    ```
    npm install
    ```
This installs the program's packages

### 4. Create the Database


```
mysql -u root -p
```
### 5. Create an .env file
add this to it (make sure to keep the .env in your gitignore
```
MYSQL_HOST=localhost
MYSQL_USERNAME=root
MYSQL_PSWD=your_mysql_password
MYSQL_DB=wdp
```
The tables are made via the program, do not need to make them from scratch
replace your mysql info ^ 

### 6. Start the server
```
node index.js
```
You should see the log to the console `Server started on port 3000!`

### 7. Open the app
Go to **http://localhost:3000** in your browser.

1. Click **Register** and create an account.
2. After registering or logging in, you are taken to the **New Task** page.
3. Fill out the form and click the button to post a job. The job is saved in the `Job` table.

### Future Features
- Job Listing Page to communicate with other users
- Editing images and adding thumbnails to jobs and more chances to uploads
- Account managemnet
- application process
- categories to filter jobs
- communication via direct messages
- reputation system
- actual deployment

Thank you :) 

   
