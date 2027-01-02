
import { beforeAll, afterAll, beforeEach, describe, expect, it } from "vitest";
import request from "supertest";
import jwt from "jsonwebtoken";
import mongoose from "mongoose";
import { MongoMemoryServer } from "mongodb-memory-server";

import app from "../app.js";
import { User, UserRole } from "../models/User.js";
import {
  Opportunity,
  type IOpportunity,
} from "../models/Opportunity.js";
import { env } from "../config/env.js";

let mongoServer: MongoMemoryServer;

let graduateToken: string;
let recruiterToken: string;
let secondRecruiterToken: string;

let graduateId: string;
let recruiterId: string;
let secondRecruiterId: string;

const createToken = (id: string, role: UserRole) => {
  return jwt.sign(
    { id, role },
    env.JWT_SECRET,
    { expiresIn: "1h" }
  );
};



const opportunityPayload: Omit<IOpportunity, "createdBy"> = {
  title: "Graduate Software Engineer",
  companyName: "Orbit Technologies",
  description: "A graduate software engineering opportunity.",
  type: "graduate_job",
  industry: "Technology",
  location: "London",
  workMode: "hybrid",
  experienceLevel: "Entry level",
  applicationUrl: "https://example.com/apply",
  requiredSkills: ["TypeScript", "React"],
  preferredSkills: ["Node.js"],
  status: "published",
};


