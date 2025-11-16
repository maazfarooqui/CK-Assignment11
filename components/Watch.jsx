import { useEffect, useState } from "react";

function Watch() {
  const [time, setTime] = useState(new Date().toLocaleTimeString());

  useEffect(() => {
    const id = setInterval(() => {
      setTime(new Date().toLocaleTimeString());
    }, 1000);

    return () => clearInterval(id);
  }, []);

  return (
    <>
      <h2>Digital Watch</h2>
      <h1>{time}</h1>
    </>
  );
}

export default Watch;
