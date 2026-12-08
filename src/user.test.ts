import { expect, test, vi, afterEach } from "vitest";
import { createUser, getUserName, createUserService } from "./user";

test("create a user", () => {
  const user = createUser("Alice");

  expect(user).toEqual({
    id: 1,
    name: "Alice",
  });

  expect(user.name).toBe("Alice");
});

// toBe() checks whether objects are the same object in memory. toEqual() checks their contents.

afterEach(() => {
  vi.restoreAllMocks();
});

test("returns the user's name", async () => {
  const fetchMock = vi.spyOn(globalThis, "fetch");

  fetchMock.mockResolvedValue({
    json: async () => ({
      name: "Alice",
    }),
  } as Response);
  const result = await getUserName(1);
  expect(result).toBe("Alice");
  expect(fetchMock).toHaveBeenCalledWith("/api/users/1");
});

test("handles a failed request", async () => {
  const fetchMock = vi.spyOn(globalThis, "fetch");

  fetchMock.mockRejectedValue(new Error("Network Error"));

  await expect(getUserName(1)).rejects.toThrow("Network Error");
});

// From now own we can test the service without touching the network
// This test is done with dependency injection
test("gets a user's name : using the service", async () => {
  const api = {
    getUser: vi.fn().mockResolvedValue({
      name: "Alice",
    }),
  };

  const service = createUserService(api);
  const result = await service.getUserName(1);

  expect(result).toBe("Alice");
  expect(api.getUser).toHaveBeenCalledWith(1);
});
