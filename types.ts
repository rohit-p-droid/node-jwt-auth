export interface JwtConfig {
  secret: string;
  expiresIn?: string | number;
  algorithm?: "HS256" | "HS384" | "HS512" | "RS256";
}

export interface JwtPayload {
  [key: string]: any;
}
