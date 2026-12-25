# Programming Instructor Portfolio

A personal portfolio website for a programming instructor, showcasing teaching experience, programming courses, and learning opportunities.

## Features

- Personal introduction and portfolio sections.
- Programming courses showcase.
- FAQ section.
- Booking form interface.
- Responsive website design.

## Technologies Used

- HTML5
- CSS3
- JavaScript
- Font Awesome

## Project Structure


.
├── index.html
├── html/
│   └── index.html
├── css/
│   └── style.css
├── js/
│   └── app.js
├── images/
├── fontsCss/
├── docs/
│   ├── notes.md
│   └── screenshots/
├── Dockerfile
├── .dockerignore
├── .gitignore
└── README.md


## Run Locally

Open `index.html` in your browser.

## Run with Docker

Build the image:


docker build -t instructor-portfolio .


Run the container:


docker run -d -p 8080:80 --name portfolio instructor-portfolio


Open:

http://localhost:8080

Stop the container:


docker stop portfolio


Remove the container:


docker rm portfolio


Remove the image:


docker rmi instructor-portfolio


## Production URL

Will be updated after VPS deployment.

## GitHub Repository

https://github.com/SoadElkhawaja/profile
