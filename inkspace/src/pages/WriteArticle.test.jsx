import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { AuthProvider } from "../context/AuthContext";
import { seedDemoData, setSessionUserId } from "../utils/storage";
import { DEMO_USER } from "../data/demoUser";
import WriteArticle from "./WriteArticle";

function renderWrite(initialPath = "/write") {
  seedDemoData();
  setSessionUserId(DEMO_USER.id);

  return render(
    <MemoryRouter initialEntries={[initialPath]}>
      <AuthProvider>
        <Routes>
          <Route path="/write" element={<WriteArticle />} />
          <Route path="/write/:id" element={<WriteArticle />} />
        </Routes>
      </AuthProvider>
    </MemoryRouter>
  );
}

describe("WriteArticle page", () => {
  test("validates required fields on publish and updates live word count", async () => {
    const user = userEvent.setup();
    renderWrite();

    await user.click(screen.getByRole("button", { name: /publish article/i }));
    expect(
      screen.getByText("Title must be at least 5 characters.")
    ).toBeInTheDocument();
    expect(
      screen.getByText("Write at least 30 words before publishing.")
    ).toBeInTheDocument();

    const contentArea = screen.getByLabelText("Markdown content");
    await user.type(contentArea, "Hello React testing world");
    expect(screen.getByText(/4/)).toBeInTheDocument();
    expect(screen.getByText(/~1 min read/i)).toBeInTheDocument();
  });

  test("saves a valid draft and navigates to edit route", async () => {
    const user = userEvent.setup();
    renderWrite();

    await user.type(screen.getByLabelText("Title"), "My New Engineering Draft");
    await user.click(screen.getByRole("button", { name: /save draft/i }));

    expect(screen.getByText("Edit article")).toBeInTheDocument();
    expect(screen.getByText("Draft saved.")).toBeInTheDocument();
  });

  test("loads existing draft and shows not-found message for invalid id", () => {
    renderWrite("/write/notes-on-learning-react-router");
    expect(screen.getByLabelText("Title")).toHaveValue(
      "Notes on Learning React Router"
    );

    const { unmount } = renderWrite("/write/non-existent-id");
    expect(screen.getByText("Article not found")).toBeInTheDocument();
    unmount();
  });
});
