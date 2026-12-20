import { describe, expect, it } from "vitest";
import {
  API_KEY_FLEET,
  DEFAULT_FLEET,
  EXPERIENTIAL_API_INSTANCE,
  PRODUCT_FLEET_ADDITIONS,
} from "./instance-fleets.ts";

describe("Experiential Labs model connection", () => {
  it("exposes only GPT-6.3 Astra on the hosted OpenAI-compatible endpoint", () => {
    const expected = {
      driver: "openai-compat",
      displayName: "Experiential Labs",
      access: "api",
      config: {
        url: "https://api.experientiallabs.ai/v1",
        apiKeyEnv: "EXPLABS_API_KEY",
        catalog: "openai",
        managedModels: ["gpt-6.3-astra"],
      },
    };
    expect(API_KEY_FLEET[EXPERIENTIAL_API_INSTANCE]).toEqual(expected);
    expect(DEFAULT_FLEET[EXPERIENTIAL_API_INSTANCE]).toEqual(expected);
    expect(PRODUCT_FLEET_ADDITIONS).toHaveProperty(EXPERIENTIAL_API_INSTANCE, expected);
  });
});
