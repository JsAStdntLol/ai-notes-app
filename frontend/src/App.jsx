import { useEffect, useState } from "react";

const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:8000";

export default function App() {
  const [notes, setNotes] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [summary, setSummary] = useState("");
  const [suggestedTitle, setSuggestedTitle] = useState("");
  const [loading, setLoading] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  async function request(path, options = {}) {
    const response = await fetch(`${API_URL}${path}`, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...options.headers
      }
    });

    if (!response.ok) {
      let detail = "Something went wrong.";

      try {
        const data = await response.json();
        if (typeof data.detail === "string") {
          detail = data.detail;
        }
      } catch {
        // Keep the default error message.
      }

      throw new Error(detail);
    }

    return response.json();
  }

  async function loadNotes() {
    setLoading(true);
    setError("");

    try {
      const data = await request("/api/notes");
      setNotes(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadNotes();
  }, []);

  function newNote() {
    setSelectedId(null);
    setTitle("");
    setContent("");
    setSummary("");
    setSuggestedTitle("");
    setError("");
    setMessage("");
  }

  function selectNote(note) {
    setSelectedId(note.id);
    setTitle(note.title);
    setContent(note.content);
    setSummary(note.summary || "");
    setSuggestedTitle("");
    setError("");
    setMessage("");
  }

  async function saveNote(event) {
    event.preventDefault();

    if (!title.trim() || !content.trim()) {
      setError("Please enter a title and content.");
      return;
    }

    setBusy(true);
    setError("");
    setMessage("");

    try {
      const editing = selectedId !== null;

      const saved = await request(
        editing ? `/api/notes/${selectedId}` : "/api/notes",
        {
          method: editing ? "PUT" : "POST",
          body: JSON.stringify({
            title: title.trim(),
            content: content.trim()
          })
        }
      );

      await loadNotes();
      selectNote(saved);
      setMessage("Note saved successfully!");
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  async function deleteNote() {
    if (selectedId === null) return;

    if (!window.confirm("Are you sure you want to delete this note?")) {
      return;
    }

    setBusy(true);
    setError("");

    try {
      await request(`/api/notes/${selectedId}`, {
        method: "DELETE"
      });

      newNote();
      await loadNotes();
      setMessage("Note deleted successfully!");
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  async function summarizeNote() {
    if (selectedId === null) return;

    setBusy(true);
    setError("");
    setMessage("");

    try {
      const data = await request(
        `/api/notes/${selectedId}/summarize`,
        { method: "POST" }
      );

      setSummary(data.summary);
      setMessage("Summary generated!");
      await loadNotes();
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  async function suggestTitle() {
    if (selectedId === null) return;

    setBusy(true);
    setError("");
    setMessage("");

    try {
      const data = await request(
        `/api/notes/${selectedId}/title`,
        { method: "POST" }
      );

      setSuggestedTitle(data.suggested_title);
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="app">
      <header className="header">
        <h1>🧠 AI Notes App</h1>
        <p>Write, organize, and improve your notes with local AI.</p>
      </header>

      <div className="layout">
        <aside className="sidebar">
          <div className="sidebar-header">
            <h2>My Notes</h2>
            <button onClick={newNote} disabled={busy}>
              + New Note
            </button>
          </div>

          {loading && <p>Loading notes...</p>}

          {!loading && notes.length === 0 && (
            <p>No notes yet. Create your first note!</p>
          )}

          <div className="notes-list">
            {notes.map((note) => (
              <button
                key={note.id}
                className={`note-item ${
                  selectedId === note.id ? "active" : ""
                }`}
                onClick={() => selectNote(note)}
                disabled={busy}
              >
                <strong>{note.title}</strong>
                <span>{note.content.slice(0, 80)}</span>
              </button>
            ))}
          </div>
        </aside>

        <main className="editor">
          <h2>{selectedId === null ? "Create Note" : "Edit Note"}</h2>

          {error && <div className="alert error">{error}</div>}
          {message && <div className="alert success">{message}</div>}

          <form onSubmit={saveNote}>
            <label htmlFor="title">Title</label>
            <input
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter note title"
              maxLength={255}
              disabled={busy}
            />

            <label htmlFor="content">Content</label>
            <textarea
              id="content"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Write your note here..."
              rows={10}
              disabled={busy}
            />

            <div className="actions">
              <button type="submit" disabled={busy}>
                {busy ? "Working..." : "Save Note"}
              </button>

              {selectedId !== null && (
                <button
                  type="button"
                  className="danger"
                  onClick={deleteNote}
                  disabled={busy}
                >
                  Delete
                </button>
              )}
            </div>
          </form>

          {selectedId !== null && (
            <section className="ai-section">
              <h2>✨ AI Features</h2>

              <p>
                Save your changes before using AI features.
              </p>

              <div className="actions">
                <button
                  onClick={summarizeNote}
                  disabled={busy}
                >
                  Summarize Note
                </button>

                <button
                  onClick={suggestTitle}
                  disabled={busy}
                >
                  Suggest Title
                </button>
              </div>

              {busy && <p>AI is working...</p>}

              {summary && (
                <div className="result">
                  <h3>AI Summary</h3>
                  <p>{summary}</p>
                </div>
              )}

              {suggestedTitle && (
                <div className="result">
                  <h3>Suggested Title</h3>
                  <p>{suggestedTitle}</p>

                  <button
                    onClick={() => {
                      setTitle(suggestedTitle.slice(0, 255));
                      setMessage("Click Save Note to apply the title.");
                    }}
                  >
                    Use This Title
                  </button>
                </div>
              )}
            </section>
          )}
        </main>
      </div>
    </div>
  );
}