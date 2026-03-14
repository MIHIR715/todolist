import React, { useState, useEffect } from "react";

function StickyWall() {

  const [notes, setNotes] = useState([]);
  const [text, setText] = useState("");

  // FETCH NOTES FROM DATABASE
  useEffect(() => {

    fetch("http://localhost:5000/notes")
      .then(res => res.json())
      .then(data => setNotes(data));

  }, []);


  // ADD NOTE
  const addNote = async (e) => {

    if (e.key === "Enter" && text.trim() !== "") {

      const newNote = {
        content: text
      };

      try {

        const res = await fetch("http://localhost:5000/notes", {

          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(newNote)

        });

        const savedNote = await res.json();

        setNotes([...notes, savedNote]);
        setText("");

      } catch (err) {
        console.log(err);
      }

    }

  };

  return (

    <div className="page">

      <h2>Sticky Wall</h2>

      <input
        className="addTask"
        placeholder="Write a note and press Enter..."
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={addNote}
      />

      <div className="stickyContainer">

        {notes.length === 0 ? (

          <p style={{opacity:0.6}}>No notes yet</p>

        ) : (

          notes.map(note => (

            <div key={note._id} className="stickyNote">

              <div className="noteText">
                {note.content}
              </div>

              <div className="noteDate">
                {new Date(note.createdAt).toLocaleDateString()}
              </div>

            </div>

          ))

        )}

      </div>

    </div>

  );

}

export default StickyWall;