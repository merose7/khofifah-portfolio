import { documents } from "./documents";
import { pages } from "./pages";
import { projects } from "./projects";
import { testing } from "./testing";
import { ui } from "./ui";

/**
 * English to Indonesian. `ui` is also sent to the browser, so it holds only the
 * text of client components. The other files are used while the site is built.
 */
export const dictionary = { ...documents, ...testing, ...projects, ...pages, ...ui };
