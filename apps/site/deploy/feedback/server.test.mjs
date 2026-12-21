import { describe, expect, it } from "vitest";
import {
  createFeedbackServer,
  createRateLimiter,
  sanitizeHeader,
  validatePayload,
} from "./server.mjs";

describe("sanitizeHeader", () => {
  it("strips CRLF and control characters to prevent header injection", () => {
    expect(sanitizeHeader("Hello\r\nBcc: evil@example.com\nWorld")).toBe(
      "Hello Bcc: evil@example.com World",
    );
  });
});

describe("validatePayload", () => {
  it("accepts a valid university request", () => {
    const res = validatePayload(
      {
        kind: "university",
        school: "University of Waterloo",
        lms: "Brightspace",
        sis: "PeopleSoft / Quest",
        email: "student@uwaterloo.ca",
        message: "Uses Learn + Quest.",
        startedAt: 1000,
      },
      5000,
    );
    expect(res.error).toBeUndefined();
    expect(res.data?.subject).toBe("[Hayzen University] University of Waterloo");
    expect(res.data?.replyEmail).toBe("student@uwaterloo.ca");
    expect(res.data?.body).toMatch(/LMS platform: Brightspace/);
  });

  it("flags honeypot submissions silently", () => {
    const res = validatePayload({ kind: "bug", message: "spam", website: "http://spam.invalid" });
    expect(res.honeypot).toBe(true);
  });

  it("rejects submissions faster than the minimum fill time", () => {
    const res = validatePayload({ kind: "bug", message: "too fast bot", startedAt: 4500 }, 5000);
    expect(res.error).toMatch(/take a moment/i);
  });

  it("rejects malformed email addresses", () => {
    const res = validatePayload(
      { kind: "idea", message: "Add dark mode schedule", email: "not-an-email", startedAt: 0 },
      5000,
    );
    expect(res.error).toMatch(/valid email/i);
  });
});

describe("createRateLimiter", () => {
  it("blocks after exceeding per-IP hourly limit", () => {
    const limiter = createRateLimiter({ ipMax: 2, ipWindowMs: 60_000 });
    expect(limiter.check("1.2.3.4", 1000).allowed).toBe(true);
    expect(limiter.check("1.2.3.4", 2000).allowed).toBe(true);
    const blocked = limiter.check("1.2.3.4", 3000);
    expect(blocked.allowed).toBe(false);
    expect(blocked.retryAfterSec).toBeGreaterThanOrEqual(60);
    expect(limiter.check("5.6.7.8", 3000).allowed).toBe(true);
  });
});

describe("createFeedbackServer HTTP integration", () => {
  it("delivers validated requests and enforces rate limits", async () => {
    const sent = [];
    const server = createFeedbackServer({
      limiter: createRateLimiter({ ipMax: 1, ipWindowMs: 60_000 }),
      env: {
        GMAIL_USER: "omarmgmi051@gmail.com",
        GMAIL_APP_PASSWORD: "abcd efgh ijkl mnop",
        FEEDBACK_TO: "omarmgmi051@gmail.com",
      },
      sendMail: async (mail) => {
        sent.push(mail);
        return { messageId: "<test@hayzen.ca>" };
      },
    });

    await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
    const { port } = server.address();
    const base = `http://127.0.0.1:${port}`;

    try {
      const okRes = await fetch(`${base}/api/feedback`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Origin: "https://hayzen.ca",
          "X-Real-IP": "203.0.113.9",
        },
        body: JSON.stringify({
          kind: "bug",
          subject: "Sync button froze",
          platform: "Windows",
          message: "Clicked sync twice and the progress spinner stayed up.",
          email: "student@carleton.ca",
          startedAt: Date.now() - 5000,
        }),
      });
      expect(okRes.status).toBe(200);
      expect(sent.length).toBe(1);
      expect(sent[0].subject).toBe("[Hayzen Bug] Sync button froze");
      expect(sent[0].replyTo).toBe("student@carleton.ca");

      const limited = await fetch(`${base}/api/feedback`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Origin: "https://hayzen.ca",
          "X-Real-IP": "203.0.113.9",
        },
        body: JSON.stringify({
          kind: "bug",
          message: "Second request should hit rate limit.",
          startedAt: Date.now() - 5000,
        }),
      });
      expect(limited.status).toBe(429);
    } finally {
      server.close();
    }
  });
});
