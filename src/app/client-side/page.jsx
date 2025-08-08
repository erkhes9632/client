"use client";

import { useEffect, useState } from "react";
import NotFound from "../_components/NotFoundCompontes";
import True from "../_components/TrueCompontes";

const Page = () => {
  const [countries, setCountries] = useState([]);
  const [inputValue, setInputValue] = useState("");

  const handleChange = (event) => {
    setInputValue(event.target.value);
  };
  const filteredCountries = countries.filter((country) =>
    country.name.common.toLowerCase().includes(inputValue.toLowerCase())
  );
  const fetchData = async () => {
    const response = await fetch(
      "https://restcountries.com/v3.1/independent?status=true",
      {
        method: "GET",
      }
    );
    const data = await response.json();
    setCountries(data);
  };
  console.log(countries);

  useEffect(() => {
    fetchData();
  }, []);
  return (
    <div className="p-5">
      <div className=" border-b-1 text-3xl">Flags of the World</div>
      <div className="flex  place-content-between mt-6">
        <div className="text-decoration-line: underline text-xl">
          {filteredCountries.length} countries in the world right now
        </div>
        <input
          className="rounded-full  border border-indigo-600; bg-blue-300 text-base"
          placeholder="Country name ..."
          value={inputValue}
          onChange={handleChange}
        />
      </div>
      <div className="w-screen flex justify-center mt-9">
        <div className="flex flex-wrap gap-7 w-screen border-style: solid ">
          {filteredCountries.length > 0 ? (
            <True filteredCountries={filteredCountries} />
          ) : (
            <NotFound />
          )}
        </div>
      </div>
    </div>
  );
};

export default Page;
