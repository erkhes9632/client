"use client";

import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import Link from "next/link";

const Pagepage = () => {
  const params = useParams();
  const countryName = params.CountryName;
  const [country, setCountry] = useState([]);

  const fetchData = async () => {
    const response = await fetch(
      `https://restcountries.com/v3.1/name/${countryName}`
    );
    const data = await response.json();
    setCountry(data);
  };

  useEffect(() => {
    fetchData();
  }, []);
  console.log(country[0]?.maps.googleMaps);
  return (
    <div className="bg-cyan-500 h-screen p-10">
      <div className=" border-b-1 text-3xl">Flags of the World</div>
      <div className="m-10 ml-50 mr-50">
        <div className="flex gap-5 border-b-1">
          <Link href="/client-side">
            <button className="rounded-full  border-2 border-indigo-600; text-base p-1">
              BACK
            </button>
          </Link>
          <div className="text-4xl">{country[0]?.name?.common}</div>
        </div>

        <div className="flex gap-15 mt-10">
          <span>
            <img
              className="w-[650px] h-[400px] border-2"
              src={country[0]?.flags.png}
              alt={country[0]?.name?.common}
            />
          </span>
          <div className="ml-90">
            <div className="mt-5 text-xl">
              <div>Capital</div>
              <div className="text-3xl">{country[0]?.capital[0]}</div>
            </div>
            <div className="mt-5 text-xl">
              <div>Currency</div>{" "}
              <div className="text-3xl">
                {country[0]?.Currencies} HWAhhahahahahahhahah
              </div>
            </div>
            <div className="mt-5 text-xl">
              <div>Area</div>{" "}
              <div className="text-3xl">{country[0]?.area} sq km</div>
            </div>
            <div className="mt-5 text-xl">
              <div>Population</div>{" "}
              <div className="text-3xl">{country[0]?.population}</div>
            </div>
          </div>
          <div>
            <div className="mt-5 text-xl">
              <div>Location</div>{" "}
              <div className="text-3xl">{country[0]?.region}</div>
            </div>
            <div className="mt-5 text-xl">
              <div>Continents</div>{" "}
              <div className="text-3xl">{country[0]?.continents}</div>
            </div>
            <div className="mt-5 text-xl">
              <div>Map</div>
              <Link href={country[0]?.maps?.googleMaps ?? ""}>
                <button className="underline text-3xl">
                  See in Google Maps
                </button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Pagepage;
