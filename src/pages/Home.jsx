import { useState, useEffect } from "react";
import Header from "../components/Header";
import NoteForm from "../components/NoteForm";
import NoteList from "../components/NoteList";
import { getNotes, createNote, updateNote, deleteNote } from "../services/api";

const Home = () => {
  const [notes, setNotes] = useState([]);
  const [editingNote, setEditingNote] = useState(null);

  useEffect(() => {
    getNotes().then(setNotes);
  }, []);

  const handleSave = async (content, id) => {
    if (id) {
      const updated = await updateNote(id, content);
      setNotes(notes.map((n) => (n.id === id ? updated : n)));
    } else {
      const newNote = await createNote(content);
      setNotes([...notes, newNote]);
    }
    setEditingNote(null);
  };

  const handleEdit = (note) => setEditingNote(note);
  const handleDelete = async (id) => {
    await deleteNote(id);
    setNotes(notes.filter((n) => n.id !== id));
  };

  return (
    <div>
      <Header />
      <NoteForm onSave={handleSave} editingNote={editingNote} />
      <NoteList notes={notes} onEdit={handleEdit} onDelete={handleDelete} />
    </div>
  );
};

export default Home;
