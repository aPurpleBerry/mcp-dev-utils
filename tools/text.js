import { z } from "zod";

export const textTools = [
  {
    name: "convertCase",
    inputSchema: z.object({
      text: z.string().describe("Text to convert"),
      style: z.enum(["camel", "kebab", "snake"]).describe("Target naming style")
    }),
    execute: async ({ text, style }) => {
      let result = "";
      const toCamel = (str) => str.replace(/[-_](.)/g, (_, c) => c.toUpperCase()).replace(/^(.)/, c => c.toLowerCase());
      const toKebab = (str) => str.replace(/([a-z])([A-Z])/g, "$1-$2").replace(/_/g, "-").toLowerCase();
      const toSnake = (str) => str.replace(/([a-z])([A-Z])/g, "$1_$2").replace(/-/g, "_").toLowerCase();

      if (style === "camel") result = toCamel(text);
      if (style === "kebab") result = toKebab(text);
      if (style === "snake") result = toSnake(text);

      return { content: [{ type: "text", text: result }] };
    }
  }
];
