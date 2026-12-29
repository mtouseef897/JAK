"use client";

import { createContext, useContext, useId, useRef, useState } from "react";

import {
  HINTS,
  blankLike,
  humanize,
  isPlainObject,
  singular,
  stringKind,
  summarize,
} from "@/modules/admin/fields";

export const EditorContext = createContext({
  mode: "local",
  templates: {},
  pickImage: () => {},
  uploadImage: async () => null,
});

// Renders the right control for one value and recurses into objects and lists.
export default function FieldEditor({ name, value, onChange, path, listKey, depth = 0 }) {
  if (Array.isArray(value)) {
    return <ListField name={name} value={value} onChange={onChange} path={path} depth={depth} />;
  }
  if (isPlainObject(value)) {
    return <GroupField name={name} value={value} onChange={onChange} path={path} depth={depth} />;
  }
  if (typeof value === "boolean") {
    return <SwitchField name={name} value={value} onChange={onChange} />;
  }
  if (typeof value === "number") {
    return <NumberField name={name} value={value} onChange={onChange} />;
  }
  return <TextField name={name} value={value ?? ""} onChange={onChange} listKey={listKey} />;
}

function Hint({ name }) {
  const hint = HINTS[name];
  return hint ? <span className="adm-hint">{hint}</span> : null;
}

function TextField({ name, value, onChange, listKey }) {
  const id = useId();
  const kind = stringKind(name ?? listKey, value);
  const label = name == null ? null : humanize(name);

  if (kind === "image") {
    return <ImageField id={id} name={name} label={label} value={value} onChange={onChange} />;
  }

  const input =
    kind === "long" ? (
      <textarea
        id={id}
        value={value}
        rows={Math.min(10, Math.max(3, Math.ceil(value.length / 80)))}
        onChange={(e) => onChange(e.target.value)}
      />
    ) : (
      <input
        id={id}
        type="text"
        value={value}
        inputMode={kind === "link" ? "url" : undefined}
        spellCheck={kind === "link" ? false : undefined}
        onChange={(e) => onChange(e.target.value)}
      />
    );

  return (
    <div className="adm-field">
      {label ? (
        <label htmlFor={id} className="adm-label">
          {label}
        </label>
      ) : null}
      {input}
      {kind === "long" && name === "description" && value ? (
        <span className="adm-hint">
          {value.length} characters. {HINTS.description}
        </span>
      ) : (
        <Hint name={name} />
      )}
    </div>
  );
}

function NumberField({ name, value, onChange }) {
  const id = useId();
  return (
    <div className="adm-field adm-field-narrow">
      <label htmlFor={id} className="adm-label">
        {humanize(name)}
      </label>
      <input
        id={id}
        type="number"
        value={Number.isFinite(value) ? value : 0}
        onChange={(e) => onChange(e.target.value === "" ? 0 : Number(e.target.value))}
      />
      <Hint name={name} />
    </div>
  );
}

function SwitchField({ name, value, onChange }) {
  const id = useId();
  return (
    <div className="adm-field">
      <label htmlFor={id} className="adm-switch">
        <input id={id} type="checkbox" checked={value} onChange={(e) => onChange(e.target.checked)} />
        <span>{humanize(name)}</span>
      </label>
      <Hint name={name} />
    </div>
  );
}

function ImageField({ id, name, label, value, onChange }) {
  const { mode, pickImage, uploadImage } = useContext(EditorContext);
  const fileInput = useRef(null);
  const [busy, setBusy] = useState(false);
  const [broken, setBroken] = useState(false);
  const [error, setError] = useState("");

  async function upload(event) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    setBusy(true);
    setError("");
    try {
      const url = await uploadImage(file);
      if (url) {
        setBroken(false);
        onChange(url);
      }
    } catch (uploadError) {
      setError(uploadError.message);
    }
    setBusy(false);
  }

  const pendingUpload = mode === "github" && String(value).startsWith("/uploads/");

  return (
    <div className="adm-field">
      {label ? (
        <label htmlFor={id} className="adm-label">
          {label}
        </label>
      ) : null}
      <div className="adm-image">
        <div className="adm-image-preview">
          {value && !broken ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={value} alt="" onError={() => setBroken(true)} onLoad={() => setBroken(false)} />
          ) : (
            <span>{value ? (pendingUpload ? "Visible after the site redeploys" : "Image not found") : "No image"}</span>
          )}
        </div>
        <div className="adm-image-controls">
          <input
            id={id}
            type="text"
            value={value}
            spellCheck={false}
            placeholder="/images/example.webp"
            onChange={(e) => {
              setBroken(false);
              onChange(e.target.value);
            }}
          />
          <div className="adm-row">
            <button type="button" className="adm-btn" onClick={() => fileInput.current?.click()} disabled={busy}>
              {busy ? "Uploading…" : "Upload new"}
            </button>
            <button
              type="button"
              className="adm-btn"
              onClick={() =>
                pickImage((url) => {
                  setBroken(false);
                  onChange(url);
                })
              }
            >
              Choose existing
            </button>
            {value ? (
              <button type="button" className="adm-btn adm-btn-ghost" onClick={() => onChange("")}>
                Clear
              </button>
            ) : null}
          </div>
          <input
            ref={fileInput}
            type="file"
            accept="image/png,image/jpeg,image/webp,image/gif,image/avif"
            hidden
            onChange={upload}
          />
          {error ? <span className="adm-error">{error}</span> : null}
          <span className="adm-hint">PNG, JPG, WebP, GIF or AVIF up to 4 MB. WebP loads fastest.</span>
        </div>
      </div>
    </div>
  );
}

