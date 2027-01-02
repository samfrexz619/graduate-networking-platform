
import { beforeAll, afterAll, beforeEach, describe, expect, it, vi } from "vitest";
import request from "supertest";
import mongoose from "mongoose";
import { MongoMemoryServer } from "mongodb-memory-server";
import jwt from "jsonwebtoken";
import { env } from "../config/env.js";

import app from "../app.js";
import { User, UserRole } from "../models/User.js";


const { sendEmailMock } = vi.hoisted(() => ({
  sendEmailMock: vi.fn(),
}));

vi.mock("../services/email.service.js", () => ({
  sendEmail: sendEmailMock,
}));


let mongoServer: MongoMemoryServer;


beforeAll(async () => {
  process.env.JWT_SECRET = "test-secret-key";
  process.env.CLIENT_URL = "http://localhost:3000";

  mongoServer = await MongoMemoryServer.create();

  await mongoose.connect(mongoServer.getUri());
});

afterAll(async () => {
  await mongoose.disconnect();
  await mongoServer.stop();
});

describe("POST /api/v1/auth/register", () => {

  beforeEach(async () => {
    await User.deleteMany({});
    sendEmailMock.mockReset();
    sendEmailMock.mockResolvedValue({});
  });

  const validUser = {
    firstName: "John",
    lastName: "Doe",
    email: "john@example.com",
    password: "Password123",
    role: UserRole.GRADUATE,
  };

  it("should register a user successfully", async () => {
    const response = await request(app)
      .post("/api/v1/auth/register")
      .send(validUser);

    expect(response.status).toBe(201);
    expect(response.body.success).toBe(true);
    expect(response.body.data.email).toBe(validUser.email);
    expect(response.body.data.role).toBe(UserRole.GRADUATE);

    const savedUser = await User.findOne({
      email: validUser.email,
    });

    expect(savedUser).not.toBeNull();
    expect(savedUser?.isVerified).toBe(false);
    expect(savedUser?.verificationToken).toBeTruthy();

    // Password must be hashed, not stored as plain text.
    expect(savedUser?.password).not.toBe(validUser.password);

    expect(sendEmailMock).toHaveBeenCalledOnce();
  });

  it("should reject registration when required fields are missing", async () => {
    const response = await request(app)
      .post("/api/v1/auth/register")
      .send({
        firstName: "John",
        email: "john@example.com",
      });

    expect(response.status).toBe(400);
    expect(response.body.message).toBe("All fields are required");

    expect(await User.countDocuments()).toBe(0);
    expect(sendEmailMock).not.toHaveBeenCalled();
  });

  it("should reject passwords shorter than 8 characters", async () => {
    const response = await request(app)
      .post("/api/v1/auth/register")
      .send({
        ...validUser,
        password: "short",
      });

    expect(response.status).toBe(400);
    expect(response.body.message).toBe(
      "Password must be at least 8 characters long"
    );

    expect(await User.countDocuments()).toBe(0);
  });

  it("should reject an invalid user role", async () => {
    const response = await request(app)
      .post("/api/v1/auth/register")
      .send({
        ...validUser,
        role: "administrator",
      });

    expect(response.status).toBe(400);
    expect(response.body.message).toBe("Invalid user role");

    expect(await User.countDocuments()).toBe(0);
  });

  it("should reject duplicate email addresses", async () => {
    await User.create(validUser);

    const response = await request(app)
      .post("/api/v1/auth/register")
      .send(validUser);

    expect(response.status).toBe(409);
    expect(response.body.message).toBe(
      "User with this email already exists"
    );

    expect(await User.countDocuments()).toBe(1);
    expect(sendEmailMock).not.toHaveBeenCalled();
  });

  it("should store email addresses in lowercase", async () => {
    const response = await request(app)
      .post("/api/v1/auth/register")
      .send({
        ...validUser,
        email: "JOHN@EXAMPLE.COM",
      });

    expect(response.status).toBe(201);

    const savedUser = await User.findOne({
      email: "john@example.com",
    });

    expect(savedUser?.email).toBe("john@example.com");
  });
});

