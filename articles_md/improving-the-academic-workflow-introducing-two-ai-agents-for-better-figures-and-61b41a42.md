---
title: "Improving the academic workflow: Introducing two AI agents for better figures and peer review"
source: "Google Research Blog"
source_id: "google-research-blog"
category: "company"
url: "https://research.google/blog/improving-the-academic-workflow-introducing-two-ai-agents-for-better-figures-and-peer-review/"
author: ""
published: "2026-04-08"
fetched_at: "2026-12-16T20:37:40+00:00"
tags: []
---

# Improving the academic workflow: Introducing two AI agents for better figures and peer review

_Original: https://research.google/blog/improving-the-academic-workflow-introducing-two-ai-agents-for-better-figures-and-peer-review/_

![Improving the academic workflow: Introducing two AI agents for better figures and peer review](https://storage.googleapis.com/gweb-research2023-media/original_images/PaperVizAgent__ScholarPeer-1.png)

April 8, 2026

Jinsung Yoon, Research Scientist, and Tomas Pfister, Director, Google Cloud

Introducing two AI agents to streamline academic research. These include: PaperVizAgent, a visualizer agent for drawing academic figures, and ScholarPeer, a reviewer agent that automatically and rigorously evaluates academic papers.

## Quick links

- PaperVizAgent paper
- PaperVizAgent code
- ScholarPeer paper

Academic research is evolving at an unprecedented pace driven by the rapid advancements in AI. The academic research workflow is notoriously rigorous, involving far more than just conceptualizing an idea and writing a paper. One hurdle many researchers face is how to effectively visualize their research. While AI can [draft text](https://arxiv.org/pdf/2504.08066), creating the complex methodology diagrams and precise statistical plots required for top-tier conferences and journals is significantly more difficult. Furthermore, the scientific community relies on the peer review process to maintain the integrity of published research. However, the exponential growth of paper submissions has [severely strained this system](https://blog.icml.cc/2026/01/14/icml-experimental-program-using-googles-paper-assistant-tool-pat/), leading to reviewer fatigue and inconsistent evaluations. As language models and multi-agent systems become more sophisticated, we see their potential not just as subjects of study, but as active participants in the [scientific process](https://arxiv.org/pdf/2502.18864) itself.

To that end, we introduce two novel agentic frameworks: (i) PaperVizAgent (formally known as [PaperBanana](https://arxiv.org/pdf/2601.23265)), a visualizer agent for drawing academic figures, and (ii) [ScholarPeer](https://www.arxiv.org/pdf/2601.22638), a reviewer agent that automatically and rigorously evaluates academic papers, including inlined diagrams). These agents are designed specifically to assist with the academic research lifecycle to empower scientists to focus on innovation rather than administrative overhead. Our evaluations show PaperVizAgent consistently generates expert quality figures that significantly outperform leading baselines ([GPT-Image-1.5](https://developers.openai.com/api/docs/models/gpt-image-1.5), [Nano-Banana-Pro](https://blog.google/innovation-and-ai/products/nano-banana-pro/), [Paper2Any](https://github.com/OpenDCAI/Paper2Any)) while ScholarPeer delivers highly critical, literature-grounded reviews that beat state-of-the-art automated reviewers.

## PaperVizAgent: Generating publication-ready figures

[PaperVizAgent](https://arxiv.org/pdf/2601.23265) is an autonomous framework designed to generate publication-ready academic illustrations from academic text. By bridging the gap between technical descriptions and visual communication, PaperVizAgent allows researchers to create professional-grade figures directly from their manuscripts. To initiate the process, a researcher provides two inputs:

1. Source context: Typically the method sections of a manuscript with technical details of the research.
2. Communicative intent: A detailed figure caption that describes what the visual should convey.

The PaperVizAgent framework orchestrates a collaborative team of five specialized AI agents including: (1) a retriever, (2) a planner, (3) a stylist, (4) a visualizer, and (5) a critic. First, the retriever and planner agents gather references (e.g., existing literature to reference relevant academic figures) and organize the content. Next, the stylist agent synthesizes aesthetic guidelines to ensure the output matches [academic standards](https://arxiv.org/pdf/2102.01330). The visualizer then renders an image or generates executable python code for statistical plots. Finally, the critic agent evaluates the output against the original text. If inconsistencies are found, the critic provides targeted feedback to the visualizer agent, triggering a loop of iterative refinement.Through iterative refinement, this multi-agent system ensures the final illustration is both visually appealing and technically accurate.

![Flowchart of an AI illustration process. It moves from inputs to a linear planning phase, then to an iterative refinement loop. The final output is a verified illustration.](https://storage.googleapis.com/gweb-research2023-media/images/PaperVizAgent__ScholarPeer-1.width-1250.png)

*Given the source context and communicative intent, PaperVizAgent retrieves relevant reference examples and synthesizes a stylistically optimized description. It then uses an iterative refinement loop to transform the description into the final illustration.*

![A methodology diagram illustrating a step-by-step AI workflow.](https://storage.googleapis.com/gweb-research2023-media/images/PaperVizAgent__ScholarPeer-2.width-1250.png)

*Examples of methodology diagrams generated by PaperVizAgent.*

### Results

In comprehensive experiments, PaperVisAgent consistently outperformed leading baselines — including direct prompting, few-shot prompting, and [Paper2Any](https://github.com/OpenDCAI/Paper2Any) (a state-of-the-art approach for visualization). The system was rigorously evaluated using a comparative scoring metric (using a 0-100 scale, where a higher score is better) across four critical dimensions: faithfulness, conciseness, readability, and aesthetics. In this evaluation, we used an LLM judge that was calibrated using human-generated figures as inputs and a set human performance baseline of 50.0.

PaperVizAgent achieved an impressive overall score of 60.2, significantly surpassing all evaluated baselines such as [GPT-Image-1.5](https://developers.openai.com/api/docs/models/gpt-image-1.5), [Nano-Banana-Pro](https://blog.google/innovation-and-ai/products/nano-banana-pro/), and [Paper2Any](https://github.com/OpenDCAI/Paper2Any). Notably, it stands as the only framework to exceed the established human baseline of 50.0 in its overall rating. When breaking down the specific dimensions, the system particularly excels in Conciseness and Aesthetics, scoring well above the human threshold in both categories. It also achieved human-competitive results in generating statistical plots, proving its versatility. These results represent a significant leap forward in automated illustration.

![Bar chart showing PaperVizAgent outperforming four other AI models across five evaluation metrics against a human baseline.](https://storage.googleapis.com/gweb-research2023-media/images/PaperVizAgent__ScholarPeer-3.width-1250.png)

*PaperVizAgent outperforms all baseline models across five key metrics, achieving results competitive with the human baseline.*

## Emulating senior reviewers with ScholarPeer

[ScholarPeer](https://www.arxiv.org/pdf/2601.22638) is a context-aware, search-enabled multi-agent framework designed to automate and elevate the peer review process by following the workflow of a senior researcher.

Unlike standard language models that treat reviewing as a simple text-generation task, ScholarPeer relies on a dual-stream process of context acquisition and active verification. It dynamically constructs a domain narrative using a sub-domain historian agent which grounds the review in live, web-scale literature. A baseline scout acts as an adversarial auditor, specifically hunting for datasets or comparative baselines the authors may have missed. Finally, a multi-aspect Q&A engine rigorously verifies the paper's technical claims, ensuring a deep and fact-based critique. The final review report includes a detailed summary, strengths, weaknesses, and questions for the authors, much like a standard expert peer review.

![A technical workflow diagram moving from left to right. It illustrates paper analysis using a Unified Contextualization Agent, a Multi-Aspect Q&A Engine, and a Reviewer Agent governed by specific guidelines. The process concludes with a Final Paper Review.](https://storage.googleapis.com/gweb-research2023-media/images/PaperVizAgent__ScholarPeer-4.width-1250.png)

*Given an input paper, ScholarPeer employs a dual-stream information retrieval process. The context and knowledge module uses summarizer and search-enabled literature review to compress internal and external information. These inputs feed into the multi-aspect Q&A engine, which generates and answers probing questions regarding the novelty and technical soundness. Finally, the review generator utilizes these inputs and conference-specific review guidelines to generate the final review.*

ScholarPeer's performance demonstrates the immense potential of integrating active web search with multi-agent orchestration for academic evaluation. When tested on the extensive [public datasets](https://arxiv.org/pdf/2503.08569), ScholarPeer achieved significant win-rates against state-of-the-art automated reviewing [approaches](https://arxiv.org/pdf/2406.12708) in side-by-side evaluations. More importantly, the system's active verification workflow drastically reduced the gap between AI-generated feedback and human-level diversity, producing reviews that are highly critical, realistic, and deeply grounded in existing literature.

![Three bar charts show ScholarPeer (Ours) outperforming other AI models in Spearman Correlation and H-Max Score against a human expert.](https://storage.googleapis.com/gweb-research2023-media/images/PaperVizAgent__ScholarPeer-5.width-1250.png)

*Comparative evaluation of ScholarPeer against existing frameworks on* [*public datasets*](https://arxiv.org/pdf/2503.08569)*.* ***Left:*** [*Win rate*](https://proceedings.neurips.cc/paper_files/paper/2023/file/91f18a1287b398d378ef22505bf41832-Paper-Datasets_and_Benchmarks.pdf)*of ScholarPeer against review of fine-tuned models and agentic* [*baselines*](https://arxiv.org/pdf/2406.12708)*.* ***Middle:****Average single-side score of reviews generated by various frameworks (best human review is considered as 5).* ***Right:****Correlation between human-expert evaluations and automated review framework rankings.*

## What’s next for the scientific community

PaperVizAgent and ScholarPeer are part of our broader efforts exploring AI-assisted research more generally. By tackling two distinct but equally demanding phases of the publication lifecycle, these tools serve as collaborators that elevate the quality of scientific discourse and can, alongside other tools, accelerate the dissemination of knowledge.

While these two frameworks offer immediate and tangible benefits to the academic community, they are just the beginning of our journey. We envision a future where researchers have access to a rich, interconnected ecosystem of AI assistants seamlessly integrated into every facet of the scientific workflow, and we are actively continuing our work in this space.

## Acknowledgements

*We would like to thank Palash Goyal, Dawei Zhu, Mihir Parmar, Rui Meng Yiwen Song, Yale Song, Hamid Palangi, Xiyu Wei, Sujian Li and Burak Gokturk for their valuable contributions to this work.*

## Disclaimer

*PaperVizAgent and ScholarPeer are experimental research prototypes, not production-ready tools. Their automated feedback, figures, and reviews are intended only for research exploration and should not be relied upon as the definitive basis for editorial or publication decisions.*

- Labels:
- Generative AI
- Natural Language Processing

## Quick links

- PaperVizAgent paper
- PaperVizAgent code
- ScholarPeer paper

×

❮

❯

![PaperVizAgent & ScholarPeer-1](https://storage.googleapis.com/gweb-research2023-media/original_images/PaperVizAgent__ScholarPeer-1.png)

![PaperVizAgent & ScholarPeer-2](https://storage.googleapis.com/gweb-research2023-media/original_images/PaperVizAgent__ScholarPeer-2.png)

![PaperVizAgent & ScholarPeer-3](https://storage.googleapis.com/gweb-research2023-media/original_images/PaperVizAgent__ScholarPeer-3.png)

![PaperVizAgent & ScholarPeer-4](https://storage.googleapis.com/gweb-research2023-media/original_images/PaperVizAgent__ScholarPeer-4.png)

![PaperVizAgent & ScholarPeer-5](https://storage.googleapis.com/gweb-research2023-media/original_images/PaperVizAgent__ScholarPeer-5.png)
