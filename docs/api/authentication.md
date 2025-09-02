# Authentication Guide

This API uses **JWT (JSON Web Token)** authentication with the `Authorization` header.  
You must include a valid token in your requests after logging in.

---

## 1. Login to Get a Token
Send a `POST` request to the `/login` endpoint with your credentials.

### Example Request
```
POST /login
Content-Type: application/json

{
  "username": "your_username",
  "password": "your_password"
}
```

### Example Response
```
{
  "token": "eyJhbGciOiJIUzI1NiIsInR..."
}
```
## 2. Use the Token in Requests

Include the token in the `Authorization` header with the prefix `Bearer`.

Example
```GET /products
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR...
```

---

## 3. Token Expiration
* Tokens have an expiration time (e.g., 1 hour).
* After expiration, you must log in again to get a new token.

---

## 4. Error Codes
* 401 Unauthorized → Missing or invalid token.
* 403 Forbidden → Token is valid but you don’t have permission.
* 419 Expired Token → Token has expired, log in again.

--- 

## 5. Example (with cURL)
```
curl -X GET "http://localhost:8080/products" \
     -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR..."
```
---
