import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

function App() {
  return (
    <Router>
      <div style={styles.navbar}>
        <h2>University Management System</h2>
        <div>
          <Link style={styles.link} to="/">Home</Link>
          <Link style={styles.link} to="/students">Students</Link>
          <Link style={styles.link} to="/teachers">Teachers</Link>
          <Link style={styles.link} to="/departments">Departments</Link>
          <Link style={styles.link} to="/courses">Courses</Link>
        </div>
      </div>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/students" element={<CrudPage title="Students" storageKey="students" fields={["name", "roll"]} />} />
        <Route path="/teachers" element={<CrudPage title="Teachers" storageKey="teachers" fields={["name", "department"]} />} />
        <Route path="/departments" element={<CrudPage title="Departments" storageKey="departments" fields={["name"]} />} />
        <Route path="/courses" element={<CrudPage title="Courses" storageKey="courses" fields={["name", "department"]} />} />
      </Routes>
    </Router>
  );
}

// ---------------- HOME PAGE -----------------

function Home() {
  return (
    <div style={styles.page}>
      <h1>Welcome to University Management System</h1>
      <p>Use the navigation menu above to manage university data.</p>
    </div>
  );
}

// ---------------- GENERIC CRUD COMPONENT -----------------

function CrudPage({ title, storageKey, fields }) {
  const [records, setRecords] = useState([]);
  const [form, setForm] = useState({});

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem(storageKey)) || [];
    setRecords(saved);
  }, [storageKey]);

  const saveToStorage = (data) => {
    localStorage.setItem(storageKey, JSON.stringify(data));
  };

  const addRecord = () => {
    const newRecord = { id: Date.now(), ...form };
    const updated = [...records, newRecord];
    setRecords(updated);
    saveToStorage(updated);
    setForm({});
  };

  const deleteRecord = (id) => {
    const updated = records.filter((r) => r.id !== id);
    setRecords(updated);
    saveToStorage(updated);
  };

  return (
    <div style={styles.page}>
      <h2>{title}</h2>

      <div style={styles.card}>
        <h3>Add {title.slice(0, -1)}</h3>
        {fields.map((f) => (
          <input
            key={f}
            placeholder={f.toUpperCase()}
            style={styles.input}
            value={form[f] || ""}
            onChange={(e) => setForm({ ...form, [f]: e.target.value })}
          />
        ))}
        <button style={styles.button} onClick={addRecord}>
          Add
        </button>
      </div>

      <h3>List</h3>
      <table style={styles.table}>
        <thead>
          <tr>
            {fields.map((f) => (
              <th key={f}>{f.toUpperCase()}</th>
            ))}
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {records.map((r) => (
            <tr key={r.id}>
              {fields.map((f) => (
                <td key={f}>{r[f]}</td>
              ))}
              <td>
                <button style={styles.deleteButton} onClick={() => deleteRecord(r.id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// ---------------- STYLES -----------------

const styles = {
  navbar: {
    padding: "15px",
    background: "#1a73e8",
    color: "white",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center"
  },
  link: {
    marginLeft: "15px",
    color: "white",
    textDecoration: "none",
    fontWeight: "bold"
  },
  page: {
    padding: "30px"
  },
  card: {
    background: "#f2f2f2",
    padding: "20px",
    width: "300px",
    marginBottom: "20px",
    borderRadius: "8px"
  },
  input: {
    width: "100%",
    padding: "8px",
    marginBottom: "10px"
  },
  button: {
    padding: "10px 15px",
    background: "#1a73e8",
    color: "white",
    border: "none",
    cursor: "pointer"
  },
  deleteButton: {
    padding: "5px 10px",
    background: "red",
    color: "white",
    border: "none"
  },
  table: {
    width: "100%",
    borderCollapse: "collapse"
  }
};

export default App;
