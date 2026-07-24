import { Router, type IRouter, type Request, type Response } from "express";
import { db, supportTicketsTable } from "@workspace/db";
import { eq } from "drizzle-orm";
import { CreateSupportTicketBody } from "@workspace/api-zod";

const router: IRouter = Router();

router.post("/support/tickets", async (req: Request, res: Response) => {
  const parsed = CreateSupportTicketBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid input" });
    return;
  }

  try {
    const userId = req.isAuthenticated() ? req.user.id : null;

    const [ticket] = await db
      .insert(supportTicketsTable)
      .values({
        userId,
        name: parsed.data.name,
        email: parsed.data.email,
        phone: parsed.data.phone ?? null,
        subject: parsed.data.subject,
        message: parsed.data.message,
        status: "open",
      })
      .returning();

    res.status(201).json({
      ...ticket,
      createdAt: ticket!.createdAt.toISOString(),
    });
  } catch (err) {
    req.log.error({ err }, "Failed to create support ticket");
    res.status(500).json({ error: "Failed to submit ticket" });
  }
});

router.get("/support/tickets", async (req: Request, res: Response) => {
  if (!req.isAuthenticated()) {
    res.json([]);
    return;
  }

  try {
    const tickets = await db
      .select()
      .from(supportTicketsTable)
      .where(eq(supportTicketsTable.userId, req.user.id))
      .orderBy(supportTicketsTable.createdAt);

    res.json(
      tickets.map((t) => ({
        ...t,
        createdAt: t.createdAt.toISOString(),
      })),
    );
  } catch (err) {
    req.log.error({ err }, "Failed to fetch support tickets");
    res.status(500).json({ error: "Failed to fetch tickets" });
  }
});

export default router;