describe("POST /api/v1/auth/login", () => {
  const verifiedUser = {
    firstName: "John",
    lastName: "Doe",
    email: "john@example.com",
    password: "Password123",
    role: UserRole.GRADUATE,
    isVerified: true,
  };

  beforeEach(async () => {
    await User.deleteMany({});
  });

  it("should log in successfully with valid credentials", async () => {
    await User.create(verifiedUser);

    const response = await request(app)
      .post("/api/v1/auth/login")
      .send({
        email: verifiedUser.email,
        password: verifiedUser.password,
      });

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.message).toBe("Login successful");
    expect(response.body.data.email).toBe(verifiedUser.email);

    const cookies = response.headers["set-cookie"];

    if (!Array.isArray(cookies)) {
      throw new Error("Expected set-cookie header to be an array");
    }
    expect(cookies).toBeDefined();
    expect(cookies.join(";")).toContain("token=");
    expect(cookies.join(";")).toContain("HttpOnly");
    expect(cookies.join(";")).toContain("SameSite=Strict");
  });

  it("should reject login when email is not registered", async () => {
    const response = await request(app)
      .post("/api/v1/auth/login")
      .send({
        email: "unknown@example.com",
        password: "Password123",
      });

    expect(response.status).toBe(401);
    expect(response.body.message).toBe("Invalid credentials");
  });

  it("should reject login when the password is incorrect", async () => {
    await User.create(verifiedUser);

    const response = await request(app)
      .post("/api/v1/auth/login")
      .send({
        email: verifiedUser.email,
        password: "WrongPassword123",
      });

    expect(response.status).toBe(401);
    expect(response.body.message).toBe("Invalid credentials");
  });

  it("should reject login when the email has not been verified", async () => {
    await User.create({
      ...verifiedUser,
      isVerified: false,
    });

    const response = await request(app)
      .post("/api/v1/auth/login")
      .send({
        email: verifiedUser.email,
        password: verifiedUser.password,
      });

    expect(response.status).toBe(403);
    expect(response.body.message).toBe(
      "Please verify your email address"
    );
  });

  it("should reject login when email or password is missing", async () => {
    const response = await request(app)
      .post("/api/v1/auth/login")
      .send({
        email: verifiedUser.email,
      });

    expect(response.status).toBe(400);
    expect(response.body.message).toBe(
      "Email and password are required!"
    );
  });

  it("should reject a non-boolean rememberMe value", async () => {
    const response = await request(app)
      .post("/api/v1/auth/login")
      .send({
        email: verifiedUser.email,
        password: verifiedUser.password,
        rememberMe: "yes",
      });

    expect(response.status).toBe(400);
    expect(response.body.message).toBe(
      "rememberMe must be a boolean value"
    );
  });

  it("should set a seven-day cookie when rememberMe is enabled", async () => {
    await User.create(verifiedUser);

    const response = await request(app)
      .post("/api/v1/auth/login")
      .send({
        email: verifiedUser.email,
        password: verifiedUser.password,
        rememberMe: true,
      });

    expect(response.status).toBe(200);

    const cookies = response.headers["set-cookie"];
    if (!Array.isArray(cookies)) {
      throw new Error("Expected set-cookie header to be an array");
    }
    const tokenCookie = cookies.find((cookie: string) =>
      cookie.startsWith("token=")
    );

    expect(tokenCookie).toContain("Max-Age=604800");
    expect(tokenCookie).toContain("HttpOnly");
  });

  it("should not set a persistent cookie when rememberMe is disabled", async () => {
    await User.create(verifiedUser);

    const response = await request(app)
      .post("/api/v1/auth/login")
      .send({
        email: verifiedUser.email,
        password: verifiedUser.password,
        rememberMe: false,
      });

    expect(response.status).toBe(200);

    const cookies = response.headers["set-cookie"];
    if (!Array.isArray(cookies)) {
      throw new Error("Expected set-cookie header to be an array");
    }
    const tokenCookie = cookies.find((cookie: string) =>
      cookie.startsWith("token=")
    );

    expect(tokenCookie).toBeDefined();
    expect(tokenCookie).not.toContain("Max-Age=");
    expect(tokenCookie).toContain("HttpOnly");
  });
});


