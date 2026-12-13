import { render, screen } from "@testing-library/react";
import DashboardStats from "./DashboardStats";

describe("DashboardStats", () => {
  test("renders all four dashboard stat cards with formatted numbers", () => {
    render(
      <DashboardStats
        stats={{ total: 5, published: 3, drafts: 2, words: 12450 }}
      />
    );

    expect(screen.getByLabelText("Article statistics")).toBeInTheDocument();
    expect(screen.getByText("Total articles")).toBeInTheDocument();
    expect(screen.getByText("5")).toBeInTheDocument();
    expect(screen.getByText("Published")).toBeInTheDocument();
    expect(screen.getByText("3")).toBeInTheDocument();
    expect(screen.getByText("Drafts")).toBeInTheDocument();
    expect(screen.getByText("2")).toBeInTheDocument();
    expect(screen.getByText("Words written")).toBeInTheDocument();
    expect(screen.getByText((12450).toLocaleString())).toBeInTheDocument();
  });
});
