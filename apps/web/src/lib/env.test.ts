import { describe, expect, it } from "vitest";
import { parseEnv } from "./env";

describe("parseEnv", () => {
  it("falls back to localhost in development when app URL is omitted", () => {
    const parsed = parseEnv({ NODE_ENV: "development" });

    expect(parsed).toEqual({
      NODE_ENV: "development",
      NEXT_PUBLIC_APP_URL: "http://localhost:3000",
    });
  });

  it("accepts a valid production app URL", () => {
    const parsed = parseEnv({
      NODE_ENV: "production",
      NEXT_PUBLIC_APP_URL: "https://gateflow.example.com",
    });

    expect(parsed.NEXT_PUBLIC_APP_URL).toBe("https://gateflow.example.com");
  });

  it("throws when NEXT_PUBLIC_APP_URL is missing in production", () => {
    expect(() => parseEnv({ NODE_ENV: "production" })).toThrow(
      "NEXT_PUBLIC_APP_URL is required in production",
    );
  });

  it("throws when NEXT_PUBLIC_APP_URL is not a valid URL", () => {
    expect(() =>
      parseEnv({
        NODE_ENV: "development",
        NEXT_PUBLIC_APP_URL: "not-a-url",
      }),
    ).toThrow("Invalid environment variables");
  });
});
