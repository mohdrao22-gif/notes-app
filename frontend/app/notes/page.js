"use client";
import { useEffect, useState } from "react";
import { auth } from "../firebase";
import { useRouter } from "next/navigation"; // Fixes warning

export default function Notes() {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState("");
  const router = useRouter();

  const fetchNotes = async () => {
    const user = auth.currentUser;
    if (!user) {
      router.push("/login"); // Fixes warning
      return;
    }
    
    const token = await user.getIdToken();
    const res = await fetch("https://notes-app-production-637760c6.up.railway.app/notes", {
      headers: { Authorization: `Bearer ${token}` }
    });
    if (res.ok) setNotes(await res.json());
  };

  // Fixes the "setState in effect" warning by wrapping it
  useEffect(() => {
    const init = async () => {
      await fetchNotes();
    };
    init();
  }, []);

  const addNote = async () => {
    const user = auth.currentUser;
    if (!user) return;
    
    const token = await user.getIdToken();
    await fetch("https://notes-app-production-637760c6.up.railway.app/notes", {
      method: "POST",
      headers: { 
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}` 
      },
      body: JSON.stringify({ title, body: "test" })
    });
    setTitle(""); // Clear input after adding
    fetchNotes(); // Refresh list
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>My Notes</h2>
      <button onClick={() => { auth.signOut(); router.push("/login"); }}>Log Out</button>
      <br/><br/>
      <input 
        placeholder="New note title" 
        value={title}
        onChange={(e) => setTitle(e.target.value)} 
      />
      <button onClick={addNote} style={{ marginLeft: 10 }}>Add Note</button>
      <ul>
        {notes.map(n => <li key={n.id}>{n.title}</li>)}
      </ul>
    </div>
  );
}