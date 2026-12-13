import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import CategoryFilter from "./CategoryFilter";

describe("CategoryFilter", () => {
  const categories = ["React.js", "Productivity", "Career"];

  test("renders All and provided categories with correct aria-pressed state", () => {
    render(
      <CategoryFilter categories={categories} active="React.js" onChange={jest.fn()} />
    );

    expect(screen.getByRole("button", { name: "All" })).toHaveAttribute(
      "aria-pressed",
      "false"
    );
    expect(screen.getByRole("button", { name: "React.js" })).toHaveAttribute(
      "aria-pressed",
      "true"
    );
    expect(screen.getByRole("button", { name: "Career" })).toBeInTheDocument();
  });

  test("invokes onChange with selected category on click", async () => {
    const user = userEvent.setup();
    const handleChange = jest.fn();

    render(
      <CategoryFilter categories={categories} active="All" onChange={handleChange} />
    );

    await user.click(screen.getByRole("button", { name: "Productivity" }));
    expect(handleChange).toHaveBeenCalledWith("Productivity");
  });
});
