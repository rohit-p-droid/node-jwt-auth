import express from "express";
import request from "supertest";
import { JwtService } from "../jwt.service.js";
import { jwtMiddleware } from "../jwt.middleware.js";

const app = express();
const jwtService = new JwtService({ secret: "test-secret" });

app.get("/protected", jwtMiddleware(jwtService), (req, res) => {
  res.json({ success: true, user: (req as any).user });
});

describe("jwtMiddleware", () => {
  it("allows request with valid token", async () => {
    const token = jwtService.sign({ id: 123 });

    const res = await request(app)
      .get("/protected")
      .set("Authorization", `Bearer ${token}`);

    expect(res.status).toBe(200);
    expect(res.body.user.id).toBe(123);
  });

  it("rejects request without token", async () => {
    const res = await request(app).get("/protected");
    expect(res.status).toBe(401);
  });

  it("rejects request with invalid token", async () => {
    const res = await request(app)
      .get("/protected")
      .set("Authorization", "Bearer invalid.token");

    expect(res.status).toBe(401);
  });
});
