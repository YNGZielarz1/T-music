// client/src/App.jsx
import React from 'react';
import GenresList from './components/GenresList';
import AddSongForm from './components/AddSongForm';
import UpdateTitleForm from './components/UpdateTitleForm';
import TopTables from './components/TopTables';

export default function App() {
  // Nagłówek z imieniem i nazwiskiem osoby robiącej zadanie
  return (
    <div style={{ padding: 20, fontFamily: 'Arial, sans-serif' }}>
      <h1>Tymoteusz Rębacz</h1>

      <section style={{ marginBottom: 32 }}>
        <h2>1. Lista gatunków</h2>
        <GenresList />
      </section>

      <section style={{ marginBottom: 32 }}>
        <h2>2. Formularz dodawania nowej piosenki</h2>
        <AddSongForm />
      </section>

      <section style={{ marginBottom: 32 }}>
        <h2>3. Formularz aktualizacji tytułu piosenki</h2>
        <UpdateTitleForm />
      </section>

      <section style={{ marginBottom: 32 }}>
        <h2>4. Tabelki top</h2>
        <TopTables />
      </section>
    </div>
  );
}
