import { describe, expect, it, vi, beforeEach } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";

// Mock the database functions
vi.mock("./db", () => ({
  createContact: vi.fn().mockResolvedValue({ id: 1 }),
  getAllContacts: vi.fn().mockResolvedValue([]),
  getContactById: vi.fn().mockResolvedValue(null),
  updateContactStatus: vi.fn().mockResolvedValue(undefined),
  createQuotation: vi.fn().mockResolvedValue({ id: 1 }),
  getAllQuotations: vi.fn().mockResolvedValue([]),
  getQuotationById: vi.fn().mockResolvedValue(null),
  updateQuotationStatus: vi.fn().mockResolvedValue(undefined),
  createSubscriber: vi.fn().mockResolvedValue({ id: 1, success: true }),
  getAllSubscribers: vi.fn().mockResolvedValue([]),
}));

// Mock the notification function
vi.mock("./_core/notification", () => ({
  notifyOwner: vi.fn().mockResolvedValue(true),
}));

type AuthenticatedUser = NonNullable<TrpcContext["user"]>;

function createPublicContext(): TrpcContext {
  return {
    user: null,
    req: {
      protocol: "https",
      headers: {},
    } as TrpcContext["req"],
    res: {
      clearCookie: vi.fn(),
    } as unknown as TrpcContext["res"],
  };
}

function createAdminContext(): TrpcContext {
  const user: AuthenticatedUser = {
    id: 1,
    openId: "admin-user",
    email: "admin@tommyprint.com.sg",
    name: "Admin User",
    loginMethod: "manus",
    role: "admin",
    createdAt: new Date(),
    updatedAt: new Date(),
    lastSignedIn: new Date(),
  };

  return {
    user,
    req: {
      protocol: "https",
      headers: {},
    } as TrpcContext["req"],
    res: {
      clearCookie: vi.fn(),
    } as unknown as TrpcContext["res"],
  };
}

function createUserContext(): TrpcContext {
  const user: AuthenticatedUser = {
    id: 2,
    openId: "regular-user",
    email: "user@example.com",
    name: "Regular User",
    loginMethod: "manus",
    role: "user",
    createdAt: new Date(),
    updatedAt: new Date(),
    lastSignedIn: new Date(),
  };

  return {
    user,
    req: {
      protocol: "https",
      headers: {},
    } as TrpcContext["req"],
    res: {
      clearCookie: vi.fn(),
    } as unknown as TrpcContext["res"],
  };
}

describe("Contact API", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("allows public users to submit contact form", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.contact.submit({
      name: "John Doe",
      email: "john@example.com",
      phone: "+65 9123 4567",
      subject: "Inquiry about stickers",
      message: "I would like to know more about your custom sticker printing services.",
    });

    expect(result).toEqual({ success: true, id: 1 });
  });

  it("validates email format in contact form", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    await expect(
      caller.contact.submit({
        name: "John Doe",
        email: "invalid-email",
        message: "Test message that is long enough",
      })
    ).rejects.toThrow();
  });

  it("requires minimum message length", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    await expect(
      caller.contact.submit({
        name: "John Doe",
        email: "john@example.com",
        message: "Short",
      })
    ).rejects.toThrow();
  });

  it("allows admin to list contacts", async () => {
    const ctx = createAdminContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.contact.list();
    expect(Array.isArray(result)).toBe(true);
  });

  it("denies non-admin users from listing contacts", async () => {
    const ctx = createUserContext();
    const caller = appRouter.createCaller(ctx);

    await expect(caller.contact.list()).rejects.toThrow("Admin access required");
  });

  it("denies public users from listing contacts", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    await expect(caller.contact.list()).rejects.toThrow();
  });
});

describe("Quotation API", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("allows public users to submit quotation request", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.quotation.submit({
      name: "Jane Smith",
      email: "jane@company.com",
      phone: "+65 8765 4321",
      company: "ABC Company",
      productType: "Custom Stickers",
      quantity: 500,
      stickerShape: "Round",
      stickerMaterial: "Kraft (Uncoated)",
      stickerFinish: "Matte",
      sizeWidth: 50,
      sizeHeight: 50,
      description: "Need custom stickers for product packaging",
      deadline: "Within 2 weeks",
      budget: "$100 - $250",
    });

    expect(result).toEqual({ success: true, id: 1 });
  });

  it("requires product type and quantity", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    await expect(
      caller.quotation.submit({
        name: "Jane Smith",
        email: "jane@company.com",
        productType: "",
        quantity: 0,
      })
    ).rejects.toThrow();
  });

  it("allows admin to list quotations", async () => {
    const ctx = createAdminContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.quotation.list();
    expect(Array.isArray(result)).toBe(true);
  });

  it("denies non-admin users from listing quotations", async () => {
    const ctx = createUserContext();
    const caller = appRouter.createCaller(ctx);

    await expect(caller.quotation.list()).rejects.toThrow("Admin access required");
  });
});

describe("Newsletter API", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("allows public users to subscribe to newsletter", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.newsletter.subscribe({
      email: "subscriber@example.com",
      name: "Newsletter Fan",
    });

    expect(result).toEqual({ success: true });
  });

  it("validates email format for newsletter subscription", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    await expect(
      caller.newsletter.subscribe({
        email: "not-an-email",
      })
    ).rejects.toThrow();
  });

  it("allows admin to list subscribers", async () => {
    const ctx = createAdminContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.newsletter.list();
    expect(Array.isArray(result)).toBe(true);
  });

  it("denies non-admin users from listing subscribers", async () => {
    const ctx = createUserContext();
    const caller = appRouter.createCaller(ctx);

    await expect(caller.newsletter.list()).rejects.toThrow("Admin access required");
  });
});

describe("Auth API", () => {
  it("returns null for unauthenticated users", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.auth.me();
    expect(result).toBeNull();
  });

  it("returns user data for authenticated users", async () => {
    const ctx = createAdminContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.auth.me();
    expect(result).not.toBeNull();
    expect(result?.email).toBe("admin@tommyprint.com.sg");
    expect(result?.role).toBe("admin");
  });

  it("clears cookie on logout", async () => {
    const ctx = createAdminContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.auth.logout();
    expect(result).toEqual({ success: true });
    expect(ctx.res.clearCookie).toHaveBeenCalled();
  });
});
