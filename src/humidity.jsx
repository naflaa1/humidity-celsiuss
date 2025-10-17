import React, { useState, useMemo } from "react";

const calculateAirTemperature = (rh, dewPoint) => {
  if (rh <= 0 || rh > 100) return NaN;

  const A = 17.625;
  const B = 243.04;
  const alpha = (A * dewPoint) / (B + dewPoint);
  const logRH = Math.log(rh / 100);
  const numerator = B * (alpha - logRH);
  const denominator = A + logRH - alpha;

  return numerator / denominator;
};

const TemperatureCalculator = ({ initialHumidity = 50, initialDewPoint = 10 }) => {
  const [humidity, setHumidity] = useState(initialHumidity);
  const [dewpoint, setDewPoint] = useState(initialDewPoint);
  const [error, setError] = useState(null);

  const handleHumidityChange = (e) => {
    const value = Number(e.target.value);
    if (value < 0.1 || value > 100) {
      setError("Relative Humidity must be between 0.1 and 100");
      setHumidity(value);
    } else {
      setError(null);
      setHumidity(value);
    }
  };

  const temperature = useMemo(() => calculateAirTemperature(humidity, dewpoint), [humidity, dewpoint]);
  const displayTemp = isNaN(temperature) ? "Invalid input" : `${temperature.toFixed(2)} °C`;

  return (
    <div className="temperature-calculator">
      <h2>
        Temperature Calculation from RH and T<sub>d</sub>
      </h2>

      <label htmlFor="humidityInput">
        Relative Humidity (RH) in %:
      </label>
      <input
        id="humidityInput"
        type="number"
        value={humidity}
        onChange={handleHumidityChange}
        min="0.1"
        max="100"
        step="0.1"
      />
      {error && <div className="error-message">{error}</div>}

      <br />

      <label htmlFor="dewPointInput">
        Dew Point (T<sub>d</sub>) in °C:
      </label>
      <input
        id="dewPointInput"
        type="number"
        value={dewpoint}
        onChange={(e) => setDewPoint(Number(e.target.value))}
        step="0.1"
      />

      <h3>
        Air Temperature (T): {displayTemp}
      </h3>
    </div>
  );
};

export default TemperatureCalculator;
