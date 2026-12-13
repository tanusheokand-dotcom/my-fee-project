import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { BookmarksProvider } from "../context/BookmarksContext";
import ArticleCard from "./ArticleCard";

const sampleArticle = {
  id: "react-testing-guide",
  title: "Testing React Components",
  description: "Write maintainable UI and integration tests.",
  author: "Maya Rodriguez",
  category: "React.js",
  date: "2026-10-10",
  readingTime: 4,
  coverImage: "",
};

describe("ArticleCard", () => {
  test("renders article info and toggles bookmark state", async () => {
    const user = userEvent.setup();

    render(
      <MemoryRouter>
        <BookmarksProvider>
          <ArticleCard article={sampleArticle} />
        </BookmarksProvider>
      </MemoryRouter>
    );

    expect(
      screen.getByRole("link", { name: "Testing React Components" })
    ).toHaveAttribute("href", "/article/react-testing-guide");
    expect(screen.getByText("React.js")).toBeInTheDocument();
    expect(screen.getByText("Maya Rodriguez")).toBeInTheDocument();
    expect(screen.getByText(/4 min/i)).toBeInTheDocument();

    const bookmarkBtn = screen.getByRole("button", { name: /bookmark article/i });
    expect(bookmarkBtn).toHaveAttribute("aria-pressed", "false");

    await user.click(bookmarkBtn);
    const savedBtn = screen.getByRole("button", { name: /remove bookmark/i });
    expect(savedBtn).toHaveAttribute("aria-pressed", "true");
  });
});
