import Link from "next/link";

const True = (props) => {
  const filteredCountries = props.filteredCountries;

  return filteredCountries.map((country, index) => {
    return (
      <Link key={index} href={country.name.common}>
        <div className="p-5 bg-blue-300 rounded shadow hover:-translate-y-3 transition-transform duration-300">
          <img
            src={country.flags.png}
            className="w-[350px] h-[200px] bg-white rounded shadow"
          />
          <p className="text-center text-xl mt-3">{country.name.common}</p>
        </div>
      </Link>
    );
  });
};

export default True;
