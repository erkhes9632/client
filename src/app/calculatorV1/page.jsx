"use client";

import { useEffect, useState } from "react";

const Page = () => {
  const [count1, setCount1] = useState(0);
  const [count2, setCount2] = useState(0);
  const [select, setSelect] = useState("+");
  const [result, setResult] = useState();

  console.log(count1);
  console.log(count2);
  console.log(select);
  console.log(result);

  const calculat = () => {
    const num1 = parseFloat(count1);
    const num2 = parseFloat(count2);

    if (select === "+") {
      setResult(num1 + num2);
    } else if (select === "-") {
      setResult(num1 - num2);
    } else if (select === "*") {
      setResult(num1 * num2);
    } else if (select === "/") {
      setResult(num1 / num2);
    }
  };

  useEffect(() => {
    calculat();
  }, [count1, count2, select]);

  return (
    <div className=" flex gap-5 m-10">
      <input
        type="number"
        placeholder="Number1..."
        value={count1}
        onChange={(e) => setCount1(e.target.value)}
        className="border-2"
      />

      <select onChange={(e) => setSelect(e.target.value)} className="border-2">
        <option value="+">+</option>
        <option value="-">-</option>
        <option value="*">*</option>
        <option value="/">/</option>
      </select>

      <input
        type="number"
        placeholder="Number2..."
        value={count2}
        onChange={(e) => setCount2(e.target.value)}
        className="border-2"
      />
      <button onClick={() => calculat()} className="border-2">
        =
      </button>
      <span className="border-2">Result: {result}</span>
    </div>
  );
};

export default Page;
