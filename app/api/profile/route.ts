
import { auth } from "@/auth";
import { sql } from "@/lib/db";

export async function PATCH(request: Request) {
  try {
    const session = await auth();
    const email = session?.user?.email;

    if (!email) {
      return Response.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    const body: unknown = await request.json();

    if (
      typeof body !== "object" ||
      body === null ||
      !("name" in body) ||
      typeof body.name !== "string"
    ) {
      return Response.json(
        { error: "A valid name is required" },
        { status: 400 }
      );
    }

    const name = body.name.trim();

    if (!name || name.length > 100) {
      return Response.json(
        { error: "Name must be between 1 and 100 characters" },
        { status: 400 }
      );
    }

    const users = await sql`
      UPDATE users
      SET name = ${name}
      WHERE email = ${email}
      RETURNING id, name, email
    `;

    if (users.length === 0) {
      return Response.json(
        { error: "User not found" },
        { status: 404 }
      );
    }

    return Response.json({
      message: "Profile updated successfully",
      user: users[0],
    });
  } catch (error) {
    console.error("Profile update error:", error);

    return Response.json(
      { error: "Failed to update profile" },
      { status: 500 }
    );
  }
}
