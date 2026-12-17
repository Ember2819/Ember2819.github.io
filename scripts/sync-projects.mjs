import { readFile, writeFile } from "node:fs/promises";

// The order and descriptions are hand-picked. Only refresh published releases.
const file = new URL("../src/data/projects.json", import.meta.url);
const projects = JSON.parse(await readFile(file, "utf8"));
const token = process.env.GITHUB_TOKEN;

await Promise.all(projects.map(async (project) => {
  try {
    const response = await fetch(`https://api.github.com/repos/${project.repo}/releases/latest`, {
      headers: token ? { Authorization: `Bearer ${token}` } : {},
      signal: AbortSignal.timeout(10000),
    });
    if (response.status === 404) {
      project.release = null;
      return;
    }
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const { tag_name } = await response.json();
    if (!tag_name) throw new Error("Missing release tag");
    project.release = tag_name;
  } catch (error) {
    console.warn(`${project.repo}: keeping saved release (${error.message})`);
  }
}));

await writeFile(file, `${JSON.stringify(projects, null, 2)}\n`);
