import { useMemo } from "react";
import { Link } from "react-router-dom";
import { BookmarkX } from "lucide-react";
import ArticleGrid from "../components/ArticleGrid";
import { useBookmarks } from "../context/BookmarksContext";
import useArticles from "../hooks/useArticles";

export default function Bookmarks() {
  const { ids } = useBookmarks();
  const { articles, loading, error } = useArticles();

  const saved = useMemo(() => {
    const idSet = new Set(ids);
    return articles.filter((a) => idSet.has(a.id));
  }, [articles, ids]);

  return (
    <div className="container page">
      <h1>Your bookmarks</h1>
      <p className="muted">Stories you saved to read later. Saved in this browser.</p>

      {error && <div className="alert error" role="alert">{error}</div>}

      {!loading && saved.length === 0 ? (
        <div className="empty-state">
          <BookmarkX size={44} />
          <h3>No saved articles yet</h3>
          <p className="muted">
            Tap the bookmark icon on any article and it will appear here.
          </p>
          <Link to="/explore" className="btn btn-primary">Discover articles</Link>
        </div>
      ) : (
        <ArticleGrid articles={saved} loading={loading} />
      )}
    </div>
  );
}