describe("Authentication middleware and protected routes", () => {
  const verifiedUser = {
    firstName: "John",
    lastName: "Doe",
    email: "john@example.com",
    password: "Password123",
    role: UserRole.GRADUATE,
    isVerified: true,
  };

  beforeEach(async () => {
    await User.deleteMany({});
  });

  // Obtain a genuine authentication cookie through the login endpoint.
  const loginAndGetCookie = async () => {
    await User.create(verifiedUser);

    const response = await request(app)
      .post("/api/v1/auth/login")
      .send({
        email: verifiedUser.email,
        password: verifiedUser.password,
      });

    if (response.status !== 200) {
      throw new Error("Could not authenticate test user");
    }

    return response.headers["set-cookie"];
  };

  it("should reject access to /me without an authentication cookie", async () => {
    const response = await request(app)
      .get("/api/v1/auth/me");

    expect(response.status).toBe(401);
    expect(response.body.success).toBe(false);
    expect(response.body.message).toBe("Not authenticated");
  });

  it("should reject access to /me with an invalid token", async () => {
    const response = await request(app)
      .get("/api/v1/auth/me")
      .set("Cookie", ["token=invalid-token"]);

    expect(response.status).toBe(401);
    expect(response.body.success).toBe(false);
    expect(response.body.message).toBe("Invalid token");
  });

  it("should return the authenticated user's details with a valid cookie", async () => {
    const cookies = await loginAndGetCookie();

    if (!Array.isArray(cookies)) {
      throw new Error("Expected set-cookie header to be an array");
    }

    const response = await request(app)
      .get("/api/v1/auth/me")
      .set("Cookie", cookies);

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.data.email).toBe(verifiedUser.email);
    expect(response.body.data.firstName).toBe(verifiedUser.firstName);
    expect(response.body.data.role).toBe(verifiedUser.role);

    // Sensitive password data must not be returned.
    expect(response.body.data.password).toBeUndefined();
  });

  it("should reject an expired authentication token", async () => {
    const user = await User.create(verifiedUser);

    const expiredToken = jwt.sign(
      {
        id: user._id.toString(),
        role: user.role,
      },
      env.JWT_SECRET,
      {
        expiresIn: -1,
      }
    );

    const response = await request(app)
      .get("/api/v1/auth/me")
      .set("Cookie", [`token=${expiredToken}`]);

    expect(response.status).toBe(401);
    expect(response.body.message).toBe("Invalid token");
  });

  it("should return 404 when the authenticated user no longer exists", async () => {
    const cookies = await loginAndGetCookie();

    if (!Array.isArray(cookies)) {
      throw new Error("Expected set-cookie header to be an array");
    }

    await User.deleteMany({
      email: verifiedUser.email,
    });

    const response = await request(app)
      .get("/api/v1/auth/me")
      .set("Cookie", cookies);

    expect(response.status).toBe(404);
    expect(response.body.message).toBe("User not found");
  });
});

describe("POST /api/v1/auth/logout", () => {
  it("should successfully log out and clear the authentication cookie", async () => {
    const response = await request(app)
      .post("/api/v1/auth/logout")
      .set("Cookie", ["token=some-existing-token"]);

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.message).toBe("Logged out successfully");

    const cookies = response.headers["set-cookie"];

    expect(cookies).toBeDefined();

    if (!Array.isArray(cookies)) {
      throw new Error("Expected set-cookie header to be an array");
    }

    const clearedCookie = cookies.find((cookie: string) =>
      cookie.startsWith("token=")
    );

    expect(clearedCookie).toBeDefined();
    expect(clearedCookie).toContain("HttpOnly");
    expect(clearedCookie).toContain("SameSite=Strict");
    expect(clearedCookie).toMatch(/Expires=Thu, 01 Jan 1970 00:00:00 GMT/i);
  });
});


