import fs from "node:fs/promises";
import path from "node:path";

// Reads and writes repository files for the admin dashboard.
// With GITHUB_TOKEN set, every save is a commit on GITHUB_REPO/GITHUB_BRANCH and
// the host redeploys the site. Without it (local development only) files are
// written straight to disk.

const ROOT = process.cwd();
const API = "https://api.github.com";

export class StorageError extends Error {
  constructor(message, status = 500) {
    super(message);
    this.status = status;
  }
}

export function storageMode() {
  if (process.env.GITHUB_TOKEN && process.env.GITHUB_REPO) return "github";
  if (process.env.NODE_ENV !== "production") return "local";
  return "unconfigured";
}

function assertMode() {
  const mode = storageMode();
  if (mode === "unconfigured") {
    throw new StorageError(
      "Saving is not set up: add GITHUB_TOKEN and GITHUB_REPO to the server environment.",
      503
    );
  }
  return mode;
}

function branch() {
  return process.env.GITHUB_BRANCH || "main";
}

function encodePath(repoPath) {
  return repoPath.split("/").map(encodeURIComponent).join("/");
}

async function github(repoPath, init = {}) {
  const url = `${API}/repos/${process.env.GITHUB_REPO}/contents/${encodePath(repoPath)}`;
  const response = await fetch(
    init.method && init.method !== "GET" ? url : `${url}?ref=${encodeURIComponent(branch())}`,
    {
      ...init,
      cache: "no-store",
      headers: {
        Accept: "application/vnd.github+json",
        Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
        "X-GitHub-Api-Version": "2022-11-28",
        "User-Agent": "jak-admin",
        ...(init.body ? { "Content-Type": "application/json" } : {}),
      },
    }
  );
  if (response.ok) return response.json();
  if (response.status === 404) throw new StorageError("File not found", 404);
  if (response.status === 409 || response.status === 422) {
    throw new StorageError(
      "This file was changed somewhere else since you opened it. Reload it, then make your edit again.",
      409
    );
  }
  if (response.status === 401 || response.status === 403) {
    throw new StorageError("GitHub refused the request: check GITHUB_TOKEN and its permissions.", 502);
  }
  throw new StorageError(`GitHub returned ${response.status}`, 502);
}

function localPath(repoPath) {
  const full = path.join(ROOT, repoPath);
  if (!full.startsWith(ROOT + path.sep)) throw new StorageError("Invalid path", 400);
  return full;
}

export async function readText(repoPath) {
  if (assertMode() === "github") {
    const file = await github(repoPath);
    if (Array.isArray(file) || typeof file.content !== "string") {
      throw new StorageError("Not a file", 400);
    }
    return {
      text: Buffer.from(file.content, "base64").toString("utf8"),
      sha: file.sha,
    };
  }
  try {
    const text = await fs.readFile(localPath(repoPath), "utf8");
    return { text, sha: `local-${Buffer.byteLength(text)}-${hashText(text)}` };
  } catch (error) {
    if (error.code === "ENOENT") throw new StorageError("File not found", 404);
    throw error;
  }
}

function hashText(text) {
  let hash = 0;
  for (let i = 0; i < text.length; i += 1) hash = (hash * 31 + text.charCodeAt(i)) | 0;
  return (hash >>> 0).toString(16);
}

// Writes a file. Pass the sha you read to protect against overwriting someone
// else's change; pass null to create a new file.
export async function writeFile(repoPath, data, { sha = null, message }) {
  const buffer = Buffer.isBuffer(data) ? data : Buffer.from(data, "utf8");
  if (assertMode() === "github") {
    const result = await github(repoPath, {
      method: "PUT",
      body: JSON.stringify({
        message,
        content: buffer.toString("base64"),
        branch: branch(),
        ...(sha ? { sha } : {}),
      }),
    });
    return { sha: result.content.sha, commit: result.commit?.html_url || null };
  }

  const full = localPath(repoPath);
  if (sha) {
    const current = await readText(repoPath);
    if (current.sha !== sha) {
      throw new StorageError(
        "This file was changed somewhere else since you opened it. Reload it, then make your edit again.",
        409
      );
    }
  } else if (await exists(full)) {
    throw new StorageError("A file with that name already exists", 409);
  }
  await fs.mkdir(path.dirname(full), { recursive: true });
  await fs.writeFile(full, buffer);
  const text = buffer.toString("utf8");
  return { sha: `local-${buffer.length}-${hashText(text)}`, commit: null };
}

export async function deleteFile(repoPath, { sha, message }) {
  if (assertMode() === "github") {
    await github(repoPath, {
      method: "DELETE",
      body: JSON.stringify({ message, sha, branch: branch() }),
    });
    return;
  }
  const current = await readText(repoPath);
  if (current.sha !== sha) {
    throw new StorageError("This file was changed since you opened it. Reload and try again.", 409);
  }
  await fs.unlink(localPath(repoPath));
}

export async function listDirectory(repoPath) {
  if (assertMode() === "github") {
    try {
      const entries = await github(repoPath);
      return Array.isArray(entries)
        ? entries.filter((entry) => entry.type === "file").map((entry) => entry.name)
        : [];
    } catch (error) {
      if (error.status === 404) return [];
      throw error;
    }
  }
  try {
    const entries = await fs.readdir(localPath(repoPath), { withFileTypes: true });
    return entries.filter((entry) => entry.isFile()).map((entry) => entry.name);
  } catch (error) {
    if (error.code === "ENOENT") return [];
    throw error;
  }
}

async function exists(full) {
  try {
    await fs.access(full);
    return true;
  } catch {
    return false;
  }
}
