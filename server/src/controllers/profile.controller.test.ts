import {
  beforeAll,
  afterAll,
  beforeEach,
  describe,
  expect,
  it,
} from "vitest";

import request from "supertest";
import jwt from "jsonwebtoken";
import mongoose from "mongoose";
import { MongoMemoryServer } from "mongodb-memory-server";

import app from "../app.js";
import { User, UserRole } from "../models/User.js";
import { Profile } from "../models/Profile.js";
import { env } from "../config/env.js";

let mongoServer: MongoMemoryServer;

let graduateToken: string;
let secondGraduateToken: string;

let graduateId: string;
let secondGraduateId: string;

const createToken = (id: string, role: UserRole) => {
  return jwt.sign(
    { id, role },
    env.JWT_SECRET,
    { expiresIn: "1h" }
  );
};

const profilePayload = {
  headline: "Graduate Software Engineer",
  bio: "Interested in building modern web applications.",
  skills: ["React", "TypeScript", "Node.js"],
  interests: ["Software Engineering", "AI"],
  location: "London",
  linkedinUrl: "https://linkedin.com/in/test-user",
  githubUrl: "https://github.com/test-user",
  portfolioUrl: "https://example.com",
  isPublic: true,
};

describe("Profile management", () => {
  beforeAll(async () => {
    mongoServer = await MongoMemoryServer.create();
    await mongoose.connect(mongoServer.getUri());

    const graduate = await User.create({
      firstName: "Test",
      lastName: "Graduate",
      email: "graduate-profile@test.com",
      password: "Password123!",
      role: UserRole.GRADUATE,
      isVerified: true,
    });

    const secondGraduate = await User.create({
      firstName: "Second",
      lastName: "Graduate",
      email: "graduate-profile2@test.com",
      password: "Password123!",
      role: UserRole.GRADUATE,
      isVerified: true,
    });

    graduateId = graduate._id.toString();
    secondGraduateId = secondGraduate._id.toString();

    graduateToken = createToken(graduateId, UserRole.GRADUATE);
    secondGraduateToken = createToken(
      secondGraduateId,
      UserRole.GRADUATE
    );
  });

  afterAll(async () => {
    await mongoose.disconnect();
    await mongoServer.stop();
  });

  beforeEach(async () => {
    await Profile.deleteMany({});
  });

  // Tests will go here.

  it("should reject unauthenticated users from accessing their profile", async () => {
    const response = await request(app)
      .get("/api/v1/profile/me");

    expect(response.status).toBe(401);
    expect(response.body.success).toBe(false);
  });

  it("should return 404 when the authenticated user has no profile", async () => {
    const response = await request(app)
      .get("/api/v1/profile/me")
      .set("Cookie", `token=${graduateToken}`);

    expect(response.status).toBe(404);
    expect(response.body.success).toBe(false);
    expect(response.body.message).toBe("Profile not found");
  });

  it("should allow an authenticated graduate to create a profile", async () => {
    const response = await request(app)
      .post("/api/v1/profile")
      .set("Cookie", `token=${graduateToken}`)
      .send(profilePayload);

    expect(response.status).toBe(201);
    expect(response.body.success).toBe(true);

    expect(response.body.data).toMatchObject({
      userId: graduateId,
      headline: profilePayload.headline,
      bio: profilePayload.bio,
      skills: profilePayload.skills,
      interests: profilePayload.interests,
      isPublic: true,
    });

    const savedProfile = await Profile.findOne({
      userId: graduateId,
    });

    expect(savedProfile).not.toBeNull();

    const updatedUser = await User.findById(graduateId);
    expect(updatedUser?.profileCompleted).toBe(false);

    expect(response.body.data.profileCompletionPercentage).toBe(55);
    // expect(updatedUser?.profileCompleted).toBe(true);
  });

  it("should prevent a user from creating a duplicate profile", async () => {
    await Profile.create({
      ...profilePayload,
      userId: graduateId,
      profileCompletionPercentage: 80,
    });

    const response = await request(app)
      .post("/api/v1/profile")
      .set("Cookie", `token=${graduateToken}`)
      .send(profilePayload);

    expect(response.status).toBe(409);
    expect(response.body.success).toBe(false);
    expect(response.body.message).toBe("Profile already exists");

    const profiles = await Profile.find({
      userId: graduateId,
    });

    expect(profiles).toHaveLength(1);
  });

  it("should allow an authenticated graduate to update their own profile", async () => {
    await Profile.create({
      ...profilePayload,
      userId: graduateId,
      profileCompletionPercentage: 55,
    });

    const response = await request(app)
      .patch("/api/v1/profile")
      .set("Cookie", `token=${graduateToken}`)
      .send({
        headline: "Frontend Engineer | React and TypeScript",
        bio: "Building accessible and scalable web applications.",
      });

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);

    expect(response.body.data).toMatchObject({
      userId: graduateId,
      headline: "Frontend Engineer | React and TypeScript",
      bio: "Building accessible and scalable web applications.",
    });

    const updatedProfile = await Profile.findOne({
      userId: graduateId,
    });

    expect(updatedProfile?.headline).toBe(
      "Frontend Engineer | React and TypeScript"
    );

    expect(updatedProfile?.bio).toBe(
      "Building accessible and scalable web applications."
    );
  });

  it("should prevent users from viewing another user's private profile", async () => {
    await Profile.create({
      ...profilePayload,
      userId: secondGraduateId,
      isPublic: false,
    });

    const response = await request(app)
      .get(`/api/v1/profile/${secondGraduateId}`)
      .set("Cookie", `token=${graduateToken}`);

    expect(response.status).toBe(403);
    expect(response.body.success).toBe(false);
  });

  it("should allow users to view another user's public profile", async () => {
    await Profile.create({
      ...profilePayload,
      userId: secondGraduateId,
      isPublic: true,
    });

    const response = await request(app)
      .get(`/api/v1/profile/${secondGraduateId}`)
      .set("Cookie", `token=${graduateToken}`);

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);

    expect(response.body.data).toMatchObject({
      user: {
        userId: secondGraduateId,
        firstName: "Second",
        lastName: "Graduate",
        role: UserRole.GRADUATE,
      },
      profile: {
        userId: secondGraduateId,
        headline: profilePayload.headline,
        isPublic: true,
      },
      connectionId: null,
      connectionStatus: "none",
    });
  });
});