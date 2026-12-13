import { memo } from "react";
import { Link } from "react-router-dom";
import { Bookmark, Clock } from "lucide-react";
import { useBookmarks } from "../context/BookmarksContext";
import { formatDate } from "../utils/helpers";
import { getCover, handleImgError } from "../utils/cover";

/**
 * Pure memoized card view: only re-renders when its own article,
 * saved state, or stable toggle handler changes.
 */
export const ArticleCardView = memo(function ArticleCardView({
  article,
  saved,
  onToggleBookmark,
}) {
  return (
    <article className="card">
      <Link to={`/article/${article.id}`} className="card-image">
        <img
          src={getCover(article)}
          alt=""
          loading="lazy"
          onError={(e) => handleImgError(e, article)}
        />
      </Link>

      <div className="card-body">
        <div className="card-top">
          <span className="badge">{article.category}</span>
          <button
            type="button"
            className={`icon-btn small ${saved ? "saved" : ""}`}
            onClick={() => onToggleBookmark(article.id)}
            aria-label={saved ? "Remove bookmark" : "Bookmark article"}
            aria-pressed={saved}
          >
            <Bookmark size={16} fill={saved ? "currentColor" : "none"} />
          </button>
        </div>

        <h3>
          <Link to={`/article/${article.id}`}>{article.title}</Link>
        </h3>
        <p className="muted clamp">{article.description}</p>

        <div className="meta">
          <span className="avatar">{article.author.charAt(0)}</span>
          <span>{article.author}</span>
          <span>·</span>
          <span>{formatDate(article.date)}</span>
          <span>·</span>
          <span className="inline">
            <Clock size={13} /> {article.readingTime} min
          </span>
        </div>
      </div>
    </article>
  );
});

export default function ArticleCard({ article }) {
  const { isBookmarked, toggleBookmark } = useBookmarks();
  return (
    <ArticleCardView
      article={article}
      saved={isBookmarked(article.id)}
      onToggleBookmark={toggleBookmark}
    />
  );
}
