---
title: "Power Genie Agents with SNOMED CT and other industry ontologies"
article: "power-genie-agents-with-snomed-ct-and-other-industry-ontologies-20ff3ba2.md"
source: "Databricks Engineering"
url: "https://www.databricks.com/blog/power-genie-agents-snomed-ct-and-other-industry-ontologies"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:03:11+00:00"
---

# Summary: Power Genie Agents with SNOMED CT and other industry ontologies

## Summary
Industry ontologies like SNOMED CT can significantly enhance Genie Agents by providing structured knowledge about how clinical concepts relate to each other, which is loaded directly into Unity Catalog as tables. In a test involving 100 cohort definitions across 10,000 synthetic patients, the agent's cohort accuracy rose from 63% to 86% when using SNOMED CT. This improvement stems from the agent being able to perform term expansion down the ontology hierarchy, ensuring all relevant subtypes are included in the results.

## Key points
- Genie Agents can be powered by industry ontologies like SNOMED CT directly within Unity Catalog without custom tools.
- Without SNOMED CT, a Genie Agent might miss subtypes (e.g., missing *Malignant neoplasm of colon* when asked for *abdominal cancer*).
- Across 100 OHDSI Phenotype Library cohort definitions tested, accuracy rose from 63% (without SNOMED CT) to 86% (with SNOMED CT).
- SNOMED CT defines concepts with permanent numeric IDs and uses "IS-A" relationships to establish polyhierarchies.
- The solution involves loading SNOMED CT's relationship file (RF2) into Unity Catalog tables.
- Two approaches are presented: recursive SQL or using closure tables to traverse the graph-shaped data.
- The agent's performance improved significantly, especially when definitions covered multiple codes (e.g., 82% accuracy with one code vs. 17% without SNOMED CT for six or more codes).

## Why it matters
Healthcare and life sciences organizations should care because this integration allows AI-driven cohort selection to be highly accurate, enabling better real-world evidence generation and quality reporting. Data practitioners benefit by gaining immediate, high-fidelity answers from plain-language queries against governed data.
