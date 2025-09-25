const Note = ({ note, onEdit, onDelete }) => (
  <div className="note">
    <div className="note-title">
      <h3>{note.title}</h3>
    </div>
    <div className="note-content">
      <p>{note.content}</p>
    </div>
    <div className="note-actions">
      <button onClick={() => onEdit(note)}>Edit</button>
      <button onClick={() => onDelete(note.id)}>Delete</button>
    </div>
  </div>
);
export default Note;
