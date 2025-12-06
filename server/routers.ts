import { COOKIE_NAME } from "@shared/const";
import { TRPCError } from "@trpc/server";
import { z } from "zod/v4";
import { getSessionCookieOptions } from "./_core/cookies";
import { notifyOwner } from "./_core/notification";
import { systemRouter } from "./_core/systemRouter";
import { protectedProcedure, publicProcedure, router } from "./_core/trpc";
import {
  createContact,
  getAllContacts,
  getContactById,
  updateContactStatus,
  createQuotation,
  getAllQuotations,
  getQuotationById,
  updateQuotationStatus,
  createSubscriber,
  getAllSubscribers,
} from "./db";

// Admin-only procedure
const adminProcedure = protectedProcedure.use(({ ctx, next }) => {
  if (ctx.user.role !== "admin") {
    throw new TRPCError({ code: "FORBIDDEN", message: "Admin access required" });
  }
  return next({ ctx });
});

export const appRouter = router({
  system: systemRouter,
  
  auth: router({
    me: publicProcedure.query((opts) => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return { success: true } as const;
    }),
  }),

  // Contact form submissions
  contact: router({
    submit: publicProcedure
      .input(
        z.object({
          name: z.string().min(1, "Name is required"),
          email: z.email("Invalid email address"),
          phone: z.string().optional(),
          subject: z.string().optional(),
          message: z.string().min(10, "Message must be at least 10 characters"),
        })
      )
      .mutation(async ({ input }) => {
        const result = await createContact(input);
        
        // Notify owner of new contact
        await notifyOwner({
          title: "New Contact Form Submission",
          content: `Name: ${input.name}\nEmail: ${input.email}\nPhone: ${input.phone || "N/A"}\nSubject: ${input.subject || "N/A"}\n\nMessage:\n${input.message}`,
        });
        
        return { success: true, id: result.id };
      }),

    // Admin: Get all contacts
    list: adminProcedure.query(async () => {
      return getAllContacts();
    }),

    // Admin: Get single contact
    getById: adminProcedure
      .input(z.object({ id: z.number() }))
      .query(async ({ input }) => {
        return getContactById(input.id);
      }),

    // Admin: Update contact status
    updateStatus: adminProcedure
      .input(
        z.object({
          id: z.number(),
          status: z.enum(["new", "read", "replied", "archived"]),
        })
      )
      .mutation(async ({ input }) => {
        await updateContactStatus(input.id, input.status);
        return { success: true };
      }),
  }),

  // Quotation requests
  quotation: router({
    submit: publicProcedure
      .input(
        z.object({
          name: z.string().min(1, "Name is required"),
          email: z.email("Invalid email address"),
          phone: z.string().optional(),
          company: z.string().optional(),
          productType: z.string().min(1, "Product type is required"),
          quantity: z.number().min(1, "Quantity must be at least 1"),
          stickerShape: z.string().optional(),
          stickerMaterial: z.string().optional(),
          stickerFinish: z.string().optional(),
          sizeWidth: z.number().optional(),
          sizeHeight: z.number().optional(),
          description: z.string().optional(),
          deadline: z.string().optional(),
          budget: z.string().optional(),
        })
      )
      .mutation(async ({ input }) => {
        const result = await createQuotation(input);
        
        // Notify owner of new quotation request
        await notifyOwner({
          title: "New Quotation Request",
          content: `Name: ${input.name}\nEmail: ${input.email}\nPhone: ${input.phone || "N/A"}\nCompany: ${input.company || "N/A"}\n\nProduct: ${input.productType}\nQuantity: ${input.quantity}\nShape: ${input.stickerShape || "N/A"}\nMaterial: ${input.stickerMaterial || "N/A"}\nFinish: ${input.stickerFinish || "N/A"}\nSize: ${input.sizeWidth || "N/A"} x ${input.sizeHeight || "N/A"} mm\nDeadline: ${input.deadline || "N/A"}\nBudget: ${input.budget || "N/A"}\n\nDescription:\n${input.description || "N/A"}`,
        });
        
        return { success: true, id: result.id };
      }),

    // Admin: Get all quotations
    list: adminProcedure.query(async () => {
      return getAllQuotations();
    }),

    // Admin: Get single quotation
    getById: adminProcedure
      .input(z.object({ id: z.number() }))
      .query(async ({ input }) => {
        return getQuotationById(input.id);
      }),

    // Admin: Update quotation status
    updateStatus: adminProcedure
      .input(
        z.object({
          id: z.number(),
          status: z.enum(["pending", "quoted", "accepted", "rejected", "completed"]),
          adminNotes: z.string().optional(),
        })
      )
      .mutation(async ({ input }) => {
        await updateQuotationStatus(input.id, input.status, input.adminNotes);
        return { success: true };
      }),
  }),

  // Newsletter subscription
  newsletter: router({
    subscribe: publicProcedure
      .input(
        z.object({
          email: z.email("Invalid email address"),
          name: z.string().optional(),
        })
      )
      .mutation(async ({ input }) => {
        const result = await createSubscriber(input);
        
        if (!result.success) {
          return { success: false, message: result.message };
        }
        
        return { success: true };
      }),

    // Admin: Get all subscribers
    list: adminProcedure.query(async () => {
      return getAllSubscribers();
    }),
  }),
});

export type AppRouter = typeof appRouter;
