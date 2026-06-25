import { useState } from "react";
import { AppLayout } from "../../layouts/AppLayout";
import { Card, CardContent } from "../../components/Card";
import { Button } from "../../components/Button";
import { Badge } from "../../components/Badge";
import { Modal } from "../../components/Modal";
import { EmptyState } from "../../components/EmptyState";
import { Plus, Search, StickyNote, Edit, Trash2, Tag } from "lucide-react";

const tagOptions = ["Idea", "Insight", "Action Item", "From Story"];
const sampleNotes = [
  { id: 1, title: "Key takeaways from Notion story", tag: "Insight", content: "Focus on community-driven development and start with a specific use case before expanding.", createdAt: "2 hours ago" },
  { id: 2, title: "MVP features for DocuFlow", tag: "Idea", content: "Core features: document editor, real-time collaboration, AI summaries, version history.", createdAt: "1 day ago" },
  { id: 3, title: "Set up investor meetings", tag: "Action Item", content: "Contact Sequoia, Benchmark, and Craft Ventures next week.", createdAt: "3 days ago" },
  { id: 4, title: "Pricing strategy notes", tag: "Insight", content: "Freemium model works best for productivity tools. Consider per-seat pricing for teams.", createdAt: "1 week ago" }
];

export function NotesPage({ user, onLogout }) {
  const [notes, setNotes] = useState(sampleNotes);
  const [selectedNote, setSelectedNote] = useState(notes[0] || null);
  const [searchQuery, setSearchQuery] = useState("");
  const [tagFilter, setTagFilter] = useState("All");
  const [showNewModal, setShowNewModal] = useState(false);
  const [newNote, setNewNote] = useState({ title: "", content: "", tag: "Idea" });

  const filteredNotes = notes.filter((note) => {
    const matchesSearch = note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      note.content.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesTag = tagFilter === "All" || note.tag === tagFilter;
    return matchesSearch && matchesTag;
  });

  const handleDelete = (id) => {
    setNotes(notes.filter((n) => n.id !== id));
    if (selectedNote?.id === id) {
      setSelectedNote(filteredNotes.find((n) => n.id !== id) || null);
    }
  };

  const handleAddNote = () => {
    if (!newNote.title) return;
    const note = { ...newNote, id: Date.now(), createdAt: "Just now" };
    setNotes([note, ...notes]);
    setSelectedNote(note);
    setShowNewModal(false);
    setNewNote({ title: "", content: "", tag: "Idea" });
  };

  const getTagColor = (tag) => {
    switch (tag) {
      case "Idea": return "primary";
      case "Insight": return "success";
      case "Action Item": return "warning";
      case "From Story": return "gray";
      default: return "gray";
    }
  };

  return (
    <AppLayout user={user} onLogout={onLogout}>
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-2">Notes & Learnings</h1>
            <p className="text-text-muted">Capture and organize insights from your startup journey</p>
          </div>
          <Button onClick={() => setShowNewModal(true)}>
            <Plus className="w-4 h-4" /> New Note
          </Button>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {/* Notes List */}
          <div className="md:col-span-1">
            {/* Search & Filter */}
            <div className="mb-4 space-y-3">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search notes..."
                  className="w-full pl-10 pr-4 py-2 rounded-xl border border-border focus:ring-2 focus:ring-primary focus:border-transparent"
                />
              </div>
              <div className="flex flex-wrap gap-2">
                {["All", ...tagOptions].map((tag) => (
                  <button
                    key={tag}
                    onClick={() => setTagFilter(tag)}
                    className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${
                      tagFilter === tag
                        ? "bg-primary text-white"
                        : "bg-gray-100 text-text-muted hover:bg-gray-200"
                    }`}
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>

            {/* Notes List */}
            <div className="space-y-2">
              {filteredNotes.length > 0 ? (
                filteredNotes.map((note) => (
                  <Card
                    key={note.id}
                    hover
                    className={`cursor-pointer p-3 ${
                      selectedNote?.id === note.id ? "ring-2 ring-primary" : ""
                    }`}
                    onClick={() => setSelectedNote(note)}
                  >
                    <CardContent className="p-0">
                      <h3 className="font-medium text-sm mb-1 line-clamp-1">{note.title}</h3>
                      <div className="flex items-center justify-between">
                        <Badge variant={getTagColor(note.tag)} className="text-xs">
                          {note.tag}
                        </Badge>
                        <span className="text-xs text-text-muted">{note.createdAt}</span>
                      </div>
                    </CardContent>
                  </Card>
                ))
              ) : (
                <EmptyState
                  icon={StickyNote}
                  title="No notes found"
                  description="Try adjusting your search or filter, or create a new note."
                />
              )}
            </div>
          </div>

          {/* Note Detail */}
          <div className="md:col-span-2">
            {selectedNote ? (
              <Card className="p-6 h-full">
                <CardContent className="p-0">
                  <div className="flex items-start justify-between mb-4">
                    <Badge variant={getTagColor(selectedNote.tag)}>{selectedNote.tag}</Badge>
                    <div className="flex gap-2">
                      <button className="p-2 hover:bg-gray-100 rounded-lg">
                        <Edit className="w-4 h-4 text-text-muted" />
                      </button>
                      <button
                        onClick={() => handleDelete(selectedNote.id)}
                        className="p-2 hover:bg-danger/10 rounded-lg"
                      >
                        <Trash2 className="w-4 h-4 text-danger" />
                      </button>
                    </div>
                  </div>
                  <h2 className="text-2xl font-bold mb-4">{selectedNote.title}</h2>
                  <p className="text-text-muted whitespace-pre-wrap">{selectedNote.content}</p>
                  <p className="text-xs text-text-muted mt-8">Created {selectedNote.createdAt}</p>
                </CardContent>
              </Card>
            ) : (
              <Card className="p-16">
                <EmptyState
                  icon={StickyNote}
                  title="Select a note"
                  description="Choose a note from the list or create a new one to get started."
                  action={
                    <Button onClick={() => setShowNewModal(true)}>
                      <Plus className="w-4 h-4" /> New Note
                    </Button>
                  }
                />
              </Card>
            )}
          </div>
        </div>
      </div>

      {/* New Note Modal */}
      <Modal
        isOpen={showNewModal}
        onClose={() => setShowNewModal(false)}
        title="Create New Note"
      >
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Title</label>
            <input
              type="text"
              value={newNote.title}
              onChange={(e) => setNewNote({ ...newNote, title: e.target.value })}
              placeholder="Note title..."
              className="w-full px-4 py-2 rounded-xl border border-border focus:ring-2 focus:ring-primary focus:border-transparent"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Content</label>
            <textarea
              value={newNote.content}
              onChange={(e) => setNewNote({ ...newNote, content: e.target.value })}
              placeholder="Write your note..."
              className="w-full px-4 py-2 rounded-xl border border-border focus:ring-2 focus:ring-primary focus:border-transparent resize-none h-32"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">
              <Tag className="w-4 h-4 inline mr-1" /> Tag
            </label>
            <div className="flex flex-wrap gap-2">
              {tagOptions.map((tag) => (
                <button
                  key={tag}
                  onClick={() => setNewNote({ ...newNote, tag })}
                  className={`px-3 py-1 rounded-full text-sm font-medium transition-all ${
                    newNote.tag === tag
                      ? "bg-primary text-white"
                      : "bg-gray-100 text-text-muted"
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>
          <div className="flex justify-end gap-3 pt-4">
            <Button variant="ghost" onClick={() => setShowNewModal(false)}>
              Cancel
            </Button>
            <Button onClick={handleAddNote} disabled={!newNote.title}>
              Save Note
            </Button>
          </div>
        </div>
      </Modal>
    </AppLayout>
  );
}
