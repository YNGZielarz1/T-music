// client/src/components/TopTables.jsx
import React, { useEffect, useState } from 'react';

function Table({ title, data, columns }) {
  return (
    <div style={{ marginBottom: 20 }}>
      <h3>{title}</h3>
      <table border="1" cellPadding="6" cellSpacing="0">
        <thead>
          <tr>
            {columns.map(c => <th key={c.key}>{c.header}</th>)}
          </tr>
        </thead>
        <tbody>
          {data.map(row => (
            <tr key={row.ID}>
              {columns.map(c => <td key={c.key}>{c.render ? c.render(row) : row[c.key]}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function TopTables() {
  const [topByPopularity, setTopByPopularity] = useState([]);
  const [topByScore, setTopByScore] = useState([]);

  useEffect(() => {
    fetch('http://localhost:3001/songs/top?by=popularity&limit=10')
      .then(r=>r.json()).then(setTopByPopularity).catch(console.error);

    fetch('http://localhost:3001/songs/top?by=score&limit=10')
      .then(r=>r.json()).then(setTopByScore).catch(console.error);
  }, []);

  const columnsPopularity = [
    { key: 'title', header: 'Title' },
    { key: 'author', header: 'Author', render: r => `${r.author_name} ${r.author_surname}` },
    { key: 'Popularity', header: 'Popularity' }
  ];

  const columnsScore = [
    { key: 'title', header: 'Title' },
    { key: 'author', header: 'Author', render: r => `${r.author_name} ${r.author_surname}` },
    { key: 'Score', header: 'Score' }
  ];

  return (
    <div>
      <Table title="10 najpopularniejszych piosenek" data={topByPopularity} columns={columnsPopularity} />
      <Table title="10 najlepiej ocenianych piosenek" data={topByScore} columns={columnsScore} />
    </div>
  );
}
