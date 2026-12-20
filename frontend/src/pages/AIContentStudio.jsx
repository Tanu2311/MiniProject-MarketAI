import React, { useEffect, useState } from "react";
import {
  Sparkles, Copy, RefreshCw, Check, Save, Trash2, Download,
  History, Pencil, Instagram, Facebook, Linkedin, FileText,
  WandSparkles, ArrowUpRight, RotateCcw
} from "lucide-react";
import api from "../services/api";
import "./AIContentStudio.css";

const contentTypes = [
  "Instagram Caption", "LinkedIn Post", "Facebook Advertisement",
  "Product Description", "Marketing Email", "Blog Content"
];

const platformIcons = {
  Instagram: Instagram,
  Facebook: Facebook,
  LinkedIn: Linkedin
};

export default function AIContentStudio() {
  const [product, setProduct] = useState("");
  const [platform, setPlatform] = useState("Instagram");
  const [contentType, setContentType] = useState("Instagram Caption");
  const [audience, setAudience] = useState("");
  const [goal, setGoal] = useState("Increase Engagement");
  const [tone, setTone] = useState("Clear and conversational");
  const [generatedContent, setGeneratedContent] = useState("");
  const [platformContents, setPlatformContents] = useState({});
  const [editingDraft, setEditingDraft] = useState(false);
  const [copied, setCopied] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [savedContents, setSavedContents] = useState([]);
  const [loadingHistory, setLoadingHistory] = useState(false);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editedContent, setEditedContent] = useState("");
  const [updating, setUpdating] = useState(false);

  const fetchSavedContents = async () => {
    try {
      setLoadingHistory(true);
      const response = await api.get("/saved-content");
      setSavedContents(response.data.contents || []);
    } catch (err) {
      setError(err.response?.data?.message || "Unable to load saved content.");
    } finally {
      setLoadingHistory(false);
    }
  };

  useEffect(() => { fetchSavedContents(); }, []);

  const generateContent = async () => {
    if (!product.trim()) {
      setError("Add a product or business name before generating.");
      return;
    }
    try {
      setIsGenerating(true);
      setError("");
      setMessage("");
      setCopied(false);
      setEditingDraft(false);
      const response = await api.post("/ai-content/generate", {
        product: product.trim(), platform, contentType, audience, goal, tone
      });
      const contents = response.data.contents || {};
      if (!contents.Instagram || !contents.Facebook || !contents.LinkedIn) {
        throw new Error("The AI response was incomplete. Please try again.");
      }
      setPlatformContents(contents);
      setGeneratedContent(contents[platform]);
      setMessage("Your first draft is ready. Review it before publishing.");
    } catch (err) {
      setError(err.response?.data?.message || err.message || "Unable to generate content.");
    } finally {
      setIsGenerating(false);
    }
  };

  const handlePlatformChange = (next) => {
    setPlatform(next);
    if (platformContents[next]) setGeneratedContent(platformContents[next]);
    setCopied(false);
  };

  const updateDraft = (value) => {
    setGeneratedContent(value);
    setPlatformContents((prev) => ({ ...prev, [platform]: value }));
  };

  const copyContent = async (content = generatedContent) => {
    if (!content) return;
    try {
      await navigator.clipboard.writeText(content);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setError("Copy was blocked by your browser. Select the text and copy it manually.");
    }
  };

  const saveContent = async () => {
    if (!generatedContent.trim()) return;
    try {
      setSaving(true);
      setError("");
      const response = await api.post("/saved-content", {
        product, platform, contentType, audience, goal, tone, content: generatedContent
      });
      setSavedContents((prev) => [response.data.savedContent, ...prev]);
      setMessage("Draft saved to your content history.");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to save content.");
    } finally {
      setSaving(false);
    }
  };

  const downloadContent = (content, fileName = "marketai-draft") => {
    if (!content) return;
    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${fileName.replace(/[^a-z0-9-_]/gi, "_")}.txt`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  const resetContent = () => {
    setGeneratedContent("");
    setPlatformContents({});
    setEditingDraft(false);
    setCopied(false);
    setMessage("");
    setError("");
  };

  const startEditing = (item) => {
    setEditingId(item._id);
    setEditedContent(item.content);
    setError("");
    setMessage("");
  };

  const updateContent = async (id) => {
    if (!editedContent.trim()) {
      setError("Saved content cannot be empty.");
      return;
    }
    try {
      setUpdating(true);
      const response = await api.put(`/saved-content/${id}`, { content: editedContent });
      setSavedContents((prev) => prev.map((item) =>
        item._id === id ? response.data.savedContent : item
      ));
      setEditingId(null);
      setEditedContent("");
      setMessage("Saved draft updated.");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to update content.");
    } finally {
      setUpdating(false);
    }
  };

  const deleteContent = async (id) => {
    if (!window.confirm("Delete this saved draft?")) return;
    try {
      setDeletingId(id);
      await api.delete(`/saved-content/${id}`);
      setSavedContents((prev) => prev.filter((item) => item._id !== id));
      setMessage("Saved draft deleted.");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to delete content.");
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="content-studio">
      <header className="studio-heading">
        <div>
          <span className="studio-eyebrow">MARKETAI / CREATE</span>
          <h1>AI Content Studio</h1>
          <p>Turn a campaign brief into channel-ready content in minutes.</p>
        </div>
        <div className="studio-heading-icon"><Sparkles size={25} /></div>
      </header>

      <div className="studio-layout">
        <section className="studio-form-panel">
          <div className="studio-panel-heading">
            <span className="studio-step">01</span>
            <div><h2>Build your brief</h2><p>Give MarketAI the context for a useful first draft.</p></div>
          </div>

          <label>Content type</label>
          <div className="studio-type-grid">
            {contentTypes.map((type) => (
              <button key={type} type="button"
                className={`studio-type-option ${contentType === type ? "active" : ""}`}
                onClick={() => setContentType(type)}>
                {type}
              </button>
            ))}
          </div>

          <label htmlFor="studio-product">Product or business information</label>
          <textarea id="studio-product" rows={3} maxLength={200}
            placeholder="Describe your product, service, key benefit or campaign..."
            value={product} onChange={(e) => setProduct(e.target.value)} />
          <span className="studio-field-hint">{product.length}/200 characters</span>

          <label htmlFor="studio-audience">Target audience</label>
          <input id="studio-audience" value={audience}
            onChange={(e) => setAudience(e.target.value)}
            placeholder="e.g. Startup founders and marketing leads" />

          <div className="studio-field-row">
            <div><label htmlFor="studio-goal">Campaign goal</label>
              <select id="studio-goal" value={goal} onChange={(e) => setGoal(e.target.value)}>
                <option>Increase Engagement</option><option>Increase Followers</option>
                <option>Generate Leads</option><option>Improve Conversions</option>
                <option>Build Brand Awareness</option>
              </select>
            </div>
            <div><label htmlFor="studio-tone">Tone of voice</label>
              <select id="studio-tone" value={tone} onChange={(e) => setTone(e.target.value)}>
                <option>Clear and conversational</option><option>Professional</option>
                <option>Friendly</option><option>Creative</option><option>Confident</option>
                <option>Promotional</option>
              </select>
            </div>
          </div>

          <button className="studio-generate-btn" onClick={generateContent} disabled={isGenerating}>
            {isGenerating ? <RefreshCw className="studio-spin" size={18} /> : <WandSparkles size={18} />}
            {isGenerating ? "Creating your draft..." : "Generate Content"}
          </button>
          <p className="studio-form-note">Review facts, links and brand voice before publishing.</p>
        </section>

        <section className="studio-result-panel">
          <div className="studio-panel-heading">
            <span className="studio-step">02</span>
            <div><h2>Generated content</h2><p>Refine the draft before sharing it.</p></div>
            {generatedContent && <button className="studio-icon-btn" title="Clear draft" onClick={resetContent}><RotateCcw size={17}/></button>}
          </div>

          {generatedContent ? <>
            <div className="studio-platform-tabs">
              {Object.keys(platformIcons).map((name) => {
                const Icon = platformIcons[name];
                return <button key={name} className={platform === name ? "active" : ""}
                  onClick={() => handlePlatformChange(name)}><Icon size={16}/>{name}</button>;
              })}
            </div>
            <div className="studio-draft-card">
              <div className="studio-draft-meta"><span><FileText size={16}/>{contentType}</span><span className="studio-ready"><i/> Draft ready</span></div>
              {editingDraft ? <textarea className="studio-draft-editor" value={generatedContent}
                onChange={(e) => updateDraft(e.target.value)} rows={13} /> :
                <div className="studio-draft-text">{generatedContent}</div>}
              <div className="studio-draft-footer"><span>{generatedContent.trim().split(/\s+/).filter(Boolean).length} words</span><span>Version 1 · AI draft</span></div>
            </div>
            <div className="studio-result-actions">
              <button onClick={() => copyContent()}>{copied ? <Check size={16}/> : <Copy size={16}/>} {copied ? "Copied" : "Copy"}</button>
              <button onClick={() => setEditingDraft((v) => !v)}><Pencil size={16}/>{editingDraft ? "Preview" : "Edit"}</button>
              <button onClick={saveContent} disabled={saving}><Save size={16}/>{saving ? "Saving..." : "Save"}</button>
              <button onClick={generateContent} disabled={isGenerating}><RefreshCw size={16}/>Regenerate</button>
              <button onClick={() => downloadContent(generatedContent, `${product}-${platform}`)}><Download size={16}/>Download</button>
            </div>
          </> : <div className="studio-empty">
            <div className="studio-empty-icon"><Sparkles size={34}/></div>
            <h3>{isGenerating ? "Creating your first draft" : "Your next good idea starts here."}</h3>
            <p>{isGenerating ? "MarketAI is preparing platform-specific content." : "Complete the brief and generate content to see your draft here."}</p>
          </div>}
        </section>
      </div>

      {message && <p className="studio-feedback success"><Check size={16}/>{message}</p>}
      {error && <p className="studio-feedback error">{error}</p>}

      {Object.keys(platformContents).length > 0 && (
        <section className="studio-preview-section">
          <div className="studio-section-heading"><div><span className="studio-eyebrow">CHANNEL PREVIEW</span><h2>One brief, three platform drafts</h2><p>Switch between channels or copy a version to review separately.</p></div><span className="studio-count-pill">3 drafts</span></div>
          <div className="studio-preview-grid">
            {Object.entries(platformContents).map(([name, content]) => {
              const Icon = platformIcons[name];
              return <article className={`studio-preview-card ${platform === name ? "selected" : ""}`} key={name}>
                <div className="studio-preview-top"><span className="studio-platform-mark"><Icon size={18}/></span><div><strong>{name}</strong><small>MarketAI · Draft preview</small></div><button onClick={() => handlePlatformChange(name)}><ArrowUpRight size={16}/></button></div>
                <p>{content}</p>
                <div className="studio-preview-actions"><button onClick={() => { handlePlatformChange(name); copyContent(content); }}><Copy size={14}/> Copy</button><button onClick={() => downloadContent(content, `${product}-${name}`)}><Download size={14}/> Download</button></div>
              </article>;
            })}
          </div>
        </section>
      )}

      <section className="studio-history-panel">
        <div className="studio-history-heading">
          <div><span className="studio-eyebrow">YOUR LIBRARY</span><h2><History size={19}/> Content history</h2><p>Saved drafts from your workspace.</p></div>
          <button className="studio-icon-btn" onClick={fetchSavedContents} disabled={loadingHistory} title="Refresh history"><RefreshCw size={17}/></button>
        </div>
        {loadingHistory ? <p className="studio-history-empty">Loading saved drafts...</p> :
          savedContents.length === 0 ? <p className="studio-history-empty">No saved drafts yet. Your saved content will appear here.</p> :
          <div className="studio-history-list">{savedContents.map((item) => (
            <article className="studio-history-item" key={item._id}>
              <div className="studio-history-info">
                <div className="studio-history-title"><h3>{item.product}</h3><span>{item.platform}</span></div>
                <p>{item.contentType} · {new Date(item.createdAt).toLocaleString()}</p>
                {editingId === item._id ? <div className="studio-edit-area">
                  <textarea value={editedContent} onChange={(e) => setEditedContent(e.target.value)} rows={6}/>
                  <div className="studio-edit-actions"><button onClick={() => updateContent(item._id)} disabled={updating}>{updating ? "Saving..." : "Save changes"}</button><button onClick={() => setEditingId(null)}>Cancel</button></div>
                </div> : <div className="studio-history-content">{item.content}</div>}
              </div>
              <div className="studio-history-actions">
                <button title="Edit" onClick={() => startEditing(item)} disabled={editingId !== null}><Pencil size={16}/></button>
                <button title="Download" onClick={() => downloadContent(item.content, item.product)}><Download size={16}/></button>
                <button title="Delete" className="delete" onClick={() => deleteContent(item._id)} disabled={deletingId === item._id}><Trash2 size={16}/></button>
              </div>
            </article>
          ))}</div>}
      </section>
    </div>
  );
}
