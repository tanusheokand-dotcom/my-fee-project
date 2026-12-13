import { memo } from "react";
import { Link } from "react-router-dom";
import { Download, Eye, Pencil, Trash2, Upload } from "lucide-react";
import { formatDate } from "../../utils/helpers";

const ArticleTableRow = memo(function ArticleTableRow({
  article,
  onTogglePublish,
  onDeleteRequest,
}) {
  const isPublished = article.status === "published";

  return (
    <tr>
      <td>
        <Link to={`/write/${article.id}`} className="row-title">
          {article.title}
        </Link>
        <div className="muted small-text">{article.category}</div>
      </td>
      <td>
        <span className={`badge ${article.status}`}>{article.status}</span>
      </td>
      <td>{article.wordCount}</td>
      <td>{formatDate(article.updatedAt || article.date)}</td>
      <td>
        <div className="row-actions">
          <Link
            to={`/write/${article.id}`}
            className="icon-btn small"
            title="Edit"
            aria-label={`Edit ${article.title}`}
          >
            <Pencil size={14} />
          </Link>
          {isPublished && (
            <Link
              to={`/article/${article.id}`}
              className="icon-btn small"
              title="View"
              aria-label={`View ${article.title}`}
            >
              <Eye size={14} />
            </Link>
          )}
          <button
            type="button"
            className="icon-btn small"
            title={isPublished ? "Unpublish" : "Publish"}
            aria-label={`${isPublished ? "Unpublish" : "Publish"} ${article.title}`}
            onClick={() => onTogglePublish(article)}
          >
            {isPublished ? <Download size={14} /> : <Upload size={14} />}
          </button>
          <button
            type="button"
            className="icon-btn small danger"
            title="Delete"
            aria-label={`Delete ${article.title}`}
            onClick={() => onDeleteRequest(article)}
          >
            <Trash2 size={14} />
          </button>
        </div>
      </td>
    </tr>
  );
});

/**
 * Memoized article management table used on the Dashboard page.
 */
function ArticleTable({ articles, onTogglePublish, onDeleteRequest }) {
  return (
    <div className="table-wrap">
      <table className="table">
        <thead>
          <tr>
            <th>Title</th>
            <th>Status</th>
            <th>Words</th>
            <th>Updated</th>
            <th className="right">Actions</th>
          </tr>
        </thead>
        <tbody>
          {articles.map((article) => (
            <ArticleTableRow
              key={article.id}
              article={article}
              onTogglePublish={onTogglePublish}
              onDeleteRequest={onDeleteRequest}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default memo(ArticleTable);
