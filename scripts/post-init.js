import { execSync } from "child_process";

/**
 * Keeps An Stable Expo Version Updated
 */
execSync("npx expo upgrade --non-interactive", {
  stdio: "inherit"
});