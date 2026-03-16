import React, { useState } from 'react';
import './country.css'

const Country = ({country, handleVisitedCountries, handleVisitedFlags}) => {
  const currencies = country?.currencies?.currencies ? Object.values(country.currencies.currencies)[0] : null
  
  const [visited, setVisited] = useState(false)
  
  const handleVisited = () => {
    setVisited(!visited);
    
    handleVisitedCountries(country)
  }

  return (
    <div className={`country ${visited && 'visited'}`}>
      <img className='img' src={country.flags.flags.png} alt={country.flags.flags.alt} />
      <h4>Name: {country.name.common}</h4>
      <p>populations: {country.population.population}</p>
      <p>Capital: {country.capital.capital}</p>
      <p>Currency: {currencies?.name}</p>
      <p>area: {country.area.area}</p> <p>{country.area.area > 300000 ? 'Big Country' : 'Small Country'}</p>

      <button className='btn' onClick={handleVisited}>
        {visited ? 'visited' : 'not visited'}
        </button> 
        <button className='btn' onClick={() => {handleVisitedFlags(country.flags.flags.png)}}>Add visited flag</button>
    </div>
  );
};

export default Country;