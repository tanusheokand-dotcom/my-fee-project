import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import ArticleTable from "./ArticleTable";

const sampleRows = [
  {
    id: "pub-1",
    title: "Published Post",
    category: "React.js",
    status: "published",
    wordCount: 420,
    date: "2026-10-12T10:00:00.000Z",
    updatedAt: "2026-10-12T10:00:00.000Z",
  },
  {
    id: "draft-1",
    title: "Draft Post",
    category: "Career",
    status: "draft",
    wordCount: 110,
    date: "2026-10-14T10:00:00.000Z",
    updatedAt: "2026-10-14T10:00:00.000Z",
  },
];

describe("ArticleTable", () => {
  test("renders rows and triggers publish/unpublish and delete callbacks", async () => {
    const user = userEvent.setup();
    const onTogglePublish = jest.fn();
    const onDeleteRequest = jest.fn();

    render(
      <MemoryRouter>
        <ArticleTable
          articles={sampleRows}
          onTogglePublish={onTogglePublish}
          onDeleteRequest={onDeleteRequest}
        />
      </MemoryRouter>
    );

    expect(screen.getByText("Published Post")).toBeInTheDocument();
    expect(screen.getByText("Draft Post")).toBeInTheDocument();

    // Only published rows show the View link
    expect(
      screen.getByRole("link", { name: "View Published Post" })
    ).toHaveAttribute("href", "/article/pub-1");
    expect(
      screen.queryByRole("link", { name: "View Draft Post" })
    ).not.toBeInTheDocument();

    await user.click(
      screen.getByRole("button", { name: "Unpublish Published Post" })
    );
    expect(onTogglePublish).toHaveBeenCalledWith(sampleRows[0]);

    await user.click(screen.getByRole("button", { name: "Publish Draft Post" }));
    expect(onTogglePublish).toHaveBeenCalledWith(sampleRows[1]);

    await user.click(screen.getByRole("button", { name: "Delete Draft Post" }));
    expect(onDeleteRequest).toHaveBeenCalledWith(sampleRows[1]);
  });
});
