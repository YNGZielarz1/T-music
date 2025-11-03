// client/src/components/GenresList.jsx
import React, { useEffect, useState } from 'react';

export default function GenresList() {
  const [genres, setGenres] = useState([]);

  useEffect(() => {
    fetch('http://localhost:3001/genres')
      .then(res => res.json())
      .then(setGenres)
      .catch(err => console.error(err));
  }, []);

  return (
    <ul>
      {genres.map(g => (
        <li key={g.ID}>{g.name}</li>
      ))}
    </ul>
  );
}
