
import { sql } from "@/lib/db";
import { auth } from "@/auth";

type RouteContext = {
  params: Promise<{ id: string }>;
};

export async function PUT(
  request: Request,
  { params }: RouteContext
) {
  try {
    const session = await auth();

    if (!session?.user?.email) {
      return Response.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    const { id } = await params;
    const noteId = Number(id);

    if (!Number.isInteger(noteId) || noteId <= 0) {
      return Response.json(
        { error: "Invalid note ID" },
        { status: 400 }
      );
    }

    const body = await request.json();

    const title =
      typeof body.title === "string" ? body.title.trim() : "";

    const content =
      typeof body.content === "string" ? body.content.trim() : "";

    if (!title) {
      return Response.json(
        { error: "A note title is required" },
        { status: 400 }
      );
    }

    const notes = await sql`
      UPDATE notes
      SET title = ${title}, content = ${content}
      WHERE id = ${noteId}
      AND user_id = ${session.user.email}
      RETURNING *
    `;

    if (notes.length === 0) {
      return Response.json(
        { error: "Note not found" },
        { status: 404 }
      );
    }

    return Response.json(notes[0]);
  } catch (error) {
    console.error("Update note error:", error);

    return Response.json(
      { error: "Failed to update note" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: Request,
  { params }: RouteContext
) {
  try {
    const session = await auth();

    if (!session?.user?.email) {
      return Response.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    const { id } = await params;
    const noteId = Number(id);

    if (!Number.isInteger(noteId) || noteId <= 0) {
      return Response.json(
        { error: "Invalid note ID" },
        { status: 400 }
      );
    }

    const notes = await sql`
      DELETE FROM notes
      WHERE id = ${noteId}
      AND user_id = ${session.user.email}
      RETURNING id
    `;

    if (notes.length === 0) {
      return Response.json(
        { error: "Note not found" },
        { status: 404 }
      );
    }

    return Response.json({
      message: "Note deleted successfully",
    });
  } catch (error) {
    console.error("Delete note error:", error);

    return Response.json(
      { error: "Failed to delete note" },
      { status: 500 }
    );
  }
}
