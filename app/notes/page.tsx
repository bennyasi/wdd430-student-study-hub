"use client";

import { useState, useEffect, type FormEvent } from "react";

import PageContainer from "@/components/ui/PageContainer";
import PageHeading from "@/components/ui/PageHeading";
import FormField from "@/components/ui/FormField";
import PrimaryButton from "@/components/ui/PrimaryButton";
import FeedbackMessage from "@/components/ui/FeedbackMessage";

interface Note {
  _id: string;
  title: string;
  content: string;
}

export default function NotesPage() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [notes, setNotes] = useState<Note[]>([]);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [isCreating, setIsCreating] = useState(false);

  async function loadNotes() {
    try {
      const res = await fetch("/api/notes");

      if (!res.ok) {
        setError("Failed to load notes. Please try again.");
        return;
      }

      const data: Note[] = await res.json();
      setNotes(data);
    } catch {
      setError("An error occurred while loading your notes.");
    }
  }

  async function createNote(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setMessage("");

    if (!title.trim() || !content.trim()) {
      setError("Please enter a title and content.");
      return;
    }

    setIsCreating(true);

    try {
      const res = await fetch("/api/notes", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title: title.trim(),
          content: content.trim(),
        }),
      });

      if (!res.ok) {
        setError("Failed to create note. Please try again.");
        return;
      }

      setTitle("");
      setContent("");
      setMessage("Note created successfully.");

      await loadNotes();
    } catch {
      setError("An error occurred while creating the note.");
    } finally {
      setIsCreating(false);
    }
  }

  async function deleteNote(id: string) {
    const confirmed = confirm("Are you sure you want to delete this note?");

    if (!confirmed) return;

    setError("");
    setMessage("");

    try {
      const res = await fetch(`/api/notes/${id}`, {
        method: "DELETE",
      });

      if (!res.ok) {
        setError("Failed to delete note. Please try again.");
        return;
      }

      setMessage("Note deleted successfully.");
      await loadNotes();
    } catch {
      setError("An error occurred while deleting the note.");
    }
  }

  async function editNote(note: Note) {
    const newTitle = prompt("Edit title", note.title);

    if (newTitle === null) return;

    const newContent = prompt("Edit content", note.content);

    if (newContent === null) return;

    if (!newTitle.trim() || !newContent.trim()) {
      setError("Title and content cannot be empty.");
      return;
    }

    setError("");
    setMessage("");

    try {
      const res = await fetch(`/api/notes/${note._id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title: newTitle.trim(),
          content: newContent.trim(),
        }),
      });

      if (!res.ok) {
        setError("Failed to update note. Please try again.");
        return;
      }

      setMessage("Note updated successfully.");
      await loadNotes();
    } catch {
      setError("An error occurred while updating the note.");
    }
  }

  useEffect(() => {
    let cancelled = false;

    async function fetchInitialNotes() {
      try {
        const res = await fetch("/api/notes");

        if (!res.ok) {
          if (!cancelled) {
            setError("Failed to load notes. Please try again.");
          }
          return;
        }

        const data: Note[] = await res.json();

        if (!cancelled) {
          setNotes(data);
        }
      } catch {
        if (!cancelled) {
          setError("An error occurred while loading your notes.");
        }
      }
    }

    void fetchInitialNotes();

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <PageContainer className="max-w-3xl">
      <PageHeading
        title="My Notes"
        description="Create, organize, and manage your study notes."
      />

      {error && (
        <div className="mb-4">
          <FeedbackMessage variant="error">
            {error}
          </FeedbackMessage>
        </div>
      )}

      {message && (
        <div className="mb-4">
          <FeedbackMessage variant="success">
            {message}
          </FeedbackMessage>
        </div>
      )}

      <section className="rounded-lg border border-gray-300 bg-white p-4 shadow-sm">
        <h2 className="mb-4 text-xl font-semibold text-gray-900">
          Create a Note
        </h2>

        <form onSubmit={createNote} className="space-y-4">
          <FormField
            id="note-title"
            name="title"
            label="Note title"
            type="text"
            placeholder="Enter note title"
            value={title}
            onChange={setTitle}
            required
          />

          <div className="space-y-1">
            <label
              htmlFor="note-content"
              className="block font-semibold text-gray-900"
            >
              Note content
            </label>

            <textarea
              id="note-content"
              name="content"
              className="w-full rounded border border-gray-500 bg-white p-3 text-gray-900 focus:outline-2 focus:outline-offset-2 focus:outline-blue-800"
              placeholder="Write your study note"
              rows={4}
              value={content}
              onChange={(event) => setContent(event.target.value)}
              required
            />
          </div>

          <PrimaryButton
            type="submit"
            disabled={isCreating}
          >
            {isCreating ? "Adding Note..." : "Add Note"}
          </PrimaryButton>
        </form>
      </section>

      <section className="mt-8">
        <h2 className="mb-4 text-xl font-semibold text-gray-900">
          Your Notes
        </h2>

        {notes.length === 0 ? (
          <p className="text-gray-700">
            You have no notes yet.
          </p>
        ) : (
          <div className="space-y-4">
            {notes.map((note) => (
              <article
                key={note._id}
                className="rounded-lg border border-gray-300 bg-white p-4 shadow-sm"
              >
                <h3 className="text-lg font-bold text-gray-900">
                  {note.title}
                </h3>

                <p className="mt-2 whitespace-pre-wrap text-gray-800">
                  {note.content}
                </p>

                <div className="mt-4 flex flex-wrap gap-3">
                  <PrimaryButton
                    type="button"
                    onClick={() => editNote(note)}
                    className="bg-amber-800 hover:bg-amber-950 focus:outline-amber-800"
                  >
                    Edit
                  </PrimaryButton>

                  <PrimaryButton
                    type="button"
                    onClick={() => deleteNote(note._id)}
                    className="bg-red-800 hover:bg-red-950 focus:outline-red-800"
                  >
                    Delete
                  </PrimaryButton>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </PageContainer>
  );
}