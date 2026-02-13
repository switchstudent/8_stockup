import themeSwitcher from "./lib/theme-switcher.js";
import router from "./route.js";
import pantryAPI from "./api/pantry.mock.server.js";

router.start();

pantryAPI();

function initializeThemeSwitcher() {
  themeSwitcher();
}
document.addEventListener("DOMContentLoaded", initializeThemeSwitcher);
