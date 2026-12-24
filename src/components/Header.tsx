import { useState } from "react";

function Header() {
  const [isOpen, setIsOpen] = useState(false);
  function handleToggle() {
    setIsOpen((prev) => !prev);
  }
  return (
    <div>
      <img src="/assets/images/logo.svg" 
            alt="app icon" />
      <div>
        <button type="button" 
                onClick={handleToggle} 
                aria-expanded={isOpen}>
          <img src="/assets/images/icon-units.svg" 
                alt="units icon" />
          <span>Units</span>
          <img src="/assets/images/icon-dropdown.svg" 
                alt="dropdown icon" />
        </button>
        <form action="#">
          <fieldset>
            <legend>Temperature</legend>
            <input
              type="radio"
              id="celsius"
              name="temperature"
              value={"celsius"}
              defaultChecked
            />
            <label htmlFor="celsius">Celsius (℃)</label>
            <input
              type="radio"
              id="fahrenheit"
              name="temperature"
              value={"fahrenheit"}
            />
            <label htmlFor="fahrenheit">Fahrenheit (℉)</label>
          </fieldset>
          <fieldset>
            <legend>Wind Speed</legend>
            <input
              type="radio"
              id="Kmh"
              name="windSpeed"
              value={"km/h"}
              defaultChecked
            />
            <label htmlFor="Kmh"> Km/h</label>
            <input type="radio" id="mph" name="windSpeed" value={"mph"} />
            <label htmlFor="mph">mph</label>
          </fieldset>
          <fieldset>
            <legend>Precipitation</legend>
            <input
              type="radio"
              id="mm"
              name="precipitation"
              value={"millimeters"}
              defaultChecked
            />
            <label htmlFor="mm">Millimeters (mm)</label>
            <input type="radio" id="in" name="precipitation" value={"inches"} />
            <label htmlFor="in">Inches (in)</label>
          </fieldset>
        </form>
      </div>
    </div>
  );
}
export default Header;
