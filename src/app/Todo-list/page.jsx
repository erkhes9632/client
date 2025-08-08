"use client";
import { useState } from "react";

const page = () => {
  const [inputValue, setInputValue] = useState("");
  const [Lists, setLists] = useState([]);

  const handleChange = (event) => {
    setInputValue(event.target.value);
  };
  console.log(inputValue);

  const handleSubmit = () => {
    if (inputValue === "") return "";

    if( ){
 setLists(
      Lists.filter((list) => {
        return list.id !== id;
      })
    );
    }

    setLists([...Lists, { task: inputValue, id: Date.now() }]);
    setInputValue("");
  };
  const Deletelist = (id) => {
    setLists(
      Lists.filter((list) => {
        return list.id !== id;
      })
    );
  };

  return (
    <div>
      <input
        className="rounded-full  border border-indigo-600; bg-blue-500 text-lg"
        placeholder="Add List ..."
        value={inputValue}
        onChange={handleChange}
      />
      <button
        className="border-2 rounded-full w-10 bg-blue-500 ml-2"
        onClick={handleSubmit}
      >
        Add
      </button>
      <div>
        {Lists.map((value, index) => {
          return (
            <span
              key={index}
              className="border-2 bg-blue-400 place-content-between w-100 flex mt-2"
            >
              <span className="text-lg" key={index}>
                {value.task}
              </span>
              <button
                className="border-2 w-20 rounded-full bg-cyan-400"
                onClick={() => handleSubmit(value.id)}
              >
                Edit
              </button>
              <button
                className="border-2 w-20 rounded-full bg-red-500"
                onClick={() => Deletelist(value.id)}
              >
                Delete
              </button>
            </span>
          );
        })}
      </div>
    </div>
  );
};
export default page;
