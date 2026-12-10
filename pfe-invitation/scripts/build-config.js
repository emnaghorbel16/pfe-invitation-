const fs = require("node:fs");
const path = require("node:path");

const projectRoot = path.resolve(__dirname, "..");
const outputRoot = path.join(projectRoot, "dist");
const envPath = path.join(projectRoot, ".env");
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

for (let index = 1; index <= 10; index += 1) {
  publicKeys.push(`SCHEDULE_${index}_TIME`, `SCHEDULE_${index}_LABEL`);
}

function parseDotEnv(text) {
  const values = {};
  for (const rawLine of text.split(/\r?\n/)) {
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
    values[key] = value.replace(/\\n/g, "\n");
  }
  return values;
}

const env = fs.existsSync(envPath)
  ? parseDotEnv(fs.readFileSync(envPath, "utf8"))
  : {};
const publicConfig = {};

for (const key of publicKeys) {
  if (process.env[key] !== undefined) {
    publicConfig[key] = process.env[key];
  } else if (Object.prototype.hasOwnProperty.call(env, key)) {
    publicConfig[key] = env[key];
  }
}

const envConfigPath = path.join(projectRoot, "js", "env-config.js");
fs.writeFileSync(
  envConfigPath,
  `window.INVITATION_ENV = ${JSON.stringify(publicConfig, null, 2)};\n`,
  "utf8"
);

function copyPath(source, destination) {
  const stat = fs.statSync(source);
  if (stat.isDirectory()) {
    fs.mkdirSync(destination, { recursive: true });
    for (const entry of fs.readdirSync(source)) {
      copyPath(path.join(source, entry), path.join(destination, entry));
    }
    return;
  }
  fs.mkdirSync(path.dirname(destination), { recursive: true });
  fs.copyFileSync(source, destination);
}

fs.mkdirSync(outputRoot, { recursive: true });
for (const entry of ["index.html", "css", "js", "assets"]) {
  copyPath(
    path.join(projectRoot, entry),
    path.join(outputRoot, entry)
  );
}

console.log("Built static site and embedded public configuration in dist/.");