describe("Opportunity access control", () => {
  beforeAll(async () => {
    mongoServer = await MongoMemoryServer.create();

    await mongoose.connect(mongoServer.getUri());

    const graduate = await User.create({
      firstName: "Test",
      lastName: "Graduate",
      email: "graduate@test.com",
      password: "Password123!",
      role: UserRole.GRADUATE,
      isVerified: true,
    });

    const recruiter = await User.create({
      firstName: "Test",
      lastName: "Recruiter",
      email: "recruiter@test.com",
      password: "Password123!",
      role: UserRole.RECRUITER,
      isVerified: true,
    });

    const secondRecruiter = await User.create({
      firstName: "Second",
      lastName: "Recruiter",
      email: "recruiter2@test.com",
      password: "Password123!",
      role: UserRole.RECRUITER,
      isVerified: true,
    });

    graduateId = graduate._id.toString();
    recruiterId = recruiter._id.toString();
    secondRecruiterId = secondRecruiter._id.toString();

    graduateToken = createToken(graduateId, UserRole.GRADUATE);
    recruiterToken = createToken(recruiterId, UserRole.RECRUITER);
    secondRecruiterToken = createToken(
      secondRecruiterId,
      UserRole.RECRUITER
    );
  });

  afterAll(async () => {
    await mongoose.disconnect();
    await mongoServer.stop();
  });

  beforeEach(async () => {
    await Opportunity.deleteMany({});
  });

  // Tests will go here.
  it("should reject unauthenticated users from accessing opportunities", async () => {
    const response = await request(app)
      .post("/api/v1/opportunities")
      .send(opportunityPayload);

    expect(response.status).toBe(401);
  });

  it("should prevent graduates from creating opportunities", async () => {
    const response = await request(app)
      .post("/api/v1/opportunities")
      .set("Cookie", `token=${graduateToken}`)
      .send(opportunityPayload);

    expect(response.status).toBe(403);
  });

  it("should prevent graduates from accessing their own recruiter listings", async () => {
    const response = await request(app)
      .get("/api/v1/opportunities/mine")
      .set("Cookie", `token=${graduateToken}`);

    expect(response.status).toBe(403);
  });

  it("should prevent graduates from updating opportunities", async () => {
    const opportunity = await Opportunity.create({
      ...opportunityPayload,
      createdBy: recruiterId,
    });

    const response = await request(app)
      .patch(`/api/v1/opportunities/${opportunity._id}`)
      .set("Cookie", `token=${graduateToken}`)
      .send({
        title: "Updated Graduate Software Engineer",
      });

    expect(response.status).toBe(403);
  });

  it("should prevent graduates from deleting opportunities", async () => {
    const opportunity = await Opportunity.create({
      ...opportunityPayload,
      createdBy: recruiterId,
    });

    const response = await request(app)
      .delete(`/api/v1/opportunities/${opportunity._id}`)
      .set("Cookie", `token=${graduateToken}`);

    expect(response.status).toBe(403);
  });

  it("should prevent recruiters from updating another recruiter's opportunity", async () => {
    const opportunity = await Opportunity.create({
      ...opportunityPayload,
      createdBy: recruiterId,
    });

    const response = await request(app)
      .patch(`/api/v1/opportunities/${opportunity._id}`)
      .set("Cookie", `token=${secondRecruiterToken}`)
      .send({
        title: "Unauthorised Update",
      });

    expect(response.status).toBe(404);

    const unchangedOpportunity = await Opportunity.findById(
      opportunity._id
    );

    expect(unchangedOpportunity?.title).toBe(
      opportunityPayload.title
    );
  });

  it("should prevent recruiters from deleting another recruiter's opportunity", async () => {
    const opportunity = await Opportunity.create({
      ...opportunityPayload,
      createdBy: recruiterId,
    });

    const response = await request(app)
      .delete(`/api/v1/opportunities/${opportunity._id}`)
      .set("Cookie", `token=${secondRecruiterToken}`);

    expect(response.status).toBe(404);

    const existingOpportunity = await Opportunity.findById(
      opportunity._id
    );

    expect(existingOpportunity).not.toBeNull();
  });

  it("should allow recruiters to create opportunities", async () => {
    const response = await request(app)
      .post("/api/v1/opportunities")
      .set("Cookie", `token=${recruiterToken}`)
      .send(opportunityPayload);

    expect(response.status).toBe(201);

    expect(response.body.success).toBe(true);

    const createdOpportunity = await Opportunity.findOne({
      title: opportunityPayload.title,
    });

    expect(createdOpportunity).not.toBeNull();

    expect(createdOpportunity?.createdBy.toString()).toBe(recruiterId);
  });

  it("should allow recruiters to update their own opportunities", async () => {
    const opportunity = await Opportunity.create({
      ...opportunityPayload,
      createdBy: recruiterId,
    });

    const response = await request(app)
      .patch(`/api/v1/opportunities/${opportunity._id}`)
      .set("Cookie", `token=${recruiterToken}`)
      .send({
        title: "Updated Graduate Software Engineer",
      });

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);

    const updatedOpportunity = await Opportunity.findById(
      opportunity._id
    );

    expect(updatedOpportunity?.title).toBe(
      "Updated Graduate Software Engineer"
    );
  });

  it("should allow recruiters to delete their own opportunities", async () => {
    const opportunity = await Opportunity.create({
      ...opportunityPayload,
      createdBy: recruiterId,
    });

    const response = await request(app)
      .delete(`/api/v1/opportunities/${opportunity._id}`)
      .set("Cookie", `token=${recruiterToken}`);

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);

    const deletedOpportunity = await Opportunity.findById(
      opportunity._id
    );

    expect(deletedOpportunity).toBeNull();
  });

  it("should allow authenticated graduates to browse published opportunities", async () => {
    await Opportunity.create({
      ...opportunityPayload,
      createdBy: recruiterId,
    });

    const response = await request(app)
      .get("/api/v1/opportunities")
      .set("Cookie", `token=${graduateToken}`);

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.data).toHaveLength(1);
  });

  it("should exclude draft and expired opportunities from public discovery", async () => {
    await Opportunity.create([
      {
        ...opportunityPayload,
        title: "Published Opportunity",
        status: "published",
        applicationDeadline: new Date(
          Date.now() + 7 * 24 * 60 * 60 * 1000
        ),
        createdBy: recruiterId,
      },
      {
        ...opportunityPayload,
        title: "Draft Opportunity",
        status: "draft",
        createdBy: recruiterId,
      },
      {
        ...opportunityPayload,
        title: "Expired Opportunity",
        status: "published",
        applicationDeadline: new Date(
          Date.now() - 24 * 60 * 60 * 1000
        ),
        createdBy: recruiterId,
      },
    ]);

    const response = await request(app)
      .get("/api/v1/opportunities")
      .set("Cookie", `token=${graduateToken}`);

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.data).toHaveLength(1);
    expect(response.body.data[0].title).toBe(
      "Published Opportunity"
    );
  });

  it("should paginate published opportunities correctly", async () => {
    const opportunities = Array.from({ length: 12 }, (_, index) => ({
      ...opportunityPayload,
      title: `Graduate Developer ${index + 1}`,
      createdBy: recruiterId,
    }));

    await Opportunity.create(opportunities);

    const response = await request(app)
      .get("/api/v1/opportunities?page=1&limit=5")
      .set("Cookie", `token=${graduateToken}`);

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);

    expect(response.body.data).toHaveLength(5);

    expect(response.body.pagination).toMatchObject({
      currentPage: 1,
      limit: 5,
      totalOpportunities: 12,
      totalPages: 3,
      hasNextPage: true,
      hasPreviousPage: false,
    });
  });

  it("should return opportunities matching the search query", async () => {
    await Opportunity.create([
      {
        ...opportunityPayload,
        title: "Graduate Frontend Developer",
        createdBy: recruiterId,
      },
      {
        ...opportunityPayload,
        title: "Graduate Data Analyst",
        createdBy: recruiterId,
      },
      {
        ...opportunityPayload,
        title: "Junior Backend Engineer",
        createdBy: recruiterId,
      },
    ]);

    const response = await request(app)
      .get("/api/v1/opportunities?search=Frontend")
      .set("Cookie", `token=${graduateToken}`);

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);

    expect(response.body.data).toHaveLength(1);
    expect(response.body.data[0].title).toBe(
      "Graduate Frontend Developer"
    );
  });

  it("should filter published opportunities by industry", async () => {
    await Opportunity.create([
      {
        ...opportunityPayload,
        title: "Graduate Software Engineer",
        industry: "Technology",
        createdBy: recruiterId,
      },
      {
        ...opportunityPayload,
        title: "Graduate Healthcare Analyst",
        industry: "Healthcare",
        createdBy: recruiterId,
      },
    ]);

    const response = await request(app)
      .get("/api/v1/opportunities?industry=Technology")
      .set("Cookie", `token=${graduateToken}`);

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.data).toHaveLength(1);
    expect(response.body.data[0].industry).toBe("Technology");
  });
});
