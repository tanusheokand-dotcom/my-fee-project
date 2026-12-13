import { render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import App from "./App";
import { ThemeProvider } from "./context/ThemeContext";
import { AuthProvider } from "./context/AuthContext";
import { BookmarksProvider } from "./context/BookmarksContext";
import { seedDemoData, setSessionUserId } from "./utils/storage";
import { DEMO_USER } from "./data/demoUser";

function renderApp(initialEntries = ["/"]) {
  return render(
    <MemoryRouter initialEntries={initialEntries}>
      <ThemeProvider>
        <AuthProvider>
          <BookmarksProvider>
            <App />
          </BookmarksProvider>
        </AuthProvider>
      </ThemeProvider>
    </MemoryRouter>
  );
}

describe("App routing and protection", () => {
  test("redirects unauthenticated users from protected routes to /login", async () => {
    renderApp(["/dashboard"]);

    await waitFor(() => {
      expect(screen.getByRole("heading", { name: "Welcome back" })).toBeInTheDocument();
    });
    expect(screen.getByText("Please log in to continue.")).toBeInTheDocument();
  });

  test("renders Home for authenticated users and NotFound for unknown routes", async () => {
    seedDemoData();
    setSessionUserId(DEMO_USER.id);

    renderApp(["/"]);
    await waitFor(() => {
      expect(
        screen.getByRole("heading", { name: "Ideas Worth Sharing." })
      ).toBeInTheDocument();
    });

    renderApp(["/some-unknown-route"]);
    await waitFor(() => {
      expect(screen.getByRole("heading", { name: "404" })).toBeInTheDocument();
    });
  });

  test("omits Categories from main navbar and redirects /categories to /explore", async () => {
    seedDemoData();
    setSessionUserId(DEMO_USER.id);

    renderApp(["/categories"]);

    const nav = screen.getByRole("navigation", { name: "Main" });
    expect(nav).not.toHaveTextContent("Categories");
    expect(nav).toHaveTextContent("Home");
    expect(nav).toHaveTextContent("Explore");
    expect(nav).toHaveTextContent("Bookmarks");
    expect(nav).toHaveTextContent("Write");
    expect(nav).toHaveTextContent("Dashboard");

    await waitFor(() => {
      expect(
        screen.getByRole("heading", { name: "Explore articles" })
      ).toBeInTheDocument();
    });
  });
});
