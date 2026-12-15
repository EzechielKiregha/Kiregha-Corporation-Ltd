import { describe, expect, it } from "vitest";
import { contactSchema } from "./contact";

describe("contactSchema", () => {
  it("accepts a complete valid enquiry", () => {
    const result = contactSchema.safeParse({
      fullName: "Aline Kiregha",
      email: "aline@example.com",
      companyName: "Example",
      phone: "",
      projectType: "SaaS Development",
      interestedElement: "Silicon",
      budget: "To be discussed",
      description: "We need a secure multi-tenant operations platform.",
      preferredMethod: "Email",
    });
    expect(result.success).toBe(true);
  });

  it("rejects incomplete enquiries", () => {
    const result = contactSchema.safeParse({
      fullName: "A",
      email: "not-an-email",
      projectType: "Other",
      description: "Short",
      preferredMethod: "Email",
    });
    expect(result.success).toBe(false);
  });
});
