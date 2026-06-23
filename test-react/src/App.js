import React from "react";
import "./App.css";

// FloatingBall component
const FloatingBall = () => {
  const left = Math.random() * 90 + "%"; // random horizontal position
  const delay = Math.random() * 5 + "s"; // random animation delay

  return <div className="ball" style={{ left, animationDelay: delay }}></div>;
};

function App() {
  const balls = Array.from({ length: 10 }); // 10 balls
  return (
    <div className="App">
      {balls.map((_, idx) => (
        <FloatingBall key={idx} />
      ))}
    </div>
  );
}

export default App;