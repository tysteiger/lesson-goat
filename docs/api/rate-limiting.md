# **Rate Limiting Policy**

To ensure fair usage and protect our API infrastructure, all API requests are subject to rate limiting. This prevents abuse and ensures stability for all developers.

---

## General Limits
* 100 requests per minute per API key
* Burst limit: 20 requests per second
* Exceeding these limits will result in HTTP 429 (Too Many Requests) responses.

---

## Headers for Rate Limiting

Each response includes headers to help you understand your usage:

|Header	                | Description                                               |
|-----------------------|-----------------------------------------------------------|
|`X-RateLimit-Limit`   | Maximum number of requests allowed in the current window  |
|`X-RateLimit-Remaining`	| Number of requests left in the current window             |
|`X-RateLimit-Reset`    | Time (in seconds) until the limit resets                  |

Example:
```
X-RateLimit-Limit: 100
X-RateLimit-Remaining: 25
X-RateLimit-Reset: 45
```

---

## Handling 429 Errors

If you exceed the rate limit, you will receive a 429 Too Many Requests error.

Example Response:
```
{
  "error": "Too Many Requests",
  "message": "You have exceeded the API rate limit. Please wait before retrying."
}
```

---

## Best Practices
* Use caching to reduce duplicate requests.
* Implement exponential backoff when retrying failed requests.
* Monitor your request volume and adjust accordingly.

---

Note: Rate limits may vary for different subscription tiers or endpoints. Contact support for higher limits if needed.