import { useState, useEffect } from 'react';
import './Dashboard.css';

const API = 'http://127.0.0.1:8000';

function authHeaders() {
  const token = localStorage.getItem('token');
  return {
    'Content-Type': 'application/json',
    'authorization': `Bearer ${token}`
  };
}

export default function Dashboard() {
  const [notStarted, setNotStarted] = useState([]);
  const [started, setStarted] = useState([]);
  const [completed, setCompleted] = useState([]);

  const [isOpen, setIsOpen] = useState(false);
  const [gameName, setGameName] = useState('');
  const [wtpScore, setWtpScore] = useState('');

  const [isStartedMove, setIsStartedMove] = useState(false);
  const [givenRating, setGivenRating] = useState('');
  const [cardToMove, setCardToMove] = useState(null);

  const [editCard, setEditCard] = useState(null);
  const [editPercent, setEditPercent] = useState('');
  const [editHours, setEditHours] = useState('');

  const [editNotStarted, setEditNotStarted] = useState(null);
  const [editWtp, setEditWtp] = useState('');

  const [editCompleted, setEditCompleted] = useState(null);
  const [editRating, setEditRating] = useState('');
  const [editHoursSpent, setEditHoursSpent] = useState('');

  // Fetch all games on load
  async function fetchGames() {
    const res = await fetch(`${API}/games/`, { headers: authHeaders() });
    const data = await res.json();
    setNotStarted(data.filter(g => g.status === 'not_started').map(g => ({ id: g.id, title: g.title, subtitle: g.wtp })));
    setStarted(data.filter(g => g.status === 'started').map(g => ({ id: g.id, title: g.title, stat1: g.percent_completed, stat2: g.hours_spent })));
    setCompleted(data.filter(g => g.status === 'completed').map(g => ({ id: g.id, title: g.title, stat1: g.rating, stat2: g.hours_spent })));
  }

  useEffect(() => { fetchGames(); }, []);

  // Add new game
  async function handleSubmitPopUpNewEntry() {
    if (wtpScore > 10 || wtpScore < 0) return alert('Score must be between 0–10');
    if (!gameName.trim() || wtpScore == null) return alert('Enter the values');
    await fetch(`${API}/games/`, {
      method: 'POST',
      headers: authHeaders(),
      body: JSON.stringify({ title: gameName.toUpperCase(), wtp: Number(wtpScore) })
    });
    setGameName(''); setWtpScore(''); setIsOpen(false);
    fetchGames();
  }

  // Move NS → Started
  async function handleSubmitNStoS(card) {
    await fetch(`${API}/games/${card.id}/status`, { method: 'PATCH', headers: authHeaders() });
    fetchGames();
  }

  // Move Started → Completed
  async function handleSubmitStoC(card) {
    if (givenRating > 10 || givenRating < 0) return alert('Score must be between 0–10');
    if (!givenRating) return alert('Enter the ratings');
    await fetch(`${API}/games/${card.id}`, {
      method: 'PATCH',
      headers: authHeaders(),
      body: JSON.stringify({ rating: Number(givenRating) })
    });
    await fetch(`${API}/games/${card.id}/status`, { method: 'PATCH', headers: authHeaders() });
    setIsStartedMove(false); setCardToMove(null); setGivenRating('');
    fetchGames();
  }

  // Delete game
  async function handleDelete(card) {
    await fetch(`${API}/games/${card.id}`, { method: 'DELETE', headers: authHeaders() });
    fetchGames();
  }

  // Edit not started
  async function handleEditNotStarted() {
    await fetch(`${API}/games/${editNotStarted.id}`, {
      method: 'PATCH',
      headers: authHeaders(),
      body: JSON.stringify({ wtp: editWtp !== '' ? Number(editWtp) : editNotStarted.subtitle })
    });
    setEditNotStarted(null); setEditWtp('');
    fetchGames();
  }

  // Edit started
  async function handleEditStarted() {
    await fetch(`${API}/games/${editCard.id}`, {
      method: 'PATCH',
      headers: authHeaders(),
      body: JSON.stringify({
        percent_completed: editPercent !== '' ? Number(editPercent) : editCard.stat1,
        hours_spent: editHours !== '' ? Number(editHours) : editCard.stat2
      })
    });
    setEditCard(null); setEditPercent(''); setEditHours('');
    fetchGames();
  }

  // Edit completed
  async function handleEditCompleted() {
    await fetch(`${API}/games/${editCompleted.id}`, {
      method: 'PATCH',
      headers: authHeaders(),
      body: JSON.stringify({
        rating: editRating !== '' ? Number(editRating) : editCompleted.stat1,
        hours_spent: editHoursSpent !== '' ? Number(editHoursSpent) : editCompleted.stat2
      })
    });
    setEditCompleted(null); setEditRating(''); setEditHoursSpent('');
    fetchGames();
  }

  return (
    <div className="dashboard-wrapper">
      <main className="main-content">
        <div className="page-title-box">
          <h1>KANBAN GAME MANAGER</h1>
        </div>

        <div className="kanban-board">

          {/* ── NOT STARTED ── */}
          <div className="kanban-column col-not-started">
            <div className="column-header">
              NOT_STARTED
              <button className="add-btn" onClick={() => setIsOpen(true)}>+</button>
            </div>

            {isOpen && (
              <div className="overlay" onClick={() => setIsOpen(false)}>
                <div className="popup" onClick={e => e.stopPropagation()}>
                  <div className="popup_header">ADD NEW GAME</div>
                  <p className="gamename">Enter name of the game</p>
                  <input type="text" className="gameinput" placeholder="Game name......" value={gameName} onChange={e => setGameName(e.target.value)} />
                  <p className="wtpScore">Enter your want to play score</p>
                  <input type="number" className="wtpscoreinput" value={wtpScore} placeholder="Want to play score out of 10......" onChange={e => setWtpScore(e.target.value)} />
                  <div className="popup-actions">
                    <button className="popupsubmit" onClick={handleSubmitPopUpNewEntry}>ADD GAME</button>
                    <button className="popupclose" onClick={() => setIsOpen(false)}>CLOSE</button>
                  </div>
                </div>
              </div>
            )}

            {notStarted.map(card => (
              <div className="game-card" key={card.id} onClick={() => setEditNotStarted(card)}>
                <div className="card-info">
                  <span className="card-title">{card.title}</span>
                  <span className="card-subtitle">want to play score: {card.subtitle}</span>
                </div>
                <div className="card-actions">
                  <button className="card-btn card-btn--move" onClick={e => { e.stopPropagation(); handleSubmitNStoS(card); }}>›</button>
                  <button className="card-btn card-btn--delete" onClick={e => { e.stopPropagation(); handleDelete(card); }}>✕</button>
                </div>
              </div>
            ))}
          </div>

          {editNotStarted && (
            <div className="overlay" onClick={() => setEditNotStarted(null)}>
              <div className="popup edit-popup" onClick={e => e.stopPropagation()}>
                <div className="popup_header">EDIT — {editNotStarted.title}</div>
                <p className="gamename">Want To Play Score</p>
                <input type="number" className="wtpscoreinput" placeholder={`Current: ${editNotStarted.subtitle}`} value={editWtp} onChange={e => setEditWtp(e.target.value)} />
                <div className="popup-actions">
                  <button className="popupsubmit" onClick={handleEditNotStarted}>SAVE</button>
                  <button className="popupclose" onClick={() => setEditNotStarted(null)}>CLOSE</button>
                </div>
              </div>
            </div>
          )}

          {/* ── STARTED ── */}
          <div className="kanban-column col-started">
            <div className="column-header">STARTED</div>
            {started.map(card => (
              <div className="game-card" key={card.id} onClick={() => setEditCard(card)}>
                <div className="card-info">
                  <span className="card-title">{card.title}</span>
                  <span className="card-subtitle">{card.stat1}% Completed</span>
                </div>
                <div className="card-right">
                  <span className="card-stat">{card.stat2} Hours Spent</span>
                  <div className="card-actions">
                    <button className="card-btn card-btn--move" onClick={e => { e.stopPropagation(); setCardToMove(card); setIsStartedMove(true); }}>›</button>
                    <button className="card-btn card-btn--delete" onClick={e => { e.stopPropagation(); handleDelete(card); }}>✕</button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {isStartedMove && (
            <div className="overlay" onClick={() => setIsStartedMove(false)}>
              <div className="popup rating-popup" onClick={e => e.stopPropagation()}>
                <div className="popup_header">MARK AS COMPLETED</div>
                <p className="rating-game-title">{cardToMove?.title}</p>
                <p className="gamename">Final Rating (0–10)</p>
                <input type="number" className="wtpscoreinput" placeholder="Rate this game out of 10......" value={givenRating} onChange={e => setGivenRating(e.target.value)} />
                <div className="popup-actions">
                  <button className="popupsubmit" onClick={() => handleSubmitStoC(cardToMove)}>SUBMIT</button>
                  <button className="popupclose" onClick={() => setIsStartedMove(false)}>CLOSE</button>
                </div>
              </div>
            </div>
          )}

          {editCard && (
            <div className="overlay" onClick={() => setEditCard(null)}>
              <div className="popup edit-popup" onClick={e => e.stopPropagation()}>
                <div className="popup_header">EDIT — {editCard.title}</div>
                <p className="gamename">% Completed</p>
                <input type="number" className="wtpscoreinput" placeholder={`Current: ${editCard.stat1}%`} value={editPercent} onChange={e => setEditPercent(e.target.value)} />
                <p className="gamename">Hours Spent</p>
                <input type="number" className="wtpscoreinput" placeholder={`Current: ${editCard.stat2} hrs`} value={editHours} onChange={e => setEditHours(e.target.value)} />
                <div className="popup-actions">
                  <button className="popupsubmit" onClick={handleEditStarted}>SAVE</button>
                  <button className="popupclose" onClick={() => setEditCard(null)}>CLOSE</button>
                </div>
              </div>
            </div>
          )}

          {/* ── COMPLETED ── */}
          <div className="kanban-column col-completed">
            <div className="column-header">COMPLETED.</div>
            {completed.map(card => (
              <div className="game-card" key={card.id} onClick={() => setEditCompleted(card)}>
                <div className="card-info">
                  <span className="card-title">{card.title}</span>
                  <span className="card-subtitle">rating: {card.stat1}/10</span>
                </div>
                <div className="card-right">
                  <span className="card-stat">{card.stat2} hours spent</span>
                  <div className="card-actions">
                    <button className="card-btn card-btn--delete" onClick={e => { e.stopPropagation(); handleDelete(card); }}>✕</button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {editCompleted && (
            <div className="overlay" onClick={() => setEditCompleted(null)}>
              <div className="popup edit-popup" onClick={e => e.stopPropagation()}>
                <div className="popup_header">EDIT — {editCompleted.title}</div>
                <p className="gamename">Rating</p>
                <input type="number" className="wtpscoreinput" placeholder={`Current: ${editCompleted.stat1}/10`} value={editRating} onChange={e => setEditRating(e.target.value)} />
                <p className="gamename">Hours Spent</p>
                <input type="number" className="wtpscoreinput" placeholder={`Current: ${editCompleted.stat2} hrs`} value={editHoursSpent} onChange={e => setEditHoursSpent(e.target.value)} />
                <div className="popup-actions">
                  <button className="popupsubmit" onClick={handleEditCompleted}>SAVE</button>
                  <button className="popupclose" onClick={() => setEditCompleted(null)}>CLOSE</button>
                </div>
              </div>
            </div>
          )}

        </div>
      </main>
    </div>
  );
}