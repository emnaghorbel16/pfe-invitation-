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
  "TEXT_PAGE_TITLE_TEMPLATE",
  "TEXT_PAGE_DESCRIPTION_TEMPLATE",
  "TEXT_AUDIO_PAUSE_LABEL",
  "TEXT_AUDIO_PLAY_LABEL",
  "TEXT_AUDIO_CONTROL_TITLE",
  "TEXT_OPENING_OVERLAY_ARIA_LABEL",
  "TEXT_OPENING_ENVELOPE_ALT",
  "TEXT_OPENING_TAP_LABEL",
  "TEXT_HERO_SCROLL_ARIA_LABEL",
  "TEXT_HERO_SCROLL_LABEL",
  "TEXT_HERO_INSTITUTION_TEMPLATE",
  "TEXT_HERO_DATE_LINE_TEMPLATE",
  "TEXT_CREST_BADGE_TEMPLATE",
  "TEXT_DATE_SECTION_TITLE",
  "TEXT_DATE_SCRATCH_INSTRUCTION",
  "TEXT_DATE_PENDING_INSTRUCTION",
  "TEXT_DATE_LABEL_DAY",
  "TEXT_DATE_LABEL_MONTH",
  "TEXT_DATE_LABEL_YEAR",
  "TEXT_DATE_UNSET_VALUE",
  "TEXT_DATE_CARD_ARIA_LABEL_TEMPLATE",
  "TEXT_DATE_REVEALED_MESSAGE",
  "TEXT_DATE_STILL_PENDING_MESSAGE",
  "TEXT_DATE_TIME_STATUS_TEMPLATE",
  "TEXT_DATE_REVEALED_STATUS",
  "TEXT_UNCONFIRMED_TIME",
  "TEXT_SCHEDULE_SECTION_TITLE",
  "TEXT_SCHEDULE_TIME_FALLBACK",
  "TEXT_VENUE_SECTION_TITLE",
  "TEXT_VENUE_ILLUSTRATION_ALT",
  "TEXT_MAP_SECTION_ARIA_LABEL",
  "TEXT_MAP_IFRAME_TITLE",
  "TEXT_MAP_OPEN_LINK_LABEL",
  "TEXT_PALETTE_ARIA_LABEL",
  "TEXT_PALETTE_BURGUNDY_TITLE",
  "TEXT_PALETTE_DARK_BURGUNDY_TITLE",
  "TEXT_PALETTE_IVORY_TITLE",
  "TEXT_PALETTE_CHAMPAGNE_TITLE",
  "TEXT_PALETTE_GOLD_TITLE",
  "TEXT_RSVP_OPEN_ARIA_LABEL",
  "TEXT_RSVP_SEAL_ALT",
  "TEXT_RSVP_OPEN_BUTTON_LABEL",
  "TEXT_RSVP_CLOSE_ARIA_LABEL",
  "TEXT_RSVP_CLOSE_ICON",
  "TEXT_RSVP_DEADLINE_TEMPLATE",
  "TEXT_RSVP_DEADLINE_UNSET",
  "TEXT_RSVP_NAME_LABEL",
  "TEXT_RSVP_NAME_PLACEHOLDER",
  "TEXT_RSVP_CONTACT_LABEL",
  "TEXT_RSVP_CONTACT_PLACEHOLDER",
  "TEXT_RSVP_ATTENDING_LABEL",
  "TEXT_RSVP_RADIO_GROUP_ARIA_LABEL",
  "TEXT_RSVP_ATTENDING_YES_LABEL",
  "TEXT_RSVP_ATTENDING_NO_LABEL",
  "TEXT_RSVP_GUEST_COUNT_LABEL",
  "TEXT_RSVP_GUEST_OPTION_ONE",
  "TEXT_RSVP_GUEST_OPTION_TWO",
  "TEXT_RSVP_GUEST_OPTION_THREE",
  "TEXT_RSVP_GUEST_OPTION_FOUR",
  "TEXT_RSVP_MESSAGE_LABEL",
  "TEXT_RSVP_MESSAGE_PLACEHOLDER",
  "TEXT_RSVP_SUBMIT_LABEL",
  "TEXT_RSVP_SUCCESS_TITLE",
  "TEXT_RSVP_EDIT_AGAIN_LABEL",
  "TEXT_RSVP_NAME_REQUIRED_ERROR",
  "TEXT_RSVP_ATTENDING_REQUIRED_ERROR",
  "TEXT_RSVP_SAVED_CONFIRMED_TEMPLATE",
  "TEXT_RSVP_SAVED_DECLINED_TEMPLATE",
  "TEXT_RSVP_SUCCESS_ATTENDING_SINGLE_TEMPLATE",
  "TEXT_RSVP_SUCCESS_ATTENDING_PLURAL_TEMPLATE",
  "TEXT_RSVP_SUCCESS_DECLINED_TEMPLATE",
  "TEXT_FOOTER_INSTITUTION_TEMPLATE",
  "TEXT_FOOTER_IMAGE_ALT",
  "TEXT_FOOTER_REPLAY_LABEL",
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

const envConfigPath = path.join(projectRoot, "js", "env-config.js");

function readExistingEnvConfig(filePath) {
  if (!fs.existsSync(filePath)) return {};
  const content = fs.readFileSync(filePath, "utf8");
  const match = content.match(/window\.INVITATION_ENV\s*=\s*(\{[\s\S]*\})\s*;?/);
  if (!match) return {};
  try {
    return JSON.parse(match[1]);
  } catch {
    return {};
  }
}

const env = fs.existsSync(envPath)
  ? parseDotEnv(fs.readFileSync(envPath, "utf8"))
  : {};
const existingPublicConfig = readExistingEnvConfig(envConfigPath);
const publicConfig = { ...existingPublicConfig };

for (const key of publicKeys) {
  if (process.env[key] !== undefined) {
    publicConfig[key] = process.env[key];
  } else if (Object.prototype.hasOwnProperty.call(env, key)) {
    publicConfig[key] = env[key];
  }
}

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