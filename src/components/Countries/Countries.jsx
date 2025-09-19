import { use, useState } from "react";
import Country from "../Country/Country";

const Countries = ({ countriesPromise }) => {
  const countriesData = use(countriesPromise);
  const countries = countriesData.countries;

  const [visitedCountries, setVisitedCountries] = useState([]);
  const handleVisitedCountries = (country) => {
    console.log("clicked", country);
  };

  return (
    <div>
      <h3 className="text-3xl text-amber-500 text-center mb-5">Countries</h3>
      <h3 className="text-3xl text-green-600 text-center mb-5">
        Total Country Visited:
      </h3>

      <div className="grid grid-cols-3 gap-2.5">
        {countries.map((country) => (
          <Country
            key={country.ccn3.ccn3}
            country={country}
            handleVisitedCountries={handleVisitedCountries}
          ></Country>
        ))}
      </div>
    </div>
  );
};

export default Countries;
