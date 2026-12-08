import { describe, expect, it } from "vitest";
import { semesterGuide, notes } from "@/data/portfolio";

describe("Guide source and coverage", () => {
  it("links to the supplied public Notion guide", () => {
    expect(semesterGuide.notionURL).toBe("https://giant-salto-8d5.notion.site/IOE-1st-semester-guide-1-42e50b837419802aad86f6cb09110081");
  });
  it("includes precisely the seven supplied subjects", () => {
    expect(semesterGuide.subjects).toEqual(["Mechanics", "C Programming", "Mathematics", "Civil Engineering Materials", "Chemistry", "Geology", "Basic Electrical"]);
  });
  it("labels both guide calls to action with the supplied browse wording", () => {
    expect(semesterGuide.ctaLabel).toBe("Browse Subjects & Materials");
  });
  it("directs the homepage highlight to the dedicated guide page", () => {
    expect(notes.find((note) => note.title === semesterGuide.title)?.internalPath).toBe("/ioe-1st-semester-guide");
  });
});