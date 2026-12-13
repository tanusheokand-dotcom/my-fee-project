import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { BookmarksProvider } from "../context/BookmarksContext";
import Explore from "./Explore";

function renderExplore(initialUrl = "/explore") {
  return render(
    <MemoryRouter initialEntries={[initialUrl]}>
      <BookmarksProvider>
        <Explore />
      </BookmarksProvider>
    </MemoryRouter>
  );
}

describe("Explore page", () => {
  test("shows loading skeletons then renders articles with search, category filter, and pagination", async () => {
    const user = userEvent.setup();
    renderExplore();

    expect(screen.getByLabelText("Loading articles")).toBeInTheDocument();

    await waitFor(
      () => {
        expect(
          screen.queryByLabelText("Loading articles")
        ).not.toBeInTheDocument();
      },
      { timeout: 1500 }
    );

    expect(screen.getByText(/9 articles found/i)).toBeInTheDocument();

    // Load more shows remaining articles (PAGE_SIZE is 6)
    const loadMoreBtn = screen.getByRole("button", { name: "Load more" });
    await user.click(loadMoreBtn);
    expect(
      screen.queryByRole("button", { name: "Load more" })
    ).not.toBeInTheDocument();

    // Filter by category
    await user.click(screen.getByRole("button", { name: "Career" }));
    expect(screen.getByText(/1 article found/i)).toBeInTheDocument();
    expect(
      screen.getByText("How to Land Your First Developer Job in 6 Months")
    ).toBeInTheDocument();

    // Search with no match renders empty state
    const search = screen.getByRole("searchbox", { name: /search articles/i });
    await user.type(search, "zzzzunknown");
    expect(screen.getByText("No matching articles")).toBeInTheDocument();
  });
});
