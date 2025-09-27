import { useState, type FormEvent } from "react";
import { usePlanCitySprint } from "@/baml_client/react/hooks" ;
import { CityGuide, Highlight } from "@/baml_client/types";

const defaultCity = "Lisbon";
const defaultVibe = "sunset strolls with creative energy";

export default function App() {
  const [city, setCity] = useState(defaultCity);
  const [vibe, setVibe] = useState(defaultVibe);

  const { isLoading, error, streamData, mutate } = usePlanCitySprint({ stream: true });

  const errorMessage = error?.message ?? "Unknown error";
  // const highlights = guide?.highlights ?? (guide?.highlight ? [guide.highlight] : []);

  return (
    <main>
      <form onSubmit={(event) => { event.preventDefault(); mutate(city, vibe) }}>
        <label>
          City
          <input
            value={city}
            onChange={(event) => setCity(event.target.value)}
            placeholder="City name"
            required
          />
        </label>
        <label>
          Vibe
          <input
            value={vibe}
            onChange={(event) => setVibe(event.target.value)}
            placeholder="Describe the mood"
            required
          />
        </label>
        <button type="submit" disabled={isLoading}>
          {isLoading ? "Designing sprint..." : "Generate City Sprint"}
        </button>
      </form>

      <div className="status-grid">
        <svg viewBox="0 0 24 24" fill="none">
          <path
            d="M12 21c4.971 0 9-4.029 9-9s-4.029-9-9-9-9 4.029-9 9 4.029 9 9 9Z"
            stroke="rgba(239,241,255,0.4)"
            strokeWidth="1.5"
          />
          <path
            d="M9 12.2 11.2 14.4 15 9.8"
            stroke="rgba(171,219,255,0.9)"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <span>
          Typed contracts from BAML make it effortless to reshape the UI — try
          changing `highlight` to `highlights[]` in the schema.
        </span>
      </div>

      {error && <p className="image-prompt">{errorMessage}</p>}

      {streamData && (
        <section className="guide">
          <div className="hero">
            <h1>{streamData.hero_title}</h1>
            <p>{streamData.hero_subtitle}</p>
          </div>

          <div className={`highlights-grid ${streamData.highlights.length > 1 ? "multi" : ""}`}>
            {streamData.highlights.map((item, index) => (
              <article className="highlight-card" key={item.name + index}>
                <div>
                  <h2>{item.name}</h2>
                  <p>{item.details}</p>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
