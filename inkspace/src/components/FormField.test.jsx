import { render, screen } from "@testing-library/react";
import FormField from "./FormField";

describe("FormField", () => {
  test("associates label with child input and shows hint when no error", () => {
    render(
      <FormField id="tags" label="Tags" hint="Separate with commas">
        <input id="tags" />
      </FormField>
    );

    expect(screen.getByLabelText("Tags")).toBeInTheDocument();
    expect(screen.getByText("Separate with commas")).toBeInTheDocument();
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  });

  test("displays error alert and hides hint when error is provided", () => {
    render(
      <FormField
        id="title"
        label="Title"
        hint="Keep it concise"
        error="Title is required."
      >
        <input id="title" aria-invalid="true" />
      </FormField>
    );

    expect(screen.getByRole("alert")).toHaveTextContent("Title is required.");
    expect(screen.queryByText("Keep it concise")).not.toBeInTheDocument();
  });
});
