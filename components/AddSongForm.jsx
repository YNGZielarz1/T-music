// client/src/components/AddSongForm.jsx
import React, { useEffect, useState } from 'react';

export default function AddSongForm() {
  const [authors, setAuthors] = useState([]);
  const [genres, setGenres] = useState([]);
  const [title, setTitle] = useState('');
  const [authorId, setAuthorId] = useState('');
  const [genreId, setGenreId] = useState('');

  useEffect(() => {
    fetch('http://localhost:3001/authors').then(r=>r.json()).then(setAuthors).catch(console.error);
    fetch('http://localhost:3001/genres').then(r=>r.json()).then(setGenres).catch(console.error);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title || !authorId || !genreId) {
      alert('Wypełnij wszystkie pola.');
      return;
    }
    const body = {
      title,
      ID_author: Number(authorId),
      ID_genre: Number(genreId),
      // Score i Popularity domyślnie 1 (serwer tak ustawia jeśli nie podamy)
    };
    const res = await fetch('http://localhost:3001/songs', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    });
    if (res.ok) {
      alert('Piosenka dodana');
      setTitle('');
      setAuthorId('');
      setGenreId('');
    } else {
      const err = await res.json();
      alert('Błąd: ' + (err.error || JSON.stringify(err)));
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div style={{ marginBottom: 8 }}>
        <label>Title: <input value={title} onChange={e=>setTitle(e.target.value)} /></label>
      </div>

      <div style={{ marginBottom: 8 }}>
        <label>
          Author:
          <select value={authorId} onChange={e=>setAuthorId(e.target.value)}>
            <option value="">-- wybierz --</option>
            {authors.map(a => <option key={a.ID} value={a.ID}>{a.name} {a.surname}</option>)}
          </select>
        </label>
      </div>

      <div style={{ marginBottom: 8 }}>
        <label>
          Genre:
          <select value={genreId} onChange={e=>setGenreId(e.target.value)}>
            <option value="">-- wybierz --</option>
            {genres.map(g => <option key={g.ID} value={g.ID}>{g.name}</option>)}
          </select>
        </label>
      </div>

      <div>
        <small>Score i Popularity ustawione są domyślnie na 1.</small>
      </div>

      <div style={{ marginTop: 8 }}>
        <button type="submit">Dodaj piosenkę</button>
      </div>
    </form>
  );
}
