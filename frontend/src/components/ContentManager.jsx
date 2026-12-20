import React, { useState } from "react";
import {
  FileText,
  Plus,
  Trash2,
  Search,
  Copy,
} from "lucide-react";

function ContentManager() {
  const [contents, setContents] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("marketingContents") || "[]");
    } catch {
      return [];
    }
  });

  const [form, setForm] = useState({
    title: "",
    platform: "Instagram",
    type: "Social Media Post",
    status: "Draft",
    description: "",
  });

  const [search, setSearch] = useState("");

  const saveContents = (updatedContents) => {
    setContents(updatedContents);
    localStorage.setItem(
      "marketingContents",
      JSON.stringify(updatedContents)
    );
  };

  const handleAddContent = (e) => {
    e.preventDefault();

    if (!form.title.trim() || !form.description.trim()) {
      alert("Please enter content title and description.");
      return;
    }

    const newContent = {
      id: Date.now(),
      ...form,
      createdAt: new Date().toLocaleDateString("en-IN"),
    };

    saveContents([newContent, ...contents]);

    setForm({
      title: "",
      platform: "Instagram",
      type: "Social Media Post",
      status: "Draft",
      description: "",
    });
  };

  const deleteContent = (id) => {
    saveContents(contents.filter((content) => content.id !== id));
  };

  const updateStatus = (id, status) => {
    const updated = contents.map((content) =>
      content.id === id ? { ...content, status } : content
    );

    saveContents(updated);
  };

  const copyContent = async (description) => {
    try {
      await navigator.clipboard.writeText(description);
      alert("Content copied!");
    } catch {
      alert("Unable to copy content. Please copy it manually.");
    }
  };

  const filteredContents = contents.filter((content) =>
    `${content.title} ${content.platform} ${content.type}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="content-manager-page">
      <div className="content-manager-header">
        <div>
          <h1>Content Management</h1>
          <p>Create and organize your marketing content.</p>
        </div>

        <FileText size={30} color="#f97316" />
      </div>

      <div className="content-form-card">
        <h2>
          <Plus size={20} />
          Create Content
        </h2>

        <form onSubmit={handleAddContent}>
          <label>Content Title</label>
          <input
            type="text"
            placeholder="Enter content title"
            value={form.title}
            onChange={(e) =>
              setForm({ ...form, title: e.target.value })
            }
            required
          />

          <label>Platform</label>
          <select
            value={form.platform}
            onChange={(e) =>
              setForm({ ...form, platform: e.target.value })
            }
          >
            <option>Instagram</option>
            <option>Facebook</option>
            <option>YouTube</option>
            <option>LinkedIn</option>
            <option>Google Ads</option>
          </select>

          <label>Content Type</label>
          <select
            value={form.type}
            onChange={(e) =>
              setForm({ ...form, type: e.target.value })
            }
          >
            <option>Social Media Post</option>
            <option>Advertisement</option>
            <option>Blog</option>
            <option>Video Script</option>
            <option>Email Marketing</option>
          </select>

          <label>Status</label>
          <select
            value={form.status}
            onChange={(e) =>
              setForm({ ...form, status: e.target.value })
            }
          >
            <option>Draft</option>
            <option>Ready</option>
            <option>Published</option>
          </select>

          <label>Content Description</label>
          <textarea
            rows="5"
            placeholder="Write your marketing content here..."
            value={form.description}
            onChange={(e) =>
              setForm({ ...form, description: e.target.value })
            }
            required
          />

          <button className="content-add-btn" type="submit">
            <Plus size={17} />
            Save Content
          </button>
        </form>
      </div>

      <div className="content-list-card">
        <div className="content-list-header">
          <div>
            <h2>Saved Content</h2>
            <p>{contents.length} content item(s)</p>
          </div>

          <div className="content-search">
            <Search size={17} />
            <input
              type="text"
              placeholder="Search content..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        {filteredContents.length === 0 ? (
          <div className="content-empty">
            <FileText size={35} />
            <p>No content found.</p>
          </div>
        ) : (
          <div className="content-items">
            {filteredContents.map((content) => (
              <div className="content-item" key={content.id}>
                <div className="content-item-header">
                  <div>
                    <h3>{content.title}</h3>
                    <p>
                      {content.platform} · {content.type}
                    </p>
                  </div>

                  <button
                    className="content-delete-btn"
                    onClick={() => deleteContent(content.id)}
                    title="Delete content"
                  >
                    <Trash2 size={17} />
                  </button>
                </div>

                <p className="content-description">
                  {content.description}
                </p>

                <div className="content-item-footer">
                  <span>Created: {content.createdAt}</span>

                  <select
                    value={content.status}
                    onChange={(e) =>
                      updateStatus(content.id, e.target.value)
                    }
                  >
                    <option>Draft</option>
                    <option>Ready</option>
                    <option>Published</option>
                  </select>

                  <button
                    className="content-copy-btn"
                    onClick={() => copyContent(content.description)}
                  >
                    <Copy size={15} />
                    Copy
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default ContentManager;
