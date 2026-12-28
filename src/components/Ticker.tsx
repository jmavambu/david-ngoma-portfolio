import { tickerItems } from "../data";

export default function Ticker() {
  const group = (
    <div className="ticker__group" aria-hidden="true">
      {tickerItems.map((item) => (
        <span className="ticker__item" key={item}>
          {item}
          <span className="ticker__diamond" />
        </span>
      ))}
    </div>
  );

  return (
    <div className="ticker" aria-label="Areas of expertise">
      <div className="ticker__track">
        {group}
        {group}
      </div>
    </div>
  );
}
