import jwt, { type SignOptions } from "jsonwebtoken";
import { type JwtConfig, type JwtPayload } from "./types.js";

export class JwtService {
  private secret: string;
  private expiresIn: string | number;
  private algorithm: JwtConfig["algorithm"];

  constructor(config: JwtConfig) {
    if (!config.secret) {
      throw new Error("JWT secret is required");
    }

    this.secret = config.secret;
    this.expiresIn = config.expiresIn ?? "1h";
    this.algorithm = config.algorithm ?? "HS256";
  }

  sign(payload: JwtPayload, options?: SignOptions): string {
    return jwt.sign(payload, this.secret, {
      ...options,
      expiresIn: options?.expiresIn ?? this.expiresIn,
      algorithm: this.algorithm,
    } as SignOptions);
  }

  verify<T = JwtPayload>(token: string): T {
    return jwt.verify(token, this.secret, {
      algorithms: [this.algorithm!],
    }) as T;
  }

  decode<T = JwtPayload>(token: string): T | null {
    return jwt.decode(token) as T | null;
  }
}
