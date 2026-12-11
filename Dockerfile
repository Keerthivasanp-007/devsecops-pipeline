# For more information, please refer to https://aka.ms/vscode-docker-python
FROM python:3-slim

EXPOSE 5002

# Keeps Python from generating .pyc files in the container
ENV PYTHONDONTWRITEBYTECODE=1

# Turns off buffering for easier container logging
ENV PYTHONUNBUFFERED=1

# 1. Install system dependencies (if any) and UPGRADE/REMOVE system setuptools
RUN apt-get update && \
    apt-get install -y --no-install-recommends python3-setuptools && \
    rm -rf /usr/lib/python3/dist-packages/setuptools* /usr/lib/python3/dist-packages/pkg_resources* && \
    rm -rf /var/lib/apt/lists/*

# 2. Patch the Python-level setuptools (just in case)
RUN pip install --no-cache-dir --upgrade "setuptools>=78.1.1"

# Install pip requirements
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt


WORKDIR /app
COPY . /app

# Creates a non-root user with an explicit UID and adds permission to access the /app folder
# For more info, please refer to https://aka.ms/vscode-docker-python-configure-containers
RUN adduser -u 5678 --disabled-password --gecos "" appuser && chown -R appuser /app
USER appuser

# During debugging, this entry point will be overridden. For more information, please refer to https://aka.ms/vscode-docker-python-debug
CMD ["gunicorn", "--bind", "0.0.0.0:5002", "app:app"]
