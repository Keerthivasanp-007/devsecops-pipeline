FROM python:3-alpine

WORKDIR /app

ENV PYTHONDONTWRITEBYTECODE=1
ENV PYTHONUNBUFFERED=1

COPY requirements.txt .

# Install dependencies and force-upgrade setuptools
RUN pip install --no-cache-dir -r requirements.txt && \
    pip install --no-cache-dir --upgrade "setuptools>=78.1.1"

COPY . .

EXPOSE 5002

# This is the correct Alpine syntax for creating a user
RUN adduser -D -u 5678 appuser && chown -R appuser /app
USER appuser

CMD ["gunicorn", "--bind", "0.0.0.0:5002", "app:app"]