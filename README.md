# ASTROSPHERE by SYNC

This is our Portfolio Website Project built with HTML5, CSS3, and Firebase, for our major subject Information Management.

## Features
- User authentication with Firebase
- User Database with Firestore Database
- Responsive design
- Interactive gallery
- Interactive elements

## Target users
- Public visitors 
- Art enthusiast 
- Artist 
- Potential client

### Goal and Objectives

The goal of this project is to showcase our best works; with years of practice and effort, we present to you our notable artworks.

From school projects to personal artwork, we strive to be the best and surpass ourselves with dedication and passion.

## Technology stack
- HTML5
- CSS3
- Javascript
- React
- Firebase

## Team Members and Contribution
- Johann Pocholo Ombria - Frontend and Backend lead
    > coded the login page and the main page. 
    > implemented Firebase auth and Firestore database.
- Ryman Ross Catan - Initialize the design using Figma, provided assets.
- Imogene Narvaez - Initialize the design using Figma, provided assets.
- Jhon Mark Cabillos - Provided assets

## System Features
- Browse artwork
- View artwork
- Zoom in/out of artwork and Drag
Public Features:
- Create account
- Sign in
- Log out
- Brief description of each Artist
Admin Feature
- Dashboard through Firebase

## Database Structure

ASTROSPHERE uses Firebase Authentication and Cloud Firestore (NoSQL) to manage users and application data.

Collections:

- Users
    Stores authenticated user information linked to Firebase Authentication.

    Fields: email, createdAt, lastLogin

    Document ID: Firebase uid

    Purpose: User identity tracking and access control

- Artists (planned / scalable design)
    Stores artist profile information displayed on the main site.

    Fields: name, specialty, bio, skills, email, instagram, website, profileImage

    Purpose: Artist profile data

- Artworks (planned / scalable design)
    Stores individual artworks belonging to artists.

    Fields: artistId, title, imageUrl, description, createdAt

    Purpose: Portfolio and gallery data

- Relationships

    Firebase Authentication → users (one-to-one via uid)

    artists → artworks (one-to-many)

    Only authenticated users can access the main application page

## How to run the program

ASTROSPHERE is a client-side web application built with HTML, CSS, JavaScript, React (via CDN), and Firebase.

Requirements

Modern web browser

Internet connection

Firebase project with Email/Password Authentication and Cloud Firestore enabled

How to Run

Configure Firebase credentials in login.js and mainpage.html

Run the project using a local web server (e.g. VS Code Live Server or python -m http.server)

Open login.html in the browser

Sign up or log in to access the main application

## Video Demonstration Link
- https://drive.google.com/drive/folders/1W21BG4qCodF1-I8gJKLuKqBAIsbm53X1?usp=drive_link