describe("Email verification", () => {
  beforeEach(async () => {
    await User.deleteMany({});
    sendEmailMock.mockReset();
    sendEmailMock.mockResolvedValue({});
  });

  const verificationUser = {
    firstName: "John",
    lastName: "Doe",
    email: "john@example.com",
    password: "Password123",
    role: UserRole.GRADUATE,
    isVerified: false,
  };

  it("should verify an account using a valid token", async () => {
    await User.create({
      ...verificationUser,
      verificationToken: "valid-verification-token",
      verificationTokenExpires: new Date(Date.now() + 60_000),
    });

    const response = await request(app)
      .get("/api/v1/auth/verify-email/valid-verification-token");

    expect(response.status).toBe(200);
    expect(response.body.message).toBe("Email verified successfully");

    const user = await User.findOne({ email: verificationUser.email });

    expect(user?.isVerified).toBe(true);
    expect(user?.verificationToken).toBeUndefined();
    expect(user?.verificationTokenExpires).toBeUndefined();
  });

  it("should reject an invalid verification token", async () => {
    const response = await request(app)
      .get("/api/v1/auth/verify-email/invalid-token");

    expect(response.status).toBe(400);
    expect(response.body.message).toBe(
      "Invalid or expired verification token"
    );
  });

  it("should reject an expired verification token", async () => {
    await User.create({
      ...verificationUser,
      verificationToken: "expired-verification-token",
      verificationTokenExpires: new Date(Date.now() - 60_000),
    });

    const response = await request(app)
      .get("/api/v1/auth/verify-email/expired-verification-token");

    expect(response.status).toBe(400);
    expect(response.body.message).toBe(
      "Invalid or expired verification token"
    );

    const user = await User.findOne({ email: verificationUser.email });
    expect(user?.isVerified).toBe(false);
  });

  it("should return a generic response when resending verification for an unknown email", async () => {
    const response = await request(app)
      .post("/api/v1/auth/resend-verification")
      .send({ email: "unknown@example.com" });

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(sendEmailMock).not.toHaveBeenCalled();
  });

  it("should resend verification email for an unverified account", async () => {
    await User.create(verificationUser);

    const response = await request(app)
      .post("/api/v1/auth/resend-verification")
      .send({ email: verificationUser.email });

    expect(response.status).toBe(200);
    expect(sendEmailMock).toHaveBeenCalledOnce();

    const user = await User.findOne({ email: verificationUser.email });

    expect(user?.verificationToken).toBeTruthy();
    expect(user?.verificationTokenExpires?.getTime()).toBeGreaterThan(
      Date.now()
    );
    expect(user?.verificationEmailLastSentAt).toBeTruthy();
  });

  it("should enforce the verification email resend cooldown", async () => {
    await User.create({
      ...verificationUser,
      verificationToken: "existing-token",
      verificationTokenExpires: new Date(Date.now() + 60_000),
      verificationEmailLastSentAt: new Date(),
    });

    const response = await request(app)
      .post("/api/v1/auth/resend-verification")
      .send({ email: verificationUser.email });

    expect(response.status).toBe(429);
    expect(response.body.success).toBe(false);
    expect(sendEmailMock).not.toHaveBeenCalled();
  });
});


