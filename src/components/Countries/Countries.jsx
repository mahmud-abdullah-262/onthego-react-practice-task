import React, { use, useState } from 'react';
import Country from '../country/Country';
import './countries.css'

const Countries = ({fetchPromise}) => {
  const [visitedCountries, setVisitedCountries] = useState([]);

  const handleVisitedCountries = (country) => {
    const newVisitedCountries = [...visitedCountries, country];
   
    setVisitedCountries(newVisitedCountries);
  }

  const [visitedFlags, setVisitedFlags] = useState([]);
  const handleVisitedFlags = (flag) => {
    console.log("flag need to be added", flag)
    const newVisitedFlags = [...visitedFlags, flag];
    setVisitedFlags(newVisitedFlags)
  }
  

  const data = use(fetchPromise)
  const countries = data.countries;
  return (
    <div>
      <h1>All country Will here: {countries.length}</h1>
      <h2>Visited Countries: {visitedCountries.length} </h2>
      <ol>{
      visitedCountries.map(country => <li key={country.ccn3.ccn3}>{country.name.common}</li>)
      }</ol>
      <div className='visited-flags'>
      {
        visitedFlags.map(flag => <img key={flag} src={flag}></img>)
      }
      </div>
     <div className='countries'>
       {
        countries.map(country => <Country 
          key={country.ccn3.ccn3} 
          country={country} 
          handleVisitedCountries={handleVisitedCountries} 
          handleVisitedFlags={handleVisitedFlags}
          ></Country>)
      }
     </div>
    </div>
  );
};

export default Countries;