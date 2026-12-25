import { useState } from 'react';
import Heading from './components/Heading.jsx';
import Card from './components/Card.jsx';

const INITIAL_CARDS = [
  {
    id: 'card-1',
    tag: 'Week 1 · JSX',
    h2: "First card's h2",
    h3: "First card's h3 — Reusable functional components",
  },
  {
    id: 'card-2',
    tag: 'Week 2 · Props',
    h2: "Second card's h2",
    h3: "Second card's h3 — Unidirectional data flow via props",
  },
  {
    id: 'card-3',
    tag: 'Week 3 · State',
    h2: "Third card's h2",
    h3: "Third card's h3 — Event handling and interactive state",
  },
];

export default function App() {
  const [name, setName] = useState('Bob');
  const [favorites, setFavorites] = useState({});

  const toggleFavorite = (id) => {
    setFavorites((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const savedCount = Object.values(favorites).filter(Boolean).length;

  return (
    <div className="page-shell">
      <Heading
        firstName={name}
        subtitle="Demonstrating component imports, props passing, and lifted state"
      />

      <main className="container">
        <section className="toolbar" aria-label="Greeting Controls">
          <label htmlFor="name-input">Customize Greeting Prop:</label>
          <input
            id="name-input"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value || 'Learner')}
            placeholder="Enter first name"
          />
          <span className="counter" role="status">
            Saved Cards: {savedCount} / {INITIAL_CARDS.length}
          </span>
        </section>

        <section className="cards-grid" aria-label="Lesson Cards">
          {INITIAL_CARDS.map((card) => (
            <Card
              key={card.id}
              tag={card.tag}
              h2={card.h2}
              h3={card.h3}
              isFavorite={Boolean(favorites[card.id])}
              onToggleFavorite={() => toggleFavorite(card.id)}
            />
          ))}
        </section>
      </main>
    </div>
  );
}
