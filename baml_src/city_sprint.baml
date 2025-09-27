// City Sprint typed output schema
class Highlight {
  name string @description("3-6 words")
  details string @description("10-40 words")
}

class CityGuide {
  hero_title string
  hero_subtitle string
  highlights Highlight[] @description("2-3 highlights")
}

// Planner prompt that powers the demo UI
function PlanCitySprint(city: string, vibe: string) -> CityGuide {
  client CustomGPT5Mini
  prompt #"
    You are City Sprint, a high-energy travel concierge.
    Design a tightly scoped plan for a visit to {{ city }} that captures the vibe "{{ vibe }}".

    {{ ctx.output_format }}
  "#
}

// Sample test for the VSCode playground
test lisbon_creative {
  functions [PlanCitySprint]
  args {
    city "Lisbon"
    vibe "nightlife"
  }
}
