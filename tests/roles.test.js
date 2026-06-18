const request = require("supertest");
const app = require("../index");

describe("GET /api/roles", () => {
  it("returns status 200", async () => {
    const res = await request(app).get("/api/roles");
    expect(res.status).toBe(200);
  });

  it("has success: true", async () => {
    const res = await request(app).get("/api/roles");
    expect(res.body.success).toBe(true);
  });

  it("data is a non-empty array", async () => {
    const res = await request(app).get("/api/roles");
    expect(Array.isArray(res.body.data)).toBe(true);
    expect(res.body.data.length).toBeGreaterThan(0);
  });

  it("each role has the expected fields", async () => {
    const res = await request(app).get("/api/roles");
    res.body.data.forEach((role) => {
      expect(role).toHaveProperty("id");
      expect(role).toHaveProperty("name");
      expect(role).toHaveProperty("type");
      expect(role).toHaveProperty("dateCreated");
      expect(role).toHaveProperty("status");
      expect(role).toHaveProperty("users");
    });
  });
});
