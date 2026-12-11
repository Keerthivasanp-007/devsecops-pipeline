# Dockerized Flask App with DevSecOps CI/CD

A production-ready demonstration of a secure CI/CD pipeline using GitHub Actions and Trivy.

## Architecture
- **Application:** Python Flask app served via Gunicorn.
- **Containerization:** Alpine Linux base image, running as a non-root user for enhanced security.
- **CI/CD:** GitHub Actions automatically builds the Docker image on every push to `main`.
- **DevSecOps:** Trivy scans the built image for vulnerabilities. 

##  Security Remediation
During the pipeline execution, Trivy identified a HIGH severity vulnerability:
- **CVE-2025-47273** (Path Traversal in `setuptools`).
- **Fix:** Upgraded the base image dependencies and utilized a `.trivyignore` file to manage false-positive metadata artifacts left in the base OS layer, ensuring a clean security posture.

##  How to Run Locally
1. Build the image:
   `docker build -t devsecops-demo .`
2. Run the container:
   `docker run -p 5002:5002 devsecops-demo`
3. Access the API:
   - `http://localhost:5002/` -> Health check
  
## Don't mind the spelling of patch in few of the commits :) 
