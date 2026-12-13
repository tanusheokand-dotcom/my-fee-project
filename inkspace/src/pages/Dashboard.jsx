import { useCallback, useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { FileText, PenSquare } from "lucide-react";
import SearchBar from "../components/SearchBar";
import ConfirmDialog from "../components/ConfirmDialog";
import DashboardStats from "../components/dashboard/DashboardStats";
import StatusFilter from "../components/dashboard/StatusFilter";
import ArticleTable from "../components/dashboard/ArticleTable";
import { useAuth } from "../context/AuthContext";
import { getUserArticles, upsertArticle, deleteArticle } from "../utils/storage";
import { validatePublish } from "../utils/helpers";

export default function Dashboard() {
  const { user } = useAuth();
  const [articles, setArticles] = useState(() => getUserArticles(user.id));
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("all");
  const [toDelete, setToDelete] = useState(null);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 3000);
    return () => clearTimeout(t);
  }, [toast]);

  const refresh = useCallback(
    () => setArticles(getUserArticles(user.id)),
    [user.id]
  );

  const stats = useMemo(() => {
    const published = articles.filter((a) => a.status === "published").length;
    return {
      total: articles.length,
      published,
      drafts: articles.length - published,
      words: articles.reduce((sum, a) => sum + a.wordCount, 0),
    };
  }, [articles]);

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase();
    return articles.filter((a) => {
      if (status !== "all" && a.status !== status) return false;
      if (!term) return true;
      return (
        a.title.toLowerCase().includes(term) ||
        a.category.toLowerCase().includes(term) ||
        a.tags.some((t) => t.toLowerCase().includes(term))
      );
    });
  }, [articles, query, status]);

  const togglePublish = useCallback(
    (article) => {
      const now = new Date().toISOString();
      if (article.status === "published") {
        upsertArticle({ ...article, status: "draft", updatedAt: now });
        setToast({ type: "ok", text: `"${article.title}" moved to drafts.` });
      } else {
        const errs = validatePublish(article);
        const first = Object.values(errs)[0];
        if (first) {
          setToast({
            type: "error",
            text: `Can't publish yet: ${first} Open the editor to fix it.`,
          });
          return;
        }
        upsertArticle({ ...article, status: "published", date: now, updatedAt: now });
        setToast({ type: "ok", text: `"${article.title}" is now published.` });
      }
      refresh();
    },
    [refresh]
  );

  const confirmDelete = useCallback(() => {
    if (!toDelete) return;
    deleteArticle(toDelete.id);
    setToast({ type: "ok", text: "Article deleted." });
    setToDelete(null);
    refresh();
  }, [toDelete, refresh]);

  const cancelDelete = useCallback(() => setToDelete(null), []);

  return (
    <div className="container page">
      <div className="write-head">
        <div>
          <h1>Dashboard</h1>
          <p className="muted">Welcome back, {user.name}. Manage your stories here.</p>
        </div>
        <Link to="/write" className="btn btn-primary">
          <PenSquare size={16} /> New article
        </Link>
      </div>

      <DashboardStats stats={stats} />

      <div className="toolbar">
        <SearchBar
          value={query}
          onChange={setQuery}
          placeholder="Search your articles by title, category or tag..."
        />
      </div>

      <StatusFilter active={status} onChange={setStatus} />

      {articles.length === 0 ? (
        <div className="empty-state">
          <FileText size={44} />
          <h3>You haven't written anything yet</h3>
          <p className="muted">Your first story is one click away.</p>
          <Link to="/write" className="btn btn-primary">Write your first article</Link>
        </div>
      ) : filtered.length === 0 ? (
        <div className="empty-state">
          <FileText size={40} />
          <h3>No articles match</h3>
          <p className="muted">Try another search or filter.</p>
        </div>
      ) : (
        <ArticleTable
          articles={filtered}
          onTogglePublish={togglePublish}
          onDeleteRequest={setToDelete}
        />
      )}

      {toDelete && (
        <ConfirmDialog
          title="Delete this article?"
          message={`"${toDelete.title}" will be permanently removed. This can't be undone.`}
          onConfirm={confirmDelete}
          onCancel={cancelDelete}
        />
      )}

      {toast && (
        <div
          className={`toast ${toast.type === "error" ? "error" : ""}`}
          role="status"
        >
          {toast.text}
        </div>
      )}
    </div>
  );
}
