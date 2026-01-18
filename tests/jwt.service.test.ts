import { JwtService } from "../jwt.service.js";

describe("JwtService", () => {
  const jwtService = new JwtService({
    secret: "test-secret",
    expiresIn: "1h",
  });

  it("should sign and verify token", () => {
    const token = jwtService.sign({ userId: 1 });
    const decoded = jwtService.verify<{ userId: number }>(token);

    expect(decoded.userId).toBe(1);
  });

  it("should fail for invalid token", () => {
    expect(() => {
      jwtService.verify("invalid.token.here");
    }).toThrow();
  });

  it("should decode token without verification", () => {
    const token = jwtService.sign({ role: "admin" });
    const decoded = jwtService.decode<{ role: string }>(token);

    expect(decoded?.role).toBe("admin");
  });
});
