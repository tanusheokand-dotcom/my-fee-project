import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { AuthProvider } from "../context/AuthContext";
import Login from "./Login";

function renderLogin() {
  return render(
    <MemoryRouter initialEntries={["/login"]}>
      <AuthProvider>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/" element={<div>Home Destination</div>} />
        </Routes>
      </AuthProvider>
    </MemoryRouter>
  );
}

describe("Login page", () => {
  test("validates empty/invalid inputs before authenticating", async () => {
    const user = userEvent.setup();
    renderLogin();

    await user.click(screen.getByRole("button", { name: "Log in" }));
    expect(screen.getByText("Enter a valid email address.")).toBeInTheDocument();
    expect(screen.getByText("Enter your password.")).toBeInTheDocument();
  });

  test("fills demo credentials and logs in successfully", async () => {
    const user = userEvent.setup();
    renderLogin();

    await user.click(screen.getByRole("button", { name: "Use demo account" }));
    expect(screen.getByLabelText("Email")).toHaveValue("demo@inkspace.dev");
    expect(screen.getByLabelText("Password")).toHaveValue("demo1234");

    await user.click(screen.getByRole("button", { name: "Log in" }));
    expect(screen.getByText("Home Destination")).toBeInTheDocument();
  });

  test("shows error alert on wrong password", async () => {
    const user = userEvent.setup();
    renderLogin();

    await user.type(screen.getByLabelText("Email"), "demo@inkspace.dev");
    await user.type(screen.getByLabelText("Password"), "wrongpass");
    await user.click(screen.getByRole("button", { name: "Log in" }));

    expect(screen.getByRole("alert")).toHaveTextContent(
      "Incorrect email or password."
    );
  });
});
