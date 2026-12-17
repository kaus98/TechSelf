---
title: "Tests as data"
article: "tests-as-data-18d4d40c.md"
source: "Martin Fowler"
url: "https://martinfowler.com/articles/tests-as-data.html"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:21:27+00:00"
---

# Summary: Tests as data

## Summary
The rise of AI coding assistants necessitates a shift in testing philosophy, moving the primary contract from developer-written tests to customer-focused tests embedded in test data. This approach addresses issues where AI-generated tests are hard to read, tightly coupled to implementation, and prone to false positives during refactoring. By focusing on input, expected output, and side effects in a data-driven manner, this method creates human-readable, refactoring-resistant tests that serve as a clear contract between humans and the AI.

## Key points
- Developers become the "customers" when AI writes the code, making customer tests the primary contract.
- Tests should be written in the language of the customer, describing what the software should do from a user's perspective.
- The focus should be on "Tests-as-data," capturing facts (input, expected output, side effects) rather than implementation details.
- This method is beneficial because it protects the contract from unexpected modifications by coding agents.
- AI makes creating custom Test DSLs and test runners cheap, enabling this paradigm shift.
- Customer tests are prioritized over unit tests when production code is AI-generated.
- Techniques like Fit and Specification by Example and Approval testing build upon this concept.

## Why it matters
Software engineers and data practitioners should care because this paradigm shift provides a robust, human-readable, and resilient way to ensure AI-generated code behaves correctly, mitigating risks associated with AI-driven development.
