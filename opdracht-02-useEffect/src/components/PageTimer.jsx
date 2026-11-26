import { useState, useEffect } from "react";

const PageTimer = () => {
  const [seconds, setSeconds] = useState(0);
  useEffect(() => {
    const intervalId = setInterval(() => {
      setSeconds(seconds + 1);
        document.title = `Je bent er al ${seconds} seconden!`;
    }, 1000);
    return () => clearInterval(intervalId);
  }, [seconds]);

  return <p className="timer-text">Je bent al <strong>{seconds}</strong> seconden op deze pagina.</p>;
};

export default PageTimer;

