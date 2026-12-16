import datetime
import os
import jwt
from flask import Flask, jsonify, make_response, request
from flask_cors import CORS
from functools import wraps
from dotenv import load_dotenv
load_dotenv()

app = Flask(__name__)

# Only allow requests from your Next.js frontend, and allow cookies
CORS(app, origins=["http://localhost:3000"], supports_credentials=True)

# Secret key used to sign JWTs (use an env var in production)
JWT_SECRET = os.environ.get("JWT_SECRET", "dev-only-fallback-must-be-at-least-32-chars")
JWT_ALGO = "HS256"

# Demo accounts (one admin, one regular user for RBAC later)
USERS = {
    "admin@demo.com": {"password": "admin123", "role": "admin"},
    "user@demo.com": {"password": "user123", "role": "user"},
}


@app.route("/")
def home():
    return {"status": "running", "service": "devsecops-demo"}


@app.route("/health")
def health():
    return {"status": "healthy"}


@app.route("/api/login", methods=["POST"])
def login():
    data = request.get_json(silent=True) or {}
    email = data.get("email", "").strip().lower()
    password = data.get("password", "")

    user = USERS.get(email)
    if not user or user["password"] != password:
        return jsonify({"error": "Invalid email or password"}), 401

    now = datetime.datetime.now(datetime.timezone.utc)
    payload = {
        "sub": email,
        "role": user["role"],
        "exp": now + datetime.timedelta(minutes=15),
    }
    token = jwt.encode(payload, JWT_SECRET, algorithm=JWT_ALGO)

    res = make_response(
        jsonify({"message": "Logged in", "user": {"email": email, "role": user["role"]}})
    )
    res.set_cookie(
        "access_token",
        value=token,
        httponly=True,
        samesite="Lax",
        secure=False,  # False for local HTTP; True in production HTTPS
        path="/",
    )
    return res, 200
def require_auth(required_role=None):
    def decorator(fn):
        @wraps(fn)
        def wrapper(*args, **kwargs):
            token = request.cookies.get("access_token")
            if not token:
                return jsonify({"error": "Not authenticated"}), 401

            try:
                payload = jwt.decode(token, JWT_SECRET, algorithms=[JWT_ALGO])
            except jwt.ExpiredSignatureError:
                return jsonify({"error": "Token expired"}), 401
            except jwt.InvalidTokenError:
                return jsonify({"error": "Invalid token"}), 401

            if required_role and payload.get("role") != required_role:
                return jsonify({"error": "Forbidden: admin role required"}), 403

            request.user = payload
            return fn(*args, **kwargs)
        return wrapper
    return decorator


@app.route("/api/me", methods=["GET"])
@require_auth()
def me():
    return jsonify({
        "email": request.user["sub"],
        "role": request.user["role"],
    }), 200


@app.route("/api/admin", methods=["GET"])
@require_auth(required_role="admin")
def admin_only():
    return jsonify({
        "message": "Admin access granted: pipeline controls unlocked."
    }), 200


@app.route("/api/logout", methods=["POST"])
def logout():
    res = make_response(jsonify({"message": "Logged out"}))
    res.delete_cookie("access_token", path="/", samesite="Lax")
    return res, 200


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5002, debug=True)
