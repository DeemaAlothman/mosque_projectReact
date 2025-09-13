export const availableLanguages = Object.keys(
  import.meta.glob("/src/locales/*/translation.json", { eager: true })
).map((path) => path.split("/")[3]); // لأنه أصبح المسار المطلق
