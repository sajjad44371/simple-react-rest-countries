import { useState } from "react";

const Country = ({
  country,
  handleVisitedCountries,
  handleAddVisitedFlags,
}) => {
  const [visited, setVisited] = useState(false);

  const handleButton = () => {
    // toggle: visited and not visited
    // 1.
    // if (visited) {
    //   setVisited(false);
    // } else {
    //   setVisited(true);
    // }
    //2.
    // setVisited(visited ? false : true);
    //3.
    setVisited(!visited);
    handleVisitedCountries(country);
  };
  return (
    <div
      className={`border-1 border-amber-700 rounded-2xl p-5 mt-2.5 ${
        visited && "bg-cyan-200 text-red-400"
      }`}
    >
      <img src={country.flags.flags.png} alt={country.flags.flags.alt} />
      <h3 className="text-xl">Name: {country.name.common}</h3>
      <h3>Capital: {country.capital.capital}</h3>
      <h3>Population: {country.population.population}</h3>
      <p>{country.area.area > 500000 ? "Big Country" : "Small Country"}</p>
      <button onClick={handleButton} className="mt-5 ">
        {visited ? "Visited" : "Not Visited"}
      </button>
      <button
        onClick={() => {
          handleAddVisitedFlags(country.flags.flags.png);
        }}
      >
        Add flag
      </button>
    </div>
  );
};

export default Country;
