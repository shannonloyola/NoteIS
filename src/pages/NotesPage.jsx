import React, { useState } from "react";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";

const NotesPage = () => {
  const [notes, setNotes] = useState([
    { title: "Sample Note", content: "" },
  ]);
  const [currentNote, setCurrentNote] = useState(0);
  const [editingTitle, setEditingTitle] = useState(null);

  const addNote = () => {
    const newTitle = `Untitled Note ${notes.length + 1}`;
    setNotes([...notes, { title: newTitle, content: "" }]);
    setCurrentNote(notes.length);
  };

  const handleTitleChange = (idx, value) => {
    const updated = [...notes];
    updated[idx].title = value;
    setNotes(updated); // Auto-save occurs here
  };

  return (
    <div className="container editor">
      <div className="left flex flex-col gap-2">
        <button className="btn primary" onClick={addNote}>+ Add Note</button>

        {notes.map((note, idx) => (
          <div
            key={idx}
            className={`note-card ${currentNote === idx ? "active" : ""}`}
            onClick={() => setCurrentNote(idx)}
          >
            {editingTitle === idx ? (
              <input
                className="title-input"
                value={note.title}
                autoFocus
                onChange={(e) => handleTitleChange(idx, e.target.value)}
                onBlur={() => setEditingTitle(null)}
                onClick={(e) => e.stopPropagation()}
              />
            ) : (
              <div
                className="title"
                onDoubleClick={(e) => {
                  setEditingTitle(idx);
                  e.stopPropagation();
                }}
              >
                {note.title}
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="right">
        <ReactQuill
          theme="snow"
          value={notes[currentNote]?.content || ""}
          onChange={(value) => {
            const updated = [...notes];
            updated[currentNote].content = value;
            setNotes(updated); // Auto-save
          }}
        />
      </div>
    </div>
  );
};

export default NotesPage;
