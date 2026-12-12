import { useState } from "react";
import "./TrafficLight.css";

function TrafficLight() {
  const [currentLight, setCurrentLight] = useState("red");

  const messages = {
    red: "멈추세요!",
    yellow: "멈출 준비하세요!",
    green: "지나가세요!",
  };

  const changeLight = () => {
    if (currentLight === "red") {
      setCurrentLight("yellow");
    } else if (currentLight === "yellow") {
      setCurrentLight("green");
    } else if (currentLight === "green") {
      setCurrentLight("red");
    }
  };

  const reset = () => {
    setCurrentLight("red");
  };

  return (
    <main className="traffic-app">
      <h1>TRAFFIC LIGHT</h1>

      <div className="traffic-light">
        <div
          className={`light red ${currentLight === "red" ? "active" : ""}`}
        ></div>
        <div
          className={`light yellow ${currentLight === "yellow" ? "active" : ""}`}
        ></div>
        <div
          className={`light green ${currentLight === "green" ? "active" : ""}`}
        ></div>
      </div>

      <p className="message">{messages[currentLight]}</p>

      <div className="actions">
        <button type="button" onClick={changeLight}>
          신호 변경하기
        </button>
        <button type="button" onClick={reset}>
          초기화
        </button>
      </div>
    </main>
  );
}

export default TrafficLight;
