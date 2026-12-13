import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { KEYS, load, save } from "../utils/storage";

const BookmarksContext = createContext(null);

export function BookmarksProvider({ children }) {
  const [ids, setIds] = useState(() => load(KEYS.bookmarks, []));

  useEffect(() => {
    save(KEYS.bookmarks, ids);
  }, [ids]);

  const toggleBookmark = useCallback((id) => {
    setIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  }, []);

  const idSet = useMemo(() => new Set(ids), [ids]);
  const isBookmarked = useCallback((id) => idSet.has(id), [idSet]);

  const value = useMemo(
    () => ({ ids, toggleBookmark, isBookmarked }),
    [ids, toggleBookmark, isBookmarked]
  );

  return (
    <BookmarksContext.Provider value={value}>
      {children}
    </BookmarksContext.Provider>
  );
}

export const useBookmarks = () => useContext(BookmarksContext);