"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import FieldEditor, { EditorContext } from "@/modules/admin/FieldEditor";
import ImageLibrary from "@/modules/admin/ImageLibrary";
import { collectTemplates, humanize, isPlainObject } from "@/modules/admin/fields";

async function api(url, options = {}) {
  const response = await fetch(url, {
    ...options,
    headers: options.body && !(options.body instanceof FormData) ? { "Content-Type": "application/json" } : undefined,
    cache: "no-store",
  });
  if (response.status === 401) {
    window.location.href = "/admin/login";
    throw new Error("Signed out");
  }
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    const error = new Error(data.error || `Request failed (${response.status})`);
    error.status = response.status;
    throw error;
  }
  return data;
}

const LIVE_NOTE = "The live site updates in a minute or two, once your host finishes redeploying.";

export default function Dashboard() {
  const [files, setFiles] = useState(null);
  const [loadError, setLoadError] = useState("");
  const [current, setCurrent] = useState(null); // registry entry
  const [doc, setDoc] = useState(null); // { path, sha, content }
  const [draft, setDraft] = useState(null);
  const [view, setView] = useState("form");
  const [jsonText, setJsonText] = useState("");
  const [jsonError, setJsonError] = useState("");
  const [message, setMessage] = useState("");
  const [saving, setSaving] = useState(false);
  const [loadingFile, setLoadingFile] = useState(false);
  const [toast, setToast] = useState(null);
  const [picker, setPicker] = useState(null);
  const [navOpen, setNavOpen] = useState(false);
  const [adding, setAdding] = useState(false);
  const toastTimer = useRef(null);

  const dirty = useMemo(
    () => Boolean(doc && draft && JSON.stringify(doc.content) !== JSON.stringify(draft)),
    [doc, draft]
  );
  const templates = useMemo(() => (doc ? collectTemplates(doc.content) : {}), [doc]);

  const notify = useCallback((text, tone = "ok") => {
    setToast({ text, tone });
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), tone === "error" ? 9000 : 6000);
  }, []);

  const loadFiles = useCallback(async () => {
    try {
      setFiles(await api("/api/admin/files"));
      setLoadError("");
    } catch (error) {
      setLoadError(error.message);
    }
  }, []);

  useEffect(() => {
    loadFiles();
  }, [loadFiles]);

  const openFile = useCallback(
    async (entry, { force = false } = {}) => {
      if (!force && dirty && !window.confirm("You have unsaved changes. Leave without saving?")) return;
      setNavOpen(false);
      setCurrent(entry);
      setLoadingFile(true);
      setDoc(null);
      setDraft(null);
      setView("form");
      setJsonError("");
      try {
        const data = await api(`/api/admin/content?path=${encodeURIComponent(entry.path)}`);
        setDoc(data);
        setDraft(structuredClone(data.content));
        setMessage("");
      } catch (error) {
        notify(error.message, "error");
      }
      setLoadingFile(false);
    },
    [dirty, notify]
  );

  // Open the first file once the list arrives.
  useEffect(() => {
    if (files && !current) openFile(files.pages[0], { force: true });
  }, [files, current, openFile]);

  const save = useCallback(async () => {
    if (!doc || saving) return;
    let content = draft;
    if (view === "json") {
      try {
        content = JSON.parse(jsonText);
      } catch (error) {
        setJsonError(error.message);
        return;
      }
      if (!isPlainObject(content)) {
        setJsonError("The top level must be an object { … }");
        return;
      }
    }
    setSaving(true);
    try {
      const result = await api("/api/admin/content", {
        method: "PUT",
        body: JSON.stringify({
          path: doc.path,
          sha: doc.sha,
          content,
          message: message || `update ${current?.label || doc.path}`,
        }),
      });
      setDoc({ ...doc, sha: result.sha, content: structuredClone(content) });
      setDraft(structuredClone(content));
      setMessage("");
      notify(files?.mode === "github" ? `Saved. ${LIVE_NOTE}` : "Saved to the local file.");
    } catch (error) {
      notify(error.message, "error");
    }
    setSaving(false);
  }, [doc, draft, view, jsonText, message, current, files, notify, saving]);

  // Cmd/Ctrl+S saves; leaving with unsaved edits asks first.
  useEffect(() => {
    function onKey(event) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "s") {
        event.preventDefault();
        save();
      }
    }
    function onLeave(event) {
      if (dirty) {
        event.preventDefault();
        event.returnValue = "";
      }
    }
    window.addEventListener("keydown", onKey);
    window.addEventListener("beforeunload", onLeave);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("beforeunload", onLeave);
    };
  }, [save, dirty]);

  function switchView(next) {
    if (next === view) return;
    if (next === "json") {
      setJsonText(JSON.stringify(draft, null, 2));
      setJsonError("");
      setView("json");
      return;
    }
    try {
      const parsed = JSON.parse(jsonText);
      if (!isPlainObject(parsed)) throw new Error("The top level must be an object { … }");
      setDraft(parsed);
      setJsonError("");
      setView("form");
    } catch (error) {
      setJsonError(error.message);
    }
  }

  function revert() {
    if (!doc || !window.confirm("Discard all unsaved changes to this page?")) return;
    setDraft(structuredClone(doc.content));
    setJsonText(JSON.stringify(doc.content, null, 2));
    setJsonError("");
  }

  async function uploadImage(file) {
    const body = new FormData();
    body.append("file", file);
    const result = await api("/api/admin/upload", { method: "POST", body });
    notify(
      files?.mode === "github"
        ? `Image uploaded. Save the page to use it; it shows on the site after the redeploy.`
        : "Image uploaded. Save the page to use it."
    );
    return result.url;
  }

  async function signOut() {
    if (dirty && !window.confirm("You have unsaved changes. Sign out anyway?")) return;
    await fetch("/api/admin/logout", { method: "POST" });
    window.location.href = "/admin/login";
  }

  async function deleteService() {
    if (!current?.slug || !doc) return;
    if (!window.confirm(`Delete the "${current.label}" service page? Its web address will stop working after the next deploy.`)) return;
    try {
      await api("/api/admin/services", {
        method: "DELETE",
        body: JSON.stringify({ slug: current.slug, sha: doc.sha }),
      });
      notify(`Service deleted. ${files?.mode === "github" ? LIVE_NOTE : ""}`);
      setCurrent(null);
      setDoc(null);
      setDraft(null);
      await loadFiles();
    } catch (error) {
      notify(error.message, "error");
    }
  }

  async function addService(title, slug) {
    const result = await api("/api/admin/services", {
      method: "POST",
      body: JSON.stringify({ title, slug }),
    });
    setAdding(false);
    await loadFiles();
    notify("Service created. Fill in its content, then save. Remember to link it from the menu in Site settings.");
    openFile(
      {
        id: `service:${slug}`,
        slug,
        label: title,
        path: result.path,
        viewUrl: `/services/${slug}`,
      },
      { force: true }
    );
  }

  const context = useMemo(
    () => ({
      mode: files?.mode,
      templates,
      uploadImage,
      pickImage: (onPick) => setPicker(() => onPick),
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [files?.mode, templates]
  );

  if (loadError) {
    return (
      <div className="adm-center">
        <p className="adm-error">{loadError}</p>
        <button type="button" className="adm-btn" onClick={loadFiles}>
          Try again
        </button>
      </div>
    );
  }

  return (
    <EditorContext.Provider value={context}>
      <div className="adm-shell">
        <header className="adm-topbar">
          <button
            type="button"
            className="adm-btn adm-btn-ghost adm-menu-toggle"
            aria-label="Show pages"
            aria-expanded={navOpen}
            onClick={() => setNavOpen((open) => !open)}
          >
            ☰
          </button>
          <strong className="adm-brand">JAK Admin</strong>
          {files ? <ModeBadge files={files} /> : null}
          <span className="adm-spacer" />
          <a className="adm-btn adm-btn-ghost" href="/" target="_blank" rel="noreferrer">
            View site ↗
          </a>
          <button type="button" className="adm-btn adm-btn-ghost" onClick={signOut}>
            Sign out
          </button>
        </header>

        <nav className={`adm-sidebar ${navOpen ? "is-open" : ""}`} aria-label="Content">
          {files ? (
            <>
              <p className="adm-nav-title">Pages</p>
              {files.pages.map((entry) => (
                <NavButton key={entry.id} entry={entry} active={current?.id === entry.id} onOpen={openFile} />
              ))}
              <p className="adm-nav-title">
                Service pages <span className="adm-count">{files.services.length}</span>
              </p>
              {files.services.map((entry) => (
                <NavButton key={entry.id} entry={entry} active={current?.id === entry.id} onOpen={openFile} />
              ))}
              <button type="button" className="adm-btn adm-btn-add adm-nav-add" onClick={() => setAdding(true)}>
                + New service page
              </button>
            </>
          ) : (
            <p className="adm-muted adm-pad">Loading…</p>
          )}
        </nav>
        {navOpen ? <div className="adm-scrim" onClick={() => setNavOpen(false)} /> : null}

        <main className="adm-main">
          {current ? (
            <>
              <div className="adm-page-head">
                <div>
                  <h1>{current.label}</h1>
                  {current.description ? <p className="adm-muted">{current.description}</p> : null}
                  <p className="adm-path">{current.path}</p>
                </div>
                <div className="adm-row">
                  {current.viewUrl ? (
                    <a className="adm-btn" href={current.viewUrl} target="_blank" rel="noreferrer">
                      View page ↗
                    </a>
                  ) : null}
                  {current.slug && doc ? (
                    <button type="button" className="adm-btn adm-btn-danger" onClick={deleteService}>
                      Delete service
                    </button>
                  ) : null}
                </div>
              </div>

              {loadingFile ? <p className="adm-muted">Loading…</p> : null}

              {draft ? (
                <>
                  <div className="adm-tabs" role="tablist">
                    <button type="button" role="tab" aria-selected={view === "form"} onClick={() => switchView("form")}>
                      Form
                    </button>
                    <button type="button" role="tab" aria-selected={view === "json"} onClick={() => switchView("json")}>
                      JSON (advanced)
                    </button>
                  </div>

                  {view === "form" ? (
                    <div className="adm-sections">
                      {Object.entries(draft).map(([key, value]) => (
                        <section key={key} className="adm-card">
                          <h2>{humanize(key)}</h2>
                          <FieldEditor
                            name={isPlainObject(value) ? null : key}
                            value={value}
                            path={key}
                            onChange={(next) => setDraft((prev) => ({ ...prev, [key]: next }))}
                          />
                        </section>
                      ))}
                    </div>
                  ) : (
                    <div className="adm-card">
                      <p className="adm-muted adm-small">
                        Edit the raw content. Keep the same structure the site expects; switching back to the form
                        checks that it is valid.
                      </p>
                      <textarea
                        className="adm-json"
                        value={jsonText}
                        spellCheck={false}
                        onChange={(e) => {
                          setJsonText(e.target.value);
                          setJsonError("");
                        }}
                      />
                      {jsonError ? <p className="adm-error">{jsonError}</p> : null}
                    </div>
                  )}
                </>
              ) : null}
            </>
          ) : (
            <p className="adm-muted">Choose a page to edit.</p>
          )}
        </main>

        {draft ? (
          <footer className={`adm-savebar ${dirty || view === "json" ? "is-dirty" : ""}`}>
            <span className="adm-savebar-status">
              {dirty ? "Unsaved changes" : view === "json" ? "Editing JSON" : "All changes saved"}
            </span>
            <input
              type="text"
              className="adm-savebar-message"
              placeholder="What did you change? (optional)"
              value={message}
              maxLength={120}
              onChange={(e) => setMessage(e.target.value)}
              aria-label="Change summary"
            />
            <button type="button" className="adm-btn" onClick={revert} disabled={!dirty || saving}>
              Discard
            </button>
            <button
              type="button"
              className="adm-btn adm-btn-primary"
              onClick={save}
              disabled={saving || (!dirty && view !== "json")}
            >
              {saving ? "Saving…" : "Save changes"}
            </button>
          </footer>
        ) : null}

        {toast ? (
          <div className={`adm-toast adm-toast-${toast.tone}`} role="status">
            <span>{toast.text}</span>
            <button type="button" aria-label="Dismiss" onClick={() => setToast(null)}>
              ✕
            </button>
          </div>
        ) : null}

        {picker ? (
          <ImageLibrary
            api={api}
            onClose={() => setPicker(null)}
            onPick={(url) => {
              picker(url);
              setPicker(null);
            }}
          />
        ) : null}

        {adding ? <NewServiceDialog onClose={() => setAdding(false)} onCreate={addService} /> : null}
      </div>
    </EditorContext.Provider>
  );
}

function ModeBadge({ files }) {
  if (files.mode === "github") {
    return (
      <span className="adm-badge adm-badge-ok" title="Each save is committed to GitHub and the site redeploys">
        Publishing to {files.repo} · {files.branch}
      </span>
    );
  }
  if (files.mode === "local") {
    return (
      <span className="adm-badge adm-badge-warn" title="No GITHUB_TOKEN set: saves write to the files on this computer">
        Local files (development)
      </span>
    );
  }
  return <span className="adm-badge adm-badge-error">Saving not set up</span>;
}

function NavButton({ entry, active, onOpen }) {
  return (
    <button
      type="button"
      className={`adm-nav-item ${active ? "is-active" : ""}`}
      aria-current={active ? "page" : undefined}
      onClick={() => onOpen(entry)}
    >
      {entry.label}
    </button>
  );
}

function NewServiceDialog({ onClose, onCreate }) {
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [slugEdited, setSlugEdited] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const autoSlug = (text) =>
    text
      .toLowerCase()
      .replace(/&/g, " and ")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 60);

  async function submit(event) {
    event.preventDefault();
    setBusy(true);
    setError("");
    try {
      await onCreate(title.trim(), slug);
    } catch (createError) {
      setError(createError.message);
      setBusy(false);
    }
  }

  return (
    <div className="adm-modal" role="dialog" aria-modal="true" aria-labelledby="new-service-title">
      <form className="adm-modal-card" onSubmit={submit}>
        <h2 id="new-service-title">New service page</h2>
        <label className="adm-field">
          <span className="adm-label">Service name</span>
          <input
            type="text"
            autoFocus
            value={title}
            required
            maxLength={100}
            onChange={(e) => {
              setTitle(e.target.value);
              if (!slugEdited) setSlug(autoSlug(e.target.value));
            }}
          />
        </label>
        <label className="adm-field">
          <span className="adm-label">Web address</span>
          <div className="adm-prefix">
            <span>/services/</span>
            <input
              type="text"
              value={slug}
              required
              pattern="[a-z0-9]+(-[a-z0-9]+)*"
              spellCheck={false}
              onChange={(e) => {
                setSlugEdited(true);
                setSlug(autoSlug(e.target.value));
              }}
            />
          </div>
          <span className="adm-hint">Lowercase letters, numbers and dashes. This can't be changed later.</span>
        </label>
        {error ? <p className="adm-error">{error}</p> : null}
        <div className="adm-row adm-row-end">
          <button type="button" className="adm-btn" onClick={onClose}>
            Cancel
          </button>
          <button type="submit" className="adm-btn adm-btn-primary" disabled={busy || !title.trim() || !slug}>
            {busy ? "Creating…" : "Create page"}
          </button>
        </div>
      </form>
    </div>
  );
}
