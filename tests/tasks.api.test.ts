import { afterEach, expect, test } from "vitest";
import request from "supertest";
import app from "../src/api/app";

afterEach(() => {
  // data can be tested here or you can even reset the database
});

test("create a task", async () => {
  const response = await request(app)
    .post("/tasks")
    .send({ title: "Learn TypeScript testing" });

  expect(response.status).toBe(200);
  expect(response.body).toMatchObject({
    title: "Learn TypeScript testing",
  });
});

test("reject an empty task title", async () => {
  const response = await request(app)
    .post("/tasks")
    .send({ title: "           " });

  expect(response.status).toBe(400);
  expect(response.body.error).toBe("Title is required");
});

test("creates and retrieves a task", async () => {
  const response = await request(app)
    .post("/tasks")
    .send({ title: "Buy groceries" });

  expect(response.status).toBe(200);

  const taskId = response.body.id;
  const getResponse = await request(app).get(`/tasks/${taskId}`);
  expect(getResponse.status).toBe(200);
  expect(getResponse.body.title).toBe("Buy groceries");
});
