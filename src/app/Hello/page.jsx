import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>Тоолуур: {count}</p>
      <button onClick={() => setCount(count + 1)}>Нэмэх</button>
    </div>
  );
}

export default Counter;
