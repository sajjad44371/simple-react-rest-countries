import { use, useState } from "react";
import Country from "../Country/Country";

const Countries = ({ countriesPromise }) => {
  const countriesData = use(countriesPromise);
  const countries = countriesData.countries;

  const [visitedCountries, setVisitedCountries] = useState([]);
  const [addVisitedFlags, setAddVisitedFlags] = useState([]);

  const handleVisitedCountries = (country) => {
    const newVisitedCountries = [...visitedCountries, country];
    setVisitedCountries(newVisitedCountries);
  };

  const handleAddVisitedFlags = (flags) => {
    const newVisitedFlags = [...addVisitedFlags, flags];
    setAddVisitedFlags(newVisitedFlags);
  };

  return (
    <div>
      <h3 className="text-3xl text-amber-500 text-center mb-5">Countries</h3>
      <h3 className="text-3xl text-green-600 text-center mb-5">
        Total Country Visited: {visitedCountries.length}
      </h3>
      <h3>Visited Countries: </h3>
      {visitedCountries.map((country) => (
        <li key={country.cca3.cca3}>{country.name.common}</li>
      ))}

      <h3 className="mt-5">Visited flags: {addVisitedFlags.length}</h3>
      <div className="flex gap-5">
        {addVisitedFlags.map((flag, index) => (
          <img key={index} src={flag}></img>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-2.5">
        {countries.map((country) => (
          <Country
            key={country.ccn3.ccn3}
            country={country}
            handleVisitedCountries={handleVisitedCountries}
            handleAddVisitedFlags={handleAddVisitedFlags}
          ></Country>
        ))}
      </div>
    </div>
  );
};

export default Countries;
