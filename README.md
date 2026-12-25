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
- Docker
- Nginx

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

Build the Docker image:


docker build -t instructor-portfolio .


Run the container:


docker run -d -p 8080:80 --name instructor-portfolio instructor-portfolio


Open:


http://localhost:8080


Stop the container:


docker stop instructor-portfolio

Remove the container:


docker rm instructor-portfolio


Remove the image:


docker rmi instructor-portfolio


## Production Deployment (VPS)

### VPS Provider

- Provider: iximiuz Docker Playground
- Environment: Linux Docker Playground
- Plan: Free temporary playground session

### 1. Verify Git and Docker

Check whether Git and Docker are installed:


git --version
docker --version


If Git is not installed on Ubuntu:


sudo apt update
sudo apt install git -y


If Docker is not installed on Ubuntu:


sudo apt update
sudo apt install docker.io -y


### 2. Clone the GitHub Repository


git clone https://github.com/SoadElkhawaja/profile.git
cd profile


### 3. Build the Docker Image


docker build -t instructor-portfolio .


### 4. Run the Docker Container


docker run -d --name instructor-portfolio -p 8080:80 instructor-portfolio


### 5. Verify the Running Container


docker ps

The container should appear with an `Up` status and port mapping `8080:80`.

### 6. Access the Deployed Website

Expose port `8080` through the playground's public HTTP option, then open the generated public URL in a browser.

## Production URL

[Open the deployed website](https://6b2ebfbe07ef7e2e4276d554-e55af4.node-eu-d241.iximiuz.com)



## GitHub Repository

https://github.com/SoadElkhawaja/profile
