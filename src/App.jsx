import React, { useState } from 'react';

export default function App() {
  const [question, setQuestion] = useState('');
  const [translation, setTranslation] = useState('');
  const [answer, setAnswer] = useState('');
  const [feedback, setFeedback] = useState('');
  const [translate, setTranslate] = useState(false);

  const fetchQuestion = async () => {
    const res = await fetch('/api/generate-question', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ level: 'Beginner', translate }),
    });
    const data = await res.json();
    setQuestion(data.question);
    setTranslation(data.translation || '');
    setFeedback('');
    setAnswer('');
  };

  const checkAnswer = async () => {
    const res = await fetch('/api/check-answer', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ question, answer }),
    });
    const data = await res.json();
    setFeedback(data.feedback);
  };

  return (
    <div className="app">
      <h1>English Tutor</h1>

      <label>
        <input type="checkbox" checked={translate} onChange={e => setTranslate(e.target.checked)} />
        Μετάφραση
      </label>

      <button onClick={fetchQuestion}>Next Question</button>

      <div>
        <p><strong>Question:</strong> {question}</p>
        {translate && translation && <p className="translation">{translation}</p>}
      </div>

      <input type="text" value={answer} onChange={e => setAnswer(e.target.value)} placeholder="Your answer" />
      <button onClick={checkAnswer}>Submit</button>

      {feedback && <div className="feedback">{feedback}</div>}
    </div>
  );
}
