import assert from "node:assert/strict";
import { readFile, readdir } from "node:fs/promises";

const root = new URL("../", import.meta.url);
const read = (path) => readFile(new URL(path, root), "utf8");

const manifest = JSON.parse(await read(".cursor-plugin/plugin.json"));
const mcp = JSON.parse(await read("mcp.json"));

assert.equal(manifest.name, "wagglet");
assert.equal(manifest.license, "MIT");
assert.equal(manifest.mcpServers, "./mcp.json");
assert.deepEqual(manifest.variables.required, ["WAGGLET_MCP_TOKEN"]);
assert.ok(manifest.variables.properties.WAGGLET_MCP_TOKEN);
assert.equal(mcp.mcpServers.wagglet.type, "http");
assert.equal(mcp.mcpServers.wagglet.url, "https://wagglet.com/api/mcp");
assert.equal(
  mcp.mcpServers.wagglet.headers.Authorization,
  "Bearer ${WAGGLET_MCP_TOKEN}",
);

const skillDirectories = await readdir(new URL("skills/", root));
assert.deepEqual(skillDirectories.sort(), [
  "delegate-with-wagglet",
  "wagglet-task-handoff",
]);
for (const directory of skillDirectories) {
  const skill = await read(`skills/${directory}/SKILL.md`);
  assert.match(skill, new RegExp(`^---\\nname: ${directory}\\n`));
  assert.match(skill, /description:/);
  assert.doesNotMatch(skill, /tkp_(mcp|read|live)_[A-Za-z0-9_-]{20,}/);
}

const delegationSkill = await read("skills/delegate-with-wagglet/SKILL.md");
assert.match(delegationSkill, /`create_draft`/);
assert.match(delegationSkill, /`publish_draft`/);
assert.match(delegationSkill, /Preserve the user's prompt exactly/);
assert.doesNotMatch(delegationSkill, /`delegate_task`/);
assert.doesNotMatch(delegationSkill, /reserved for/);

const handoffSkill = await read("skills/wagglet-task-handoff/SKILL.md");
assert.match(handoffSkill, /tkp_read_/);
assert.match(handoffSkill, /tkp_live_/);
assert.match(handoffSkill, /Never put the credential in a URL/);
assert.match(handoffSkill, /read-only/);
assert.match(handoffSkill, /WAGGLET_MCP_TOKEN/);
assert.doesNotMatch(handoffSkill, /tkp_read_[A-Za-z0-9_-]{20,}/);
assert.doesNotMatch(handoffSkill, /tkp_live_[A-Za-z0-9_-]{20,}/);

const trackedText = await Promise.all([
  read("README.md"),
  read("SECURITY.md"),
  read("CHANGELOG.md"),
  read(".cursor-plugin/plugin.json"),
  read("mcp.json"),
]);
assert.doesNotMatch(
  trackedText.join("\n"),
  /tkp_(mcp|read|live)_[A-Za-z0-9_-]{20,}/,
);

console.log(
  "PASS Wagglet Cursor plugin manifest, MCP variable, both handoff skills, and secret hygiene",
);
