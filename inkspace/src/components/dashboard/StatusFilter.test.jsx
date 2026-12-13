import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import StatusFilter from "./StatusFilter";

describe("StatusFilter", () => {
  test("renders status options and reflects active selection", async () => {
    const user = userEvent.setup();
    const handleChange = jest.fn();

    render(<StatusFilter active="all" onChange={handleChange} />);

    expect(screen.getByRole("button", { name: "All" })).toHaveAttribute(
      "aria-pressed",
      "true"
    );
    expect(screen.getByRole("button", { name: "Published" })).toHaveAttribute(
      "aria-pressed",
      "false"
    );

    await user.click(screen.getByRole("button", { name: "Drafts" }));
    expect(handleChange).toHaveBeenCalledWith("draft");
  });
});
