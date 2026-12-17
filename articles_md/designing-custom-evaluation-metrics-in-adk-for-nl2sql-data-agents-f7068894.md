---
title: "Designing Custom Evaluation Metrics in ADK for NL2SQL Data Agents"
source: "Google Cloud Developers & Practitioners Blog"
source_id: "google-cloud-architecture"
category: "company"
url: "https://cloud.google.com/blog/topics/developers-practitioners/designing-custom-evaluation-metrics-in-adk-for-nl2sql-data-agents"
author: "Rupjit Chakraborty"
published: "2026-12-01"
fetched_at: "2026-12-14T14:30:26+00:00"
tags: []
---

# Designing Custom Evaluation Metrics in ADK for NL2SQL Data Agents

_Original: https://cloud.google.com/blog/topics/developers-practitioners/designing-custom-evaluation-metrics-in-adk-for-nl2sql-data-agents_

![](https://storage.googleapis.com/gweb-cloudblog-publish/images/designing-custom-evaluation-metrics-in-adk.max-2500x2500.jpg)

Enterprise Natural Language to SQL (NL2SQL) systems have evolved from single-shot query translators into autonomous data agents. Built with frameworks like Google's [Agent Development Kit (ADK)](https://adk.dev/) and connected to cloud data warehouses like BigQuery, these agents inspect schemas, validate queries, and synthesize answers from live data.

While ADK makes it straightforward to build an NL2SQL data agent, you need metrics that are tailored to SQL semantics to prove that the agent is accurate, reliable, and ready for production. Built-in ADK criteria, such as the `tool_trajectory_avg_score` (which checks for an exact match on tool arguments, including the raw SQL string) and the `response_match_score` (which measures word overlap by using ROUGE-1) often fall short because they penalize valid, helpful variations in LLM-generated SQL queries. When you design a [**custom evaluation metric in ADK**](https://adk.dev/evaluate/custom_metrics/), you can replace brittle string or table checks with deterministic, domain-aware evaluation. In this post, we'll walk through the five SQL evaluation traps that break standard benchmarks and show you how to build and run a custom semantic SQL evaluator in ADK.

## **The evaluator's dilemma**

The evaluator's dilemma stems from a fundamental mismatch between rigid test assertions and flexible SQL semantics. A generated query can return the exact business answer that a user needs while still failing **Exact String Match**, comparing raw SQL text, or **Naive Table Diff**,comparing result tables cell-by-cell by column header and row position.

Standard evaluation tools assume that there's only one valid way to write a SQL query or structure a result set. This rigidity penalizes capable agents for cosmetic or user-friendly improvements, such as aliasing cryptic column headers or returning helpful context columns.

To accurately evaluate modern data agents, you can combine built-in and custom metrics in ADK across three layers:

1. **Trajectory evaluation (built-in ADK metric):** Verify that the agent calls the right database tools in sequence by using the `tool_trajectory_avg_score` criterion that's configured with the `match_type` field set to `IN_ORDER` and the `ignore_args` field set to `true`, so the criterion doesn't flag valid SQL syntax variations as tool-argument failures.
2. **Deterministic semantic equivalence (custom ADK metric):** Normalize both the gold-standard result set and the agent's predicted result set into a standard form to verify data equivalence at zero LLM token cost.
3. **Rubric-Based evaluation (LLM-as-a-Judge metric):** Use the `rubric_based_final_response_quality_v1` criterion to confirm that any extra context columns are genuinely helpful and that the agent's natural-language summary matches the returned data.

![](https://storage.googleapis.com/gweb-cloudblog-publish/images/designing-custom-evaluation-metrics-in-adk-f.max-800x800.png)

Before you design your custom deterministic metric in ADK, examine the five SQL scenarios where standard metrics fail.

## **The five hidden complexities of SQL evaluation**

When you rely solely on Exact String Match or Naive Table Diff, your evaluation pipeline will flag false negatives across five common scenarios.

### **1. The alias problem: different column names**

An LLM-powered agent often improves output readability by aliasing column names with the `AS` keyword. Your database schema might store a cryptic identifier like the `prod_sale_rev_fy25` column, whereas the agent presents it as "Revenue FY2025".

Gold Standard Query:

```
SELECT prod_name, prod_sale_rev_fy25 FROM sales WHERE region = 'NA';
```

Gold Result Set:

| **prod_name** | **prod_sale_rev_fy25** |
|---|---|
| Photon Blaster | 150000 |
| Gravity Boots | 220000 |

LLM Predicted Query:

```
SELECT prod_name AS "Product Name", prod_sale_rev_fy25 AS "Revenue FY2025" FROM sales WHERE region = 'NA';
```

LLM Result Set:

| **Product Name** | **Revenue FY2025** |
|---|---|
| Photon Blaster | 150000 |
| Gravity Boots | 220000 |

Although the agent's query is more readable for a business user, both Exact String Match and Naive Table Diff fail because the output column headers differ.

### **2. The permutation problem: different column order**

The sequence of columns in a `SELECT` clause doesn't change the semantic meaning of the returned data. An agent might select the required columns in a different order than the gold-standard query.

Gold Standard Query:

```
SELECT user_id, email, last_login FROM users WHERE status = 'active';
```

Gold Result Set:

| **user_id** | **email** | **last_login** |
|---|---|---|
| 101 | [abc@example.com](mailto:abc@example.com) | 2026-08-17 |
| 102 | [xyz@example.com](mailto:xyz@example.com) | 2026-08-18 |

LLM Predicted Query:

```
SELECT email, last_login, user_id FROM users WHERE status = 'active';
```

LLM Result Set:

| **email** | **last_login** | **user_id** |
|---|---|---|
| [abc@example.com](mailto:abc@example.com) | 2026-08-17 | 101 |
| [xyz@example.com](mailto:xyz@example.com) | 2026-08-18 | 102 |

Naive Table Diff marks this query as a failure even though every record contains the exact requested attributes.

### **3. The sorting problem: different row order**

Unless a prompt explicitly requires a sorted ranking with an `ORDER BY` clause, the SQL standard doesn't guarantee row order. Two identical queries can return rows in different sequences depending on parallel execution plans in distributed warehouses like BigQuery.

Gold Standard Query:

```
SELECT ticket_id, priority FROM support_tickets WHERE assignee = 'abc';
```

Gold Result Set:

| **ticket_id** | **priority** |
|---|---|
| A-101 | P1 |
| A-103 | P2 |
| A-102 | P1 |

LLM Predicted Query:

```
SELECT ticket_id, priority FROM support_tickets WHERE assignee = 'abc';
```

LLM Result Set:

| **ticket_id** | **priority** |
|---|---|
| A-103 | P2 |
| A-101 | P1 |
| A-102 | P1 |

Naive Table Diff fails when it enforces an arbitrary row order on unordered queries. Conversely, if a prompt explicitly asks for a ranked or sorted list, such as "top 5 customers", then your evaluator should enforce row order for that test case.

### **4. The data type and precision problem**

An agent's query might return values in a different but mathematically equivalent data type or numeric precision. For example, a gold-standard query might explicitly cast a column to the `DECIMAL(10, 2)` data type, while the agent selects the raw numeric column.

Gold Standard Query:

```
SELECT item, CAST(price AS DECIMAL(10, 2)) as price FROM products;
```

Gold Result Set:

| **item** | **price** |
|---|---|
| Quantum Widget | 99.50 |
| Flux Capacitor | 1200.00 |

LLM Predicted Query:

```
SELECT item, price FROM products;
```

LLM Result Set:

| **item** | **price** |
|---|---|
| Quantum Widget | 99.5 |
| Flux Capacitor | 1200 |

Mathematically, `99.50` and `99.5` are equal, but unnormalized string or type comparisons in a Naive Table Diff flag this result as an error.

### **5. The superset problem: extra, helpful columns**

Capable data agents often anticipate follow-up questions by including relevant context columns. When a user asks, "Show me the names of our active projects," a minimal query returns only the `project_name` column, whereas a helpful agent also includes the `project_lead` and `due_date` columns.

Gold Standard Query:

```
SELECT project_name FROM projects WHERE status = 'active';
```

Gold Result Set:

| **project_name** |
|---|
| Project Phoenix |
| Project Chimera |

LLM Predicted Query:

```
SELECT project_name, project_lead, due_date FROM projects WHERE status = 'active';
```

LLM Result Set:

| **project_name** | **project_lead** | **due_date** |
|---|---|---|
| Project Phoenix | abc | 2027-01-31 |
| Project Chimera | xyz | 2027-03-15 |

Naive Table Diff rejects the predicted table because it contains three columns instead of one, penalizing the agent for providing useful context.

## **Blueprint for a custom semantic metric in ADK**

When built-in ADK criteria can't express a domain-specific rule like SQL result-set equivalence, ADK lets you author a custom Python metric and register it through the `custom_metrics` field in your evaluation config. To prevent a flawed query from passing by coincidence, pair this evaluator with realistic, multi-row test fixtures.

Our custom metric normalizes gold-standard and predicted result sets through a methodical six-step pipeline:

1. **Standard value normalization:** Cast numbers (int, float, Decimal, and numeric strings) to floats that are rounded to a fixed precision, convert dates and timestamps to ISO-8601 strings, and strip whitespace from text.
2. **Column alignment by value counts:** Represent each column as an unordered frequency counter (`collections.Counter`) of its normalized values. Match each gold column only against predicted columns that share identical value counts, neutralizing column aliases (AS).
3. **Superset column filtering:** When the `allow_superset` parameter is `True`, require at least as many predicted columns as gold columns (m >= k), match only the required gold columns, and ignore extra context columns.
4. **One-to-One column mapping:** Identify a valid one-to-one mapping between every gold column and a distinct candidate predicted column.
5. **Order-invariant row hashing:** Project the predicted rows through the candidate column mapping and count the row tuples with the `collections.Counter `class so the comparison is invariant to row order.
6. **Equality verdict:** Return a boolean match verdict with the matched column mapping for debugging. The ADK metric wrapper converts the verdict into a pass/fail `EvaluationResult` object.

![](https://storage.googleapis.com/gweb-cloudblog-publish/images/designing-custom-evaluation-metrics-in-adk-f.max-800x800_IpWDnpX.png)

## **Step-by-step implementation**

The following sections provide a step by step implementation to build the evaluator in a single Python module (`nl2sql_custom_metric.py`) and how to wire the evaluator into ADK.

### **1. Imports and standard value normalization**

Import the required Python standard library modules alongside ADK's evaluation types. The `SemanticSQLEvaluator` evaluates the semantic values between the gold result set and the predicted LLM result set. The evaluator uses the `_norm` helper to resolve **complexity 4, the data types and precision problem,** by converting integers, floats, `Decimal` objects, and numeric strings (such as `"99.50"` returned by database drivers) into rounded floats, formatting dates as ISO strings, and trimming text whitespace. If your schema stores leading-zero codes (like `"02134"` zip codes) or 64-bit integer IDs as strings, you should keep those columns as strings so they are not converted to floats.

The following code shows a sample implementation to configure imports and a class to normalize standard value in `nl2sql_custom_metric.py`:

```python
import collections
from datetime import date, datetime
from decimal import Decimal
import itertools
from typing import Any

from google.adk.evaluation.eval_case import ConversationScenario, Invocation, get_all_tool_responses
from google.adk.evaluation.eval_metrics import EvalMetric
from google.adk.evaluation.evaluator import EvalStatus, EvaluationResult, PerInvocationResult

class SemanticSQLEvaluator:
  """Evaluates semantic equivalence between gold and predicted SQL result sets."""

  def __init__(self, precision: int = 4):
    self.precision = precision

  def _norm(self, val: Any) -> Any:
    if val is None or isinstance(val, bool):
      return val
    if isinstance(val, (float, Decimal, int)):
      return round(float(val), self.precision)
    if isinstance(val, (datetime, date)):
      return val.isoformat()
    if isinstance(val, str):
      try:
        return round(float(val.strip()), self.precision)
      except ValueError:
        return val.strip()
    return str(val).strip()
```

### **2. Shape validation and column alignment by value counts**

To implement the evaluate method, perform the following actions:

1. Verify that the row counts and column counts are compatible.
2. Normalize both tables (`g_mat`` `and `p_mat``)` into 2D matrices.
3. Compute a `collections.Counter` object of value counts(`g_cnts` and `p_cnts`) for every column.
4. Compare each predicted column to a gold column. If both columns contain the exact same value, it is considered a match.

When you compute a `collections.Counter`` `object, this action helps you solve **complexity 1, the column aliases problem,** and **complexity 5, the superset columns problem**. This action also reduces combinatorial explosion on wide tables.,

The following code shows a sample implementation to shape validation and column alignment in `nl2sql_custom_metric.py`:

```python
def evaluate(
      self, gold: list[dict[str, Any]], pred: list[dict[str, Any]], allow_superset: bool = True
  ) -> tuple[bool, str]:
    if not gold and not pred:
      return True, "Both result sets are empty."
    if not gold or not pred or len(gold) != len(pred):
      return False, f"Row count mismatch: expected {len(gold)}, got {len(pred)}."

    gold_cols, pred_cols = list(gold[0].keys()), list(pred[0].keys())
    k, m = len(gold_cols), len(pred_cols)
    if (not allow_superset and m != k) or (allow_superset and m < k):
      return False, f"Column count mismatch: required {k}, got {m}."

    g_mat = [[self._norm(row.get(c)) for c in gold_cols] for row in gold]
    p_mat = [[self._norm(row.get(c)) for c in pred_cols] for row in pred]
    g_cnts = [collections.Counter(r[c] for r in g_mat) for c in range(k)]
    p_cnts = [collections.Counter(r[c] for r in p_mat) for c in range(m)]

    candidates = [[p for p, pc in enumerate(p_cnts) if pc == gc] for gc in g_cnts]
    if not all(candidates):
      return False, "Column value distributions do not match."
```

### **3. One-to-one column mapping and row hashing**

Matching individual column value counts is necessary but not sufficient, because values across columns must also stay aligned in each row. To resolve **complexity 2, the column permutations problem,** and **complexity 3, arbitrary row sorting**, iterate over valid one-to-one column mappings (`len(set(mapping)) == k`) from your pre-filtered candidates and compare the projected rows as unordered tuple counters (`collections.Counter`):

The following code shows a sample implementation to configure one-to-one column mapping and row hashing in `nl2sql_custom_metric.py`:

```
gold_counter = collections.Counter(tuple(r) for r in g_mat)
    for mapping in itertools.product(*candidates):
      if len(set(mapping)) == k:
        if collections.Counter(tuple(r[i] for i in mapping) for r in p_mat) == gold_counter:
          return True, f"Matches via {[pred_cols[i] for i in mapping]}"
    return False, "Row tuples do not align across any column mapping."
```

### **4. Wrap the evaluator as an ADK custom metric**

To prepare the `SemanticSQLEvaluator` class into ADK, use the `_extract_rows` function and the `semantic_sql_result_match` function.

The `_extract_rows` function helps to ensure the `final_response` field is free of natural-language prose by performing the following actions:

1. Use ADK's `get_all_tool_responses(inv.intermediate_data)` helper function to retrieve tool responses from intermediate data.
2. To grade the final SQL execute, iterate across the tool responses in reverse.
3. Return each "rows" list that is returned by the agent's `execute_sql_query` tool. This result helps to ensure the `final_response` field is free of natural-language prose.

The `semantic_sql_result_match` function checks the score and sets `EvalStatus`. If `score == 1.0`, then `EvalStatus` is set to PASSED. ADK sets the `eval_metric.threshold = None` before it invokes a custom metric and uses the returned `EvalStatus`.

The following code shows a sample implementation to wrap the evaluator as an ADK custom metric in `nl2sql_custom_metric.py`:

```python
def _extract_rows(inv: Invocation) -> list[dict[str, Any]]:
  for resp in reversed(get_all_tool_responses(inv.intermediate_data)):
    if resp.name == "execute_sql_query" and resp.response:
      return resp.response.get("rows", [])
  return []

def semantic_sql_result_match(
    eval_metric: EvalMetric,
    actual_invocations: list[Invocation],
    expected_invocations: list[Invocation] | None = None,
    conversation_scenario: ConversationScenario | None = None,
) -> EvaluationResult:
  """ADK custom metric entry point registered via custom_metrics in eval_config.json."""
  del eval_metric, conversation_scenario
  evaluator = SemanticSQLEvaluator(precision=4)
  results = []
  for actual, expected in zip(actual_invocations, expected_invocations or []):
    matched, _ = evaluator.evaluate(_extract_rows(expected), _extract_rows(actual))
    score = 1.0 if matched else 0.0
    status = EvalStatus.PASSED if score == 1.0 else EvalStatus.FAILED
    results.append(PerInvocationResult(actual_invocation=actual, expected_invocation=expected, score=score, eval_status=status))
  if not results:
    return EvaluationResult()
  overall = sum(r.score for r in results) / len(results)
  return EvaluationResult(overall_score=overall, overall_eval_status=EvalStatus.PASSED if overall == 1.0 else EvalStatus.FAILED, per_invocation_results=results)
```

### **5. Register the custom metric**

To register the `semantic_sql_result_match` metric inside your `eval_config.json` file, include the `tool_trajectory_avg_score` criteria and `rubric_based_final_response_quality_v1` rubric. The `tool_trajectory_avg_score` criteria includes the `"ignore_args": true` to help ensure ADK verifies that `execute_sql_query` is called without requiring identical SQL text. The `rubric_based_final_response_quality_v1` includes the judge AI model and rubric id and content:

The following code shows a sample implementation to register the custom metric in `eval_config.json`:

```
{
  "criteria": {
    "tool_trajectory_avg_score": {
      "threshold": 1.0,
      "match_type": "IN_ORDER",
      "ignore_args": true
    },
    "semantic_sql_result_match": 1.0,
    "rubric_based_final_response_quality_v1": {
      "threshold": 0.8,
      "judge_model_options": {
        "judge_model": "gemini-2.5-flash"
      },
      "rubrics": [
        {
          "rubric_id": "accurate_and_helpful_summary",
          "rubric_content": {
            "text_property": "The response accurately summarizes the returned SQL rows, and any extra columns provide relevant user context."
          }
        }
      ]
    }
  },
  "custom_metrics": {
    "semantic_sql_result_match": {
      "code_config": {
        "name": "nl2sql_custom_metric.semantic_sql_result_match"
      },
      "description": "Evaluates semantic equivalence between gold and predicted SQL result sets."
    }
  }
}
```

In your evaluation set file (`nl2sql.evalset.json`), each test case records the user prompt, the expected `execute_sql_query` tool call and its gold-standard `tool_responses` rows, and the reference natural-language answer.

The following code shows a sample implementation to define your evaluation set in `nl2sql.evalset.json`:

```
{
  "eval_set_id": "nl2sql_eval_suite",
  "eval_cases": [
    {
      "eval_id": "sales_revenue_na_alias_case",
      "conversation": [
        {
          "invocation_id": "turn-1",
          "user_content": {
            "parts": [{"text": "Show product sales revenue for FY25 in the NA region."}],
            "role": "user"
          },
          "final_response": {
            "parts": [{"text": "In NA for FY25, Photon Blaster generated $150,000 and Gravity Boots generated $220,000."}],
            "role": "model"
          },
          "intermediate_data": {
            "tool_uses": [
              {
                "id": "call-1",
                "name": "execute_sql_query",
                "args": {"sql": "SELECT prod_name, prod_sale_rev_fy25 FROM sales WHERE region = 'NA';"}
              }
            ],
            "tool_responses": [
              {
                "id": "call-1",
                "name": "execute_sql_query",
                "response": {
                  "rows": [
                    {"prod_name": "Photon Blaster", "prod_sale_rev_fy25": 150000},
                    {"prod_name": "Gravity Boots", "prod_sale_rev_fy25": 220000}
                  ]
                }
              }
            ]
          }
        }
      ]
    }
  ]
}
```

### **6. Run the custom metric in ADK**

Assuming that your ADK agent module (my_nl2sql_agent) exposes an `execute_sql_query(sql: str) -> dict` tool that returns a` ``{"rows": [...]}`, you can run the complete three-layer evaluation suite from your terminal by using the `adk eval` CLI command.

```
PYTHONPATH=. adk eval my_nl2sql_agent nl2sql.evalset.json \
  --config_file_path eval_config.json \
  --print_detailed_results
```

## **Next steps**

Ready to test your own data agent? Install [Agent Development Kit (ADK)](https://adk.dev/), register the `semantic_sql_result_match` custom metric in your `eval_config.json` file. Explore the [ADK Custom Metrics documentation](https://adk.dev/evaluate/custom_metrics/) and [evaluation samples on GitHub](https://github.com/google/adk-python/tree/main/contributing/samples/evaluation) to start running evaluations today.

Posted in
