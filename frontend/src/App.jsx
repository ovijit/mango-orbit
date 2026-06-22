import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [sessions, setSessions] = useState([]);
  const [search, setSearch] = useState("");

  const [form, setForm] = useState({
    topic: "",
    minutes: "",
    note: "",
  });

  async function fetchSessions() {
    const res = await fetch("http://localhost:5001/sessions");
    const data = await res.json();
    setSessions(data);
  }

  useEffect(() => {
    fetchSessions();
  }, []);

  function updateForm(field, value) {
    setForm({ ...form, [field]: value });
  }

  async function addSession(e) {
    e.preventDefault();

    if (!form.topic.trim() || !form.minutes) {
      alert("Topic and minutes are required");
      return;
    }

    await fetch("http://localhost:5001/sessions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        topic: form.topic,
        minutes: Number(form.minutes),
        note: form.note,
      }),
    });

    setForm({
      topic: "",
      minutes: "",
      note: "",
    });

    fetchSessions();
  }

  async function deleteSession(id) {
    await fetch(`http://localhost:5001/sessions/${id}`, {
      method: "DELETE",
    });

    fetchSessions();
  }

  async function toggleCompleted(session) {
    await fetch(`http://localhost:5001/sessions/${session.id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        completed: session.completed ? 0 : 1,
      }),
    });

    fetchSessions();
  }

  const totalMinutes = sessions.reduce(
    (total, session) => total + session.minutes,
    0
  );

  const filteredSessions = sessions.filter((session) =>
    session.topic.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="app">
      <h1>MangoOrbit</h1>
      <p className="subtitle">Track your daily learning sessions</p>

      <div className="stats">
        <h2>Total Study Time</h2>
        <p>{totalMinutes} minutes</p>
      </div>

      <form onSubmit={addSession} className="form">
        <input
          type="text"
          placeholder="What did you learn?"
          value={form.topic}
          onChange={(e) => updateForm("topic", e.target.value)}
        />

        <input
          type="number"
          placeholder="Minutes"
          value={form.minutes}
          onChange={(e) => updateForm("minutes", e.target.value)}
        />

        <textarea
          placeholder="Short note"
          value={form.note}
          onChange={(e) => updateForm("note", e.target.value)}
        />

        <button type="submit">Add Session</button>
      </form>

      <input
        className="search"
        type="text"
        placeholder="Search by topic..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="sessions">
        {filteredSessions.map((session) => (
          <div
            className={session.completed ? "card completed" : "card"}
            key={session.id}
          >
            <div>
              <h3>{session.topic}</h3>
              <p>{session.minutes} minutes</p>
              <p>{session.note}</p>
              <small>{session.created_at}</small>
            </div>

            <div className="actions">
              <button onClick={() => toggleCompleted(session)}>
                {session.completed ? "Undo" : "Complete"}
              </button>

              <button onClick={() => deleteSession(session.id)}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;