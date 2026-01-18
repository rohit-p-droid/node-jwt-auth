# node-jwt-auth

A **lightweight, production-ready JWT authentication library** for Node.js written in **TypeScript** and built on top of the popular `jsonwebtoken` package.

Designed to be:

* ✅ Simple
* ✅ Type-safe
* ✅ Framework-agnostic
* ✅ ESM-first

---

## ✨ Features

* Sign and verify JWT tokens
* Typed JWT service
* Express middleware for route protection
* Supports custom expiration and algorithms
* Tree-shakable ES Modules
* Auto-generated `.d.ts` types

---

## 📦 Installation

```bash
npm install node-jwt-auth
```

---

## 🚀 Quick Start

### 1️⃣ Create JWT Service

```ts
import { JwtService } from "node-jwt-auth";

const jwtService = new JwtService({
  secret: process.env.JWT_SECRET!,
  expiresIn: "15m",
});

const token = jwtService.sign({ userId: 1 });
```

---

### 2️⃣ Verify Token

```ts
const decoded = jwtService.verify<{ userId: number }>(token);
console.log(decoded.userId);
```

---

## 🛡 Express Middleware Usage

Protect routes easily using the built-in middleware.

```ts
import express from "express";
import { JwtService, jwtMiddleware } from "node-jwt-auth";

const app = express();

const jwtService = new JwtService({
  secret: process.env.JWT_SECRET!,
});

app.get("/profile", jwtMiddleware(jwtService), (req, res) => {
  res.json({ user: (req as any).user });
});
```

The middleware:

* Reads the `Authorization: Bearer <token>` header
* Verifies the token
* Attaches decoded payload to `req.user`

---

## 🧠 API Reference

### `JwtService`

#### Constructor

```ts
new JwtService(config: JwtConfig)
```

**Config Options**

| Option      | Type                               | Required | Description                      |
| ----------- | ---------------------------------- | -------- | -------------------------------- |
| `secret`    | `string`                           | ✅        | JWT secret key                   |
| `expiresIn` | `string \| number`                 | ❌        | Token expiration (default: `1h`) |
| `algorithm` | `HS256 \| HS384 \| HS512 \| RS256` | ❌        | Signing algorithm                |

---

#### `sign(payload, options?)`

```ts
sign(payload: object): string
```

Creates a JWT token.

---

#### `verify<T>(token)`

```ts
verify<T>(token: string): T
```

Verifies and decodes a token.
Throws error if token is invalid or expired.

---

#### `decode<T>(token)`

```ts
decode<T>(token: string): T | null
```

Decodes token **without verification**.

---

## 🧪 Testing

This library is fully testable using **Jest + ts-jest**.

```bash
npm test
```

Includes:

* Unit tests for JWT service
* Integration tests for Express middleware

---

## 🔒 Security Notes

* Never hardcode secrets
* Use environment variables
* Prefer short-lived access tokens
* Use HTTPS in production

---

## 🧩 TypeScript Support

* Written entirely in TypeScript
* Ships with `.d.ts` files
* Fully typed APIs

---

## 🗺 Roadmap

* Refresh token support
* RS256 public/private key auth
* Token revocation (Redis)
* NestJS module adapter
* Request user type augmentation

---

## 🤝 Contributing

Contributions are welcome!

```bash
git clone <repo>
npm install
npm test
```

---

## 📄 License

MIT License

---

## ⭐ Why node-jwt-auth?

Because authentication libraries should be **small, predictable, and boring** — and this one is.

---

Happy coding 🚀
