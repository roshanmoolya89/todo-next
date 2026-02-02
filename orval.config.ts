import { defineConfig } from "orval";
import { API_URL } from "./src/constants/env";

export default defineConfig({
  nodeTodo: {
    input: `${API_URL}/swagger/docs`,
    output: {
      target: "./src/api",
      client: "fetch",
      mode: "tags-split",
      clean: true,
      prettier: true,
    },
  },
});
