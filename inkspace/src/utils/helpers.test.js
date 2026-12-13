import {
  calcReadingTime,
  countWords,
  isValidUrl,
  parseTags,
  slugify,
  validateDraft,
  validatePublish,
} from "./helpers";
import { ENV, buildApiUrl } from "../config/env";

describe("helpers utilities", () => {
  test("countWords handles empty, whitespace, and multi-word strings", () => {
    expect(countWords("")).toBe(0);
    expect(countWords("   \n\t  ")).toBe(0);
    expect(countWords("React testing with Jest")).toBe(4);
  });

  test("calcReadingTime returns at least 1 minute and scales by 200 wpm", () => {
    expect(calcReadingTime("")).toBe(1);
    expect(calcReadingTime("word ".repeat(201))).toBe(2);
  });

  test("slugify normalizes text and trims edge hyphens", () => {
    expect(slugify("  Hello, React 19!  ")).toBe("hello-react-19");
    expect(slugify("---")).toBe("");
  });

  test("parseTags deduplicates, lowercases, strips #, and caps at 6 tags", () => {
    expect(
      parseTags(" #React , JS , react, Web Dev, a, b, c, d ")
    ).toEqual(["react", "js", "web-dev", "a", "b", "c"]);
  });

  test("isValidUrl accepts only http and https URLs", () => {
    expect(isValidUrl("https://inkspace.dev/cover.png")).toBe(true);
    expect(isValidUrl("http://localhost:5173")).toBe(true);
    expect(isValidUrl("javascript:alert(1)")).toBe(false);
    expect(isValidUrl("not-a-url")).toBe(false);
  });

  test("validateDraft checks title and optional coverImage URL", () => {
    expect(validateDraft({ title: "", coverImage: "" })).toEqual({
      title: "Add a title before saving.",
    });
    expect(validateDraft({ title: "My Draft", coverImage: "bad" })).toEqual({
      coverImage: "Enter a valid URL starting with http:// or https://",
    });
    expect(
      validateDraft({ title: "My Draft", coverImage: "https://example.com/a.jpg" })
    ).toEqual({});
  });

  test("validatePublish enforces all required publishing rules", () => {
    const errors = validatePublish({
      title: "Hi",
      description: "Too short",
      category: "",
      tags: [],
      content: "Only a few words",
      coverImage: "ftp://invalid",
    });

    expect(errors.title).toBeDefined();
    expect(errors.description).toBeDefined();
    expect(errors.category).toBeDefined();
    expect(errors.tags).toBeDefined();
    expect(errors.content).toBeDefined();
    expect(errors.coverImage).toBeDefined();

    const validErrors = validatePublish({
      title: "Testing React Apps Properly",
      description: "A complete practical guide to React Testing Library.",
      category: "React.js",
      tags: ["react", "testing"],
      content: "word ".repeat(35),
      coverImage: "",
    });
    expect(validErrors).toEqual({});
  });
});

describe("env configuration", () => {
  test("provides safe default app metadata and builds API URLs cleanly", () => {
    expect(ENV.appName).toBeTruthy();
    expect(buildApiUrl("/articles")).toMatch(/\/articles$/);
    expect(buildApiUrl("health")).toMatch(/\/health$/);
  });
});
