const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const envPath = path.join(root, ".env");
const configPath = path.join(root, "js", "config.js");
const distPath = path.join(root, "dist");
const startMarker = "/* PUBLIC_ENV_START */";
const endMarker = "/* PUBLIC_ENV_END */";

const publicKeys = [
  "CANDIDATE_FIRST_NAME",
  "CANDIDATE_LAST_NAME",
  "CANDIDATE_FULL_NAME",
  "CANDIDATE_MONOGRAM",
  "OPENING_ENVELOPE_IMAGE",
  "HERO_BACKGROUND_VIDEO",
  "INVITATION_TITLE",
  "INVITATION_SUBTITLE",
  "INSTITUTION_NAME",
  "INSTITUTION_SHORT",
  "ACADEMIC_YEAR",
  "DEFENSE_TARGET_DATE_ISO",
  "DEFENSE_DATE_DISPLAY",
  "DEFENSE_TIME_DISPLAY",
  "RSVP_DEADLINE",
  "VENUE_NAME",
  "VENUE_ROOM",
  "VENUE_ADDRESS",
  "VENUE_MAP_EMBED_URL",
  "VENUE_MAP_DIRECT_URL",
  "WELCOME_HEADLINE",
  "WELCOME_SUBHEADLINE",
  "WELCOME_MESSAGE",
  ...Array.from({ length: 10 }, (_, index) => {
    const number = index + 1;
    return [`SCHEDULE_${number}_TIME`, `SCHEDULE_${number}_LABEL`];
  }).flat(),
  "DRESS_CODE_TITLE",
  "DRESS_CODE_TEXT",
  "GUEST_NOTE_TITLE",
  "GUEST_NOTE_TEXT",
  "RSVP_TITLE",
  "RSVP_SUBTITLE",
  "RSVP_MODAL_TITLE",
  "RSVP_CONTACT_EMAIL",
  "FOOTER_CLOSING_LINE",
  "FOOTER_SIGNATURE",
  "COLOR_BURGUNDY",
  "COLOR_DARK_BURGUNDY",
  "COLOR_IVORY",
  "COLOR_CHAMPAGNE",
  "COLOR_GOLD",
];

function parseDotEnv(contents) {
  const parsed = {};
  for (const rawLine of contents.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith("#")) continue;
    const separator = line.indexOf("=");
    if (separator < 0) continue;

    const key = line.slice(0, separator).trim();
    let value = line.slice(separator + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    parsed[key] = value.replace(/\\n/g, "\n");
  }
  return parsed;
}

const fileEnv = fs.existsSync(envPath)
  ? parseDotEnv(fs.readFileSync(envPath, "utf8"))
  : {};
const publicEnv = {};
for (const key of publicKeys) {
  if (process.env[key] !== undefined) {
    publicEnv[key] = process.env[key];
  } else if (Object.prototype.hasOwnProperty.call(fileEnv, key)) {
    publicEnv[key] = fileEnv[key];
  }
}

const config = fs.readFileSync(configPath, "utf8");
const start = config.indexOf(startMarker);
const end = config.indexOf(endMarker, start + startMarker.length);
if (start < 0 || end < 0) {
  throw new Error("Could not find the public environment markers in js/config.js");
}

const generatedBlock = [
  startMarker,
  `window.INVITATION_ENV = ${JSON.stringify(publicEnv, null, 2)};`,
  endMarker,
].join("\n");
const updatedConfig =
  config.slice(0, start) +
  generatedBlock +
  config.slice(end + endMarker.length);
fs.writeFileSync(configPath, updatedConfig, "utf8");

fs.mkdirSync(distPath, { recursive: true });
for (const entry of ["index.html", "assets", "css", "js"]) {
  fs.cpSync(path.join(root, entry), path.join(distPath, entry), {
    recursive: true,
    force: true,
  });
}

console.log(`Built static site in ${distPath}`);
