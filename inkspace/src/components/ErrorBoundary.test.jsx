import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import ErrorBoundary from "./ErrorBoundary";

describe("ErrorBoundary", () => {
  let consoleErrorSpy;

  beforeEach(() => {
    consoleErrorSpy = jest.spyOn(console, "error").mockImplementation(() => {});
  });

  afterEach(() => {
    consoleErrorSpy.mockRestore();
  });

  test("renders fallback UI when a child throws and recovers on Try again", async () => {
    const user = userEvent.setup();
    let shouldCrash = true;

    function DynamicChild() {
      if (shouldCrash) {
        throw new Error("Simulated render crash");
      }
      return <p>Healthy content</p>;
    }

    render(
      <ErrorBoundary>
        <DynamicChild />
      </ErrorBoundary>
    );

    expect(screen.getByRole("alert")).toBeInTheDocument();
    expect(screen.getByText(/something went wrong/i)).toBeInTheDocument();

    shouldCrash = false;
    await user.click(screen.getByRole("button", { name: /try again/i }));
    expect(screen.getByText("Healthy content")).toBeInTheDocument();
  });
});
