# Project Notes

## Assignment 2 – Docker

### Challenges and Solutions

1. **Docker Desktop setup:**
   - Challenge: Setting up Docker on Windows.
   - Solution: Installed Docker Desktop and configured it to use WSL 2.

2. **Docker image build:**
   - Challenge: Building the portfolio image for the first time required downloading the Nginx base image.
   - Solution: Waited for the download and successfully built the image.

3. **Running the website:**
   - Challenge: Making the portfolio accessible through a Docker container.
   - Solution: Ran the container using port mapping `8080:80` and verified the website at `http://localhost:8080`.

---

## Assignment 3 – VPS Deployment

### Challenges and Solutions

1. **VPS access:**
   - Challenge: Accessing a VPS environment without a payment card.
   - Solution: Used the iximiuz Docker Playground as a temporary Linux environment.

2. **Deploying the project:**
   - Challenge: Deploying the existing portfolio project on a remote Linux environment.
   - Solution: Cloned the GitHub repository, built the Docker image, and successfully ran the container.

3. **Public website access:**
   - Challenge: Making the website accessible outside the playground environment.
   - Solution: Exposed port `8080` using the playground's Public HTTP option and accessed the website through its generated public URL.

4. **Temporary deployment URL:**
   - Challenge: The playground provides a temporary environment and URL.
   - Solution: Used the generated public URL to verify the deployed website and document the production deployment.