function GroupField({ name, value, onChange, path, depth }) {
  const entries = Object.entries(value);
  const body = (
    <div className="adm-group-body">
      {entries.map(([key, child]) => (
        <FieldEditor
          key={key}
          name={key}
          value={child}
          path={path ? `${path}.${key}` : key}
          depth={depth + 1}
          onChange={(next) => onChange({ ...value, [key]: next })}
        />
      ))}
    </div>
  );

  if (name == null) return body;

  return (
    <details className="adm-group" open={depth < 2}>
      <summary>{humanize(name)}</summary>
      {body}
    </details>
  );
}

function ListField({ name, value, onChange, path, depth }) {
  const { templates } = useContext(EditorContext);
  const template = templates[`${path}[]`];
  const itemLabel = singular(name ?? "item");
  const primitive = value.length
    ? typeof value[0] !== "object"
    : template === undefined || typeof template !== "object";

  function update(index, next) {
    onChange(value.map((item, i) => (i === index ? next : item)));
  }
  function move(index, delta) {
    const target = index + delta;
    if (target < 0 || target >= value.length) return;
    const next = [...value];
    [next[index], next[target]] = [next[target], next[index]];
    onChange(next);
  }
  function remove(index) {
    const item = value[index];
    const filled = typeof item === "string" ? item.trim() : JSON.stringify(item) !== JSON.stringify(blankLike(item));
    if (filled && !window.confirm(`Remove "${summarize(item, index)}"?`)) return;
    onChange(value.filter((_, i) => i !== index));
  }
  function duplicate(index) {
    const next = [...value];
    next.splice(index + 1, 0, structuredClone(value[index]));
    onChange(next);
  }
  function add() {
    const source = value.length ? blankLike(value[value.length - 1]) : template;
    onChange([...value, source === undefined ? "" : structuredClone(source)]);
  }

  return (
    <div className="adm-list">
      <div className="adm-list-head">
        <span className="adm-label">{humanize(name ?? "items")}</span>
        <span className="adm-count">{value.length}</span>
      </div>

      {value.length === 0 ? <p className="adm-muted adm-small">Nothing here yet.</p> : null}

      {value.map((item, index) =>
        primitive ? (
          <div key={index} className="adm-list-row">
            <div className="adm-list-row-field">
              <FieldEditor
                value={item}
                listKey={name}
                path={`${path}[]`}
                depth={depth + 1}
                onChange={(next) => update(index, next)}
              />
            </div>
            <ItemActions
              index={index}
              total={value.length}
              onMove={move}
              onRemove={remove}
              onDuplicate={duplicate}
              label={itemLabel}
            />
          </div>
        ) : (
          <details key={index} className="adm-item" open={value.length <= 2 && depth < 2}>
            <summary>
              <span className="adm-item-index">{index + 1}</span>
              <span className="adm-item-title">{summarize(item, index)}</span>
              <ItemActions
                index={index}
                total={value.length}
                onMove={move}
                onRemove={remove}
                onDuplicate={duplicate}
                label={itemLabel}
              />
            </summary>
            <div className="adm-item-body">
              <FieldEditor
                value={item}
                path={`${path}[]`}
                depth={depth + 1}
                onChange={(next) => update(index, next)}
              />
            </div>
          </details>
        )
      )}

      <button type="button" className="adm-btn adm-btn-add" onClick={add}>
        + Add {itemLabel.toLowerCase()}
      </button>
    </div>
  );
}

function ItemActions({ index, total, onMove, onRemove, onDuplicate, label }) {
  const stop = (fn) => (event) => {
    event.preventDefault();
    event.stopPropagation();
    fn();
  };
  return (
    <span className="adm-item-actions">
      <button type="button" title="Move up" aria-label={`Move ${label} up`} disabled={index === 0} onClick={stop(() => onMove(index, -1))}>
        ↑
      </button>
      <button
        type="button"
        title="Move down"
        aria-label={`Move ${label} down`}
        disabled={index === total - 1}
        onClick={stop(() => onMove(index, 1))}
      >
        ↓
      </button>
      <button type="button" title="Duplicate" aria-label={`Duplicate ${label}`} onClick={stop(() => onDuplicate(index))}>
        ⧉
      </button>
      <button type="button" title="Remove" aria-label={`Remove ${label}`} className="adm-danger" onClick={stop(() => onRemove(index))}>
        ✕
      </button>
    </span>
  );
}
