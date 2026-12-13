import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { AuthProvider } from "../context/AuthContext";
import Signup from "./Signup";

function renderSignup() {
  return render(
    <MemoryRouter initialEntries={["/signup"]}>
      <AuthProvider>
        <Routes>
          <Route path="/signup" element={<Signup />} />
          <Route path="/" element={<div>Home Destination</div>} />
        </Routes>
      </AuthProvider>
    </MemoryRouter>
  );
}

describe("Signup page", () => {
  test("shows validation messages for invalid form fields", async () => {
    const user = userEvent.setup();
    renderSignup();

    await user.type(screen.getByLabelText("Full name"), "A");
    await user.type(screen.getByLabelText("Email"), "bad-email");
    await user.type(screen.getByLabelText("Password"), "short");
    await user.type(screen.getByLabelText("Confirm password"), "different");

    await user.click(screen.getByRole("button", { name: "Sign up" }));

    expect(
      screen.getByText("Name must be at least 2 characters.")
    ).toBeInTheDocument();
    expect(screen.getByText("Enter a valid email address.")).toBeInTheDocument();
    expect(
      screen.getByText("Password must be at least 8 characters.")
    ).toBeInTheDocument();
    expect(screen.getByText("Passwords do not match.")).toBeInTheDocument();
  });

  test("rejects duplicate demo email and allows new valid account signup", async () => {
    const user = userEvent.setup();
    renderSignup();

    await user.type(screen.getByLabelText("Full name"), "Alex Rivera");
    await user.type(screen.getByLabelText("Email"), "demo@inkspace.dev");
    await user.type(screen.getByLabelText("Password"), "secure123");
    await user.type(screen.getByLabelText("Confirm password"), "secure123");
    await user.click(screen.getByRole("button", { name: "Sign up" }));

    expect(screen.getByRole("alert")).toHaveTextContent(
      "An account with this email already exists."
    );

    await user.clear(screen.getByLabelText("Email"));
    await user.type(screen.getByLabelText("Email"), "alex@inkspace.dev");
    await user.click(screen.getByRole("button", { name: "Sign up" }));

    expect(screen.getByText("Home Destination")).toBeInTheDocument();
  });
});
