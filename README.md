# Blog CRUD App

A simple and responsive Blog Management Application built using Node.js, Express.js, MongoDB Atlas, Mongoose, and EJS. The application allows users to create, read, update, and delete blog posts through a clean web interface.

## Features

* Create new blog posts
* View all blog posts
* Read individual blog posts
* Edit existing blog posts
* Delete blog posts
* MongoDB Atlas database integration
* Responsive Bootstrap-based user interface
* Server-side rendering using EJS

## Tech Stack

### Backend

* Node.js
* Express.js

### Database

* MongoDB Atlas
* Mongoose

### Frontend

* EJS
* Bootstrap 5

### Development Tools

* Nodemon
* Git & GitHub

---

## Project Structure

```text
blog-crud-app/
│
├── models/
│   └── Blog.js
│
├── views/
│   ├── index.ejs
│   ├── new.ejs
│   ├── edit.ejs
│   └── show.ejs
│
├── public/
│
├── .env
├── .gitignore
├── app.js
├── package.json
└── README.md
```

## Installation

### Clone the Repository

```bash
git clone https://github.com/your-username/blog-crud-app.git
cd blog-crud-app
```

### Install Dependencies

```bash
npm install
```

### Configure Environment Variables

Create a `.env` file in the project root.

```env
MONGO_URI=your_mongodb_connection_string
```

### Start the Application

```bash
npm run dev
```

Open the application in your browser:

```text
http://localhost:3000
```

---

## CRUD Operations

### Create

Users can create new blog posts by entering a title and content.

### Read

Users can view all blogs and read individual blog entries.

### Update

Existing blog posts can be edited and updated.

### Delete

Blog posts can be permanently removed from the database.

---

## Challenges Faced

### MongoDB Connection Issues

Initially, the application failed to connect to MongoDB Atlas due to incorrect authentication credentials. This was resolved by verifying the database user credentials and updating the connection string.

### Module Import Errors

The project encountered a "Cannot find module" error because of an incorrect file path while importing the Blog model. The path was corrected to properly reference the model file.

### GitHub Authentication Problems

While pushing the project to GitHub, password authentication failed because GitHub no longer supports password-based Git operations. The issue was resolved using a Personal Access Token (PAT) or GitHub CLI authentication.

### Frontend Design Improvements

The initial user interface was very basic. Bootstrap 5 was integrated to improve usability, responsiveness, and overall visual appearance.

---

## Learning Outcomes

Through this project, the following concepts were learned and applied:

* RESTful routing
* CRUD operations
* Express.js server development
* MongoDB Atlas integration
* Mongoose schema modeling
* Environment variable management
* EJS templating
* Bootstrap styling
* Git version control
* GitHub repository management

---

## Author

Gopichand V S

Built as a full-stack web development learning project using Node.js, Express.js, MongoDB Atlas, and EJS.
