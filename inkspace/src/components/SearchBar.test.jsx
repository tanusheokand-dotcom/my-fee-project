import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import SearchBar from "./SearchBar";

describe("SearchBar", () => {
  test("renders search input and calls onChange while typing", async () => {
    const user = userEvent.setup();
    const handleChange = jest.fn();

    render(<SearchBar value="" onChange={handleChange} placeholder="Search..." />);

    const input = screen.getByRole("searchbox", { name: /search articles/i });
    expect(input).toHaveAttribute("placeholder", "Search...");

    await user.type(input, "react");
    expect(handleChange).toHaveBeenCalledTimes(5);
    expect(handleChange).toHaveBeenLastCalledWith("t");
  });

  test("conditionally renders clear button only when value is non-empty", async () => {
    const user = userEvent.setup();
    const handleChange = jest.fn();

    const { rerender } = render(<SearchBar value="" onChange={handleChange} />);
    expect(
      screen.queryByRole("button", { name: /clear search/i })
    ).not.toBeInTheDocument();

    rerender(<SearchBar value="hooks" onChange={handleChange} />);
    const clearBtn = screen.getByRole("button", { name: /clear search/i });
    await user.click(clearBtn);
    expect(handleChange).toHaveBeenCalledWith("");
  });

  test("calls onSubmit with current value on form submit", async () => {
    const user = userEvent.setup();
    const handleSubmit = jest.fn();

    render(<SearchBar value="router" onChange={jest.fn()} onSubmit={handleSubmit} />);

    const input = screen.getByRole("searchbox", { name: /search articles/i });
    await user.type(input, "{enter}");
    expect(handleSubmit).toHaveBeenCalledWith("router");
  });
});
