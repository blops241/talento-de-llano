import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const users = await prisma.user.count();

    return Response.json({
      ok: true,
      database: "connected",
      users,
    });
  } catch (error) {
    console.error("Database health check failed:", error);

    return Response.json(
      {
        ok: false,
        database: "disconnected",
      },
      {
        status: 500,
      }
    );
  }
}