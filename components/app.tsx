"use client";

import { useState, type FormEvent } from "react";
import { usePlanCitySprint } from "@/baml_client/react/hooks";
import { CityGuide, Highlight } from "@/baml_client/types";

const defaultCity = "Lisbon";
const defaultVibe = "sunset strolls with creative energy";

export default function App() {
  const [city, setCity] = useState(defaultCity);
  const [vibe, setVibe] = useState(defaultVibe);

  const { isLoading, error, data, mutate } = usePlanCitySprint({
    stream: true,
  });

  const errorMessage = error?.message ?? "Unknown error";
  const streamData = data;
  // const highlights = guide?.highlights ?? (guide?.highlight ? [guide.highlight] : []);

  return (
    <div>
      <div>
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
        <button
          onClick={() => {
            mutate(city, vibe);
          }}
          disabled={isLoading}
        >
          {isLoading ? "Designing sprint..." : "Generate City Sprint"}
        </button>
      </div>

      {error && <p className="image-prompt">{errorMessage}</p>}

      {streamData && (
        <section className="guide">
          <div className="hero">
            <h2>{streamData.hero_title}</h2>
            <p>{streamData.hero_subtitle}</p>
          </div>

          <div
            className={`highlights-grid ${streamData.highlights.length > 1 ? "multi" : ""}`}
          >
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
    </div>
  );
}
