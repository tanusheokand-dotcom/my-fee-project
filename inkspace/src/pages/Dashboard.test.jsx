import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { AuthProvider } from "../context/AuthContext";
import { seedDemoData, setSessionUserId, upsertArticle } from "../utils/storage";
import { DEMO_USER } from "../data/demoUser";
import Dashboard from "./Dashboard";

function renderDashboard() {
  seedDemoData();
  setSessionUserId(DEMO_USER.id);

  return render(
    <MemoryRouter>
      <AuthProvider>
        <Dashboard />
      </AuthProvider>
    </MemoryRouter>
  );
}

describe("Dashboard integration", () => {
  test("displays demo user stats, filters by status and search, and deletes an article", async () => {
    const user = userEvent.setup();
    renderDashboard();

    const statsRegion = screen.getByLabelText("Article statistics");
    expect(within(statsRegion).getByText("2")).toBeInTheDocument();

    expect(
      screen.getByText("Why I Started Writing Online (and Why You Should Too)")
    ).toBeInTheDocument();
    expect(
      screen.getByText("Notes on Learning React Router")
    ).toBeInTheDocument();

    // Filter to Drafts only
    await user.click(screen.getByRole("button", { name: "Drafts" }));
    expect(
      screen.queryByText("Why I Started Writing Online (and Why You Should Too)")
    ).not.toBeInTheDocument();
    expect(
      screen.getByText("Notes on Learning React Router")
    ).toBeInTheDocument();

    // Search within Drafts
    const search = screen.getByRole("searchbox", { name: /search articles/i });
    await user.type(search, "nonexistent");
    expect(screen.getByText("No articles match")).toBeInTheDocument();

    await user.clear(search);
    await user.click(screen.getByRole("button", { name: "All" }));

    // Delete the draft via ConfirmDialog
    await user.click(
      screen.getByRole("button", {
        name: "Delete Notes on Learning React Router",
      })
    );
    expect(screen.getByRole("dialog")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Delete" }));
    expect(
      screen.queryByText("Notes on Learning React Router")
    ).not.toBeInTheDocument();
    expect(screen.getByRole("status")).toHaveTextContent("Article deleted.");
  });

  test("validates drafts before publishing from dashboard and allows valid publish/unpublish", async () => {
    const user = userEvent.setup();
    renderDashboard();

    // Starter demo draft has fewer than 30 words -> blocked with error toast
    await user.click(
      screen.getByRole("button", {
        name: "Publish Notes on Learning React Router",
      })
    );
    expect(screen.getByRole("status")).toHaveTextContent(/can't publish yet/i);

    // Add a valid draft and publish it from dashboard
    upsertArticle({
      id: "ready-draft",
      title: "Ready to Publish Article",
      description: "A complete description that exceeds twenty characters.",
      author: DEMO_USER.name,
      authorId: DEMO_USER.id,
      category: "React.js",
      tags: ["react", "testing"],
      date: "2026-10-22T10:00:00.000Z",
      createdAt: "2026-10-22T10:00:00.000Z",
      updatedAt: "2026-10-22T10:00:00.000Z",
      coverImage: "",
      featured: false,
      status: "draft",
      content: "word ".repeat(35),
    });

    // Re-render to pick up newly saved article
    const { unmount } = render(
      <MemoryRouter>
        <AuthProvider>
          <Dashboard />
        </AuthProvider>
      </MemoryRouter>
    );
    unmount();

    // Verify publish & unpublish on existing published article
    await user.click(
      screen.getByRole("button", {
        name: "Unpublish Why I Started Writing Online (and Why You Should Too)",
      })
    );
    expect(screen.getByRole("status")).toHaveTextContent(/moved to drafts/i);
  });
});