describe("Password reset", () => {
  beforeEach(async () => {
    await User.deleteMany({});
    sendEmailMock.mockReset();
    sendEmailMock.mockResolvedValue({});
  });

  const resetUser = {
    firstName: "John",
    lastName: "Doe",
    email: "john@example.com",
    password: "Password123",
    role: UserRole.GRADUATE,
    isVerified: true,
  };

  it("should request a password reset successfully", async () => {
    await User.create(resetUser);

    const response = await request(app)
      .post("/api/v1/auth/forgot-password")
      .send({ email: resetUser.email });

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(sendEmailMock).toHaveBeenCalledOnce();

    const user = await User.findOne({ email: resetUser.email });

    expect(user?.passwordResetToken).toBeTruthy();
    expect(user?.passwordResetExpires?.getTime()).toBeGreaterThan(
      Date.now()
    );
  });

  it("should return a generic response for an unknown email", async () => {
    const response = await request(app)
      .post("/api/v1/auth/forgot-password")
      .send({ email: "unknown@example.com" });

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(sendEmailMock).not.toHaveBeenCalled();
  });

  it("should reject a password reset request without an email", async () => {
    const response = await request(app)
      .post("/api/v1/auth/forgot-password")
      .send({});

    expect(response.status).toBe(400);
    expect(response.body.message).toBe("Email is required");
  });

  it("should reset the password using a valid token", async () => {
    await User.create({
      ...resetUser,
      passwordResetToken: "valid-reset-token",
      passwordResetExpires: new Date(Date.now() + 60_000),
    });

    const response = await request(app)
      .post("/api/v1/auth/reset-password/valid-reset-token")
      .send({ password: "NewPassword123" });

    expect(response.status).toBe(200);
    expect(response.body.message).toBe("Password reset successfully");

    const user = await User.findOne({ email: resetUser.email });

    expect(user?.passwordResetToken).toBeUndefined();
    expect(user?.passwordResetExpires).toBeUndefined();
    expect(await user!.comparePassword("NewPassword123")).toBe(true);
    expect(await user!.comparePassword(resetUser.password)).toBe(false);
  });

  it("should reject an invalid password reset token", async () => {
    const response = await request(app)
      .post("/api/v1/auth/reset-password/invalid-token")
      .send({ password: "NewPassword123" });

    expect(response.status).toBe(400);
    expect(response.body.message).toBe(
      "Invalid or expired reset token"
    );
  });

  it("should reject an expired password reset token", async () => {
    await User.create({
      ...resetUser,
      passwordResetToken: "expired-reset-token",
      passwordResetExpires: new Date(Date.now() - 60_000),
    });

    const response = await request(app)
      .post("/api/v1/auth/reset-password/expired-reset-token")
      .send({ password: "NewPassword123" });

    expect(response.status).toBe(400);
    expect(response.body.message).toBe(
      "Invalid or expired reset token"
    );
  });

  it("should reject a password shorter than 8 characters", async () => {
    await User.create({
      ...resetUser,
      passwordResetToken: "valid-reset-token",
      passwordResetExpires: new Date(Date.now() + 60_000),
    });

    const response = await request(app)
      .post("/api/v1/auth/reset-password/valid-reset-token")
      .send({ password: "short" });

    expect(response.status).toBe(400);
    expect(response.body.message).toBe(
      "Password must be at least 8 characters long"
    );
  });

  it("should reject a reset request without a password", async () => {
    const response = await request(app)
      .post("/api/v1/auth/reset-password/valid-reset-token")
      .send({});

    expect(response.status).toBe(400);
    expect(response.body.message).toBe("Password is required");
  });

  it("should prevent reuse of a password reset token", async () => {
    await User.create({
      ...resetUser,
      passwordResetToken: "one-time-reset-token",
      passwordResetExpires: new Date(Date.now() + 60_000),
    });

    await request(app)
      .post("/api/v1/auth/reset-password/one-time-reset-token")
      .send({ password: "NewPassword123" });

    const secondResponse = await request(app)
      .post("/api/v1/auth/reset-password/one-time-reset-token")
      .send({ password: "AnotherPassword123" });

    expect(secondResponse.status).toBe(400);
    expect(secondResponse.body.message).toBe(
      "Invalid or expired reset token"
    );
  });
});


