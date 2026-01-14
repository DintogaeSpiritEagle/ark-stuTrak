FROM python:3.11-slim

WORKDIR /app

# Install system dependencies needed for PostgreSQL (psycopg2)
RUN apt-get update && apt-get install -y libpq-dev gcc && rm -rf /var/lib/apt/lists/*

# Copy requirements from the current directory (backend/) to /app/
COPY requirements.txt .

# Install the libraries
RUN pip install --no-cache-dir -r requirements.txt

# Copy all files from backend/ into /app/ (this includes main.py)
COPY . .

# Ensure logs show up in real-time
ENV PYTHONUNBUFFERED=1

# Use 'python -m uvicorn' to avoid the "command not found" error
# And reference 'main:app' because main.py is in the root of /app
CMD ["python", "-m", "uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000", "--log-level", "debug"]