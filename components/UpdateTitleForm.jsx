// client/src/components/UpdateTitleForm.jsx
import React, { useState } from 'react';

export default function UpdateTitleForm() {
  const [id, setId] = useState('');
  const [newTitle, setNewTitle] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!id || !newTitle) {
      alert('Wypełnij ID i nowy tytuł.');
      return;
    }
    const res = await fetch(`http://localhost:3001/songs/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: newTitle })
    });
    if (res.ok) {
      alert('Tytuł zaktualizowany');
      setId('');
      setNewTitle('');
    } else {
      const err = await res.json();
      alert('Błąd: ' + (err.error || JSON.stringify(err)));
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div style={{ marginBottom: 8 }}>
        <label>ID: <input value={id} onChange={e=>setId(e.target.value)} /></label>
      </div>
      <div style={{ marginBottom: 8 }}>
        <label>New Title: <input value={newTitle} onChange={e=>setNewTitle(e.target.value)} /></label>
      </div>
      <button type="submit">Aktualizuj tytuł</button>
    </form>
  );
}
