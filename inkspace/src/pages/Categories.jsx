import { useMemo } from "react";
import { Link } from "react-router-dom";
import { Folder } from "lucide-react";
import useArticles from "../hooks/useArticles";
import { CATEGORIES } from "../data/articles";

export default function Categories() {
  const { articles, loading, error } = useArticles();

  const countsByCategory = useMemo(() => {
    const counts = {};
    for (const article of articles) {
      counts[article.category] = (counts[article.category] || 0) + 1;
    }
    return counts;
  }, [articles]);

  return (
    <div className="container page">
      <h1>Categories</h1>
      <p className="muted">Pick a topic and dive in.</p>

      {error && <div className="alert error" role="alert">{error}</div>}

      <div className="grid category-grid">
        {CATEGORIES.map((c) => {
          const count = countsByCategory[c] || 0;
          return (
            <Link
              key={c}
              to={`/explore?category=${encodeURIComponent(c)}`}
              className="category-card"
            >
              <Folder size={26} />
              <h3>{c}</h3>
              <p className="muted">
                {loading ? "Loading..." : `${count} article${count === 1 ? "" : "s"}`}
              </p>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

