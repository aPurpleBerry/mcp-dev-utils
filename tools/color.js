import { z } from "zod";

export const colorTools = [
  {
    name: "rgbToHex",
    inputSchema: z.object({
      r: z.number().min(0).max(255).describe("Red value (0-255)"),
      g: z.number().min(0).max(255).describe("Green value (0-255)"),
      b: z.number().min(0).max(255).describe("Blue value (0-255)"),
    }),
    execute: async ({ r, g, b }) => {
      const toHex = (n) => n.toString(16).padStart(2, "0");
      const hex = `#${toHex(r)}${toHex(g)}${toHex(b)}`;
      return { content: [{ type: "text", text: hex }] };
    }
  }
];
