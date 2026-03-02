import React, { useState, useEffect } from 'react';
import { questions } from './questions'; // Check this line carefully!
import './App.css';

function App() {
  const [dailySet, setDailySet] = useState([]);

  useEffect(() => {
    // Safety check: if questions is undefined, don't run the logic
    if (!questions) {
      console.error("The questions array was not found!");
      return;
    }

    const now = new Date();
    const start = new Date(now.getFullYear(), 0, 0);
    const diff = now - start;
    const oneDay = 1000 * 60 * 60 * 24;
    const dayOfYear = Math.floor(diff / oneDay);

    const questionsPerDay = 3;
    const total = questions.length;
    let startIndex = (dayOfYear * questionsPerDay) % total;
    
    let selected = [];
    for (let i = 0; i < questionsPerDay; i++) {
      let index = (startIndex + i) % total;
      selected.push(questions[index]);
    }
    setDailySet(selected);
  }, []);

  // If questions are missing, show this message instead of a blank screen
  if (!questions || questions.length === 0) {
    return <div style={{padding: "50px", textAlign: "center"}}><h1>Error: questions.js not found or empty!</h1></div>;
  }

  return (
    <div className="App">
      <header className="header">
        <h1>Spring Boot Interview Mastery</h1>
        <div className="date-badge">{new Date().toDateString()}</div>
      </header>

      <div className="container">
        {dailySet.map((item, index) => (
          <div key={item.id} className="card">
            <div className="card-header">
              <span className="index">0{index + 1}</span>
              <h2>{item.title}</h2>
            </div>
            <div className="card-body">
              <p><strong>Explanation:</strong> {item.explanation}</p>
              <div className="code-box">
                <pre><code>{item.code}</code></pre>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;