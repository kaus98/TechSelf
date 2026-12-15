---
title: "Why I Believe Fenzo Is the Future of Learning"
source: "Educative Blog"
source_id: "educative-blog"
category: "system-design"
url: "https://www.educative.io/blog/why-fenzo-is-the-future-of-learning"
author: ""
published: ""
fetched_at: "2026-12-14T11:30:24+00:00"
tags: ["Fenzo", "Learning Agent"]
---

# Why I Believe Fenzo Is the Future of Learning

_Original: https://www.educative.io/blog/why-fenzo-is-the-future-of-learning_

Table of Contents

What 10 years of teaching developers taught usWhy online courses and chatbots both fall shortWhat research tells us about effective learning1. Active learning beats passive learning2. Letting AI do the thinking weakens your skills3. Recalling beats re-readingUnder the hood of one-on-one learning at scaleWhat learning with Fenzo looks likeThe future is already here

Related Blogs

[Where can you find the Grokking System Design course?](https://www.educative.io/blog/where-can-you-find-the-grokking-system-design-course)[Debugging Interview: How to Prepare for the Bug Bash Round](https://www.educative.io/blog/preparing-for-the-bug-bash-round)[Why the Team Behind Educative Built Fenzo](https://www.educative.io/blog/why-educative-built-fenzo)

[Home](https://www.educative.io/)/

[Blog](https://www.educative.io/blog)/

Why I Believe Fenzo Is the Future of Learning

9 mins read

Dec 11, 2026

Share

![editor-page-cover](https://www.educative.io/cdn-cgi/image/format=auto,width=3000,quality=85/api/page/5408385907359744/image/download/6212931705438208)

In 1984, educational psychologist Benjamin Bloom published findings that continue to influence research in education and personalized learning. Students who received individualized tutoring combined with mastery learning performed, on average, two standard deviations above students receiving conventional classroom instruction. Put simply, the average tutored student performed better than approximately 98% of students in the conventional classroom group.

Bloom also identified a practical limitation. If tutoring is this effective, why doesn’t every student have a tutor? A major barrier is cost: providing individual tutors to every learner is difficult to sustain at scale. Bloom called this [the 2 sigma problem](https://journals.sagepub.com/doi/10.3102/0013189X013006004), and for more than four decades, researchers have explored ways to achieve comparable learning outcomes without providing every student with an individual tutor. Subsequent research has generally reported smaller gains, but evidence continues to support the effectiveness of individualized tutoring. Instruction that adapts to individual learning needs can improve outcomes compared with conventional classroom instruction.

![In Bloom’s 1984 study, the average tutored student outperformed 98% of students taught in a regular classroom](https://www.educative.io/api/page/5408385907359744/image/download/6108817805869056?get_optimised=true)

In Bloom’s 1984 study, the average tutored student outperformed 98% of students taught in a regular classroom

Much of my career has focused on one potential solution to Bloom’s problem: intelligent tutoring systems. These are programs that try to teach the way a great personal tutor does. The research was always encouraging. What held them back was the technology, which could never match a good tutor’s patience, flexibility, and sense of what a student needs next.

That technology has finally caught up, and our team at Educative has used it to build [Fenzo](https://fenzo.ai), an AI learning agent that gives every learner something close to a personal tutor. I believe it is the future of learning. To understand why, let’s look at what we’ve learned from a decade of building courses.

## What 10 years of teaching developers taught us#

Over the past decade, Educative has helped 3.1 million developers learn new skills. From the start, we built the platform around a simple belief: people learn more effectively when they actively practice what they’re studying. That’s why we focused on interactive, text-based lessons rather than video lectures, with browser-based coding environments, quizzes, and hands-on exercises integrated into the learning experience.

Watching millions of learners use those courses taught us three lessons:

- **Active beats passive:** Learners who write code, answer questions, and make mistakes inside a lesson remember far more than learners who only read or watch.
- **Structure matters:** Learners need a clear path that shows what to learn first, what comes next, and when they are ready to move on. Without one, most people stall.
- **Every learner is different:** Two people can open the same course with different backgrounds, goals, and gaps. One finds chapter two too easy, while the other is lost by page three.

We could design for the first two lessons. The third was harder to accept, because it showed a limit of the course format itself. We had to write every course in advance, without knowing who would take it. So each course was built for an imagined average learner, and the same course ends up too difficult for some people and too easy for others.

Once we saw that limit in our own work, we saw it across online learning, including in the AI assistants many developers now reach for first.

## Why online courses and chatbots both fall short#

Think about the last time you asked an AI chatbot for help with your code. You copied the answer, the code ran, and you moved on. A week later, could you have written it again yourself? If you hesitated, you have already felt the gap between getting an answer and actually learning something.

For much of the past fifteen years, **massive open online courses (MOOCs)** have been a prominent model for online learning. More recently, AI chatbots have emerged as another approach. Both offer distinct advantages, but each has its limitations.

MOOCs put great lectures online for anyone to watch. That opened access to millions, but it made the classroom bigger rather than more personal. Everyone gets the same videos at the same pace, and the course cannot notice if you fall behind. A [2019 analysis of Harvard and MIT courses in Science](https://www.science.org/doi/10.1126/science.aav7958) found that low completion rates, the biggest weakness of MOOCs for a long time, had not improved in six years.

Chatbots went the opposite way. They give instant, personal answers and are excellent for getting unstuck. But an answer is not a lesson. A chatbot does not plan what you learn next, rarely checks whether you understood, and almost never asks you to practice. It does the thinking for you, and the thinking is the part that makes learning last.

The two learning models have complementary strengths and limitations. MOOCs typically offer structured learning paths with limited personalization, while AI chatbots offer personalized interactions but often lack a structured learning path. A good tutor combines both, and that’s what we set out to build.

![MOOCs offer structure without personalization, and chatbots offer personalization without structure. Fenzo combines both](data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7)

MOOCs offer structure without personalization, and chatbots offer personalization without structure. Fenzo combines both

To build that combination, we needed to be precise about what a good learning experience actually requires.

## What research tells us about effective learning#

Our course data revealed patterns in how people learn, and educational research helped us understand them. Three research findings were particularly influential in shaping Fenzo.

### 1. Active learning beats passive learning#

The first finding confirms what we experienced at Educative for ten years. A [2014 analysis of 225 studies in PNAS](https://www.pnas.org/doi/10.1073/pnas.1319030111) found that students in traditional lecture courses in undergraduate science, engineering, and math were 1.5 times more likely to fail than students in courses that used active learning. In Fenzo, every lesson asks you to do something, whether that is practicing the code, answering a question, or working through a scenario.

### 2. Letting AI do the thinking weakens your skills#

The second finding is newer, and it matters more now that AI tools are part of daily work. In a [2026 randomized trial run by Anthropic](https://arxiv.org/abs/2601.20245), developers who learned a new Python library with an AI assistant scored about 15% lower on a follow-up quiz than developers who wrote the code by hand. The biggest gap was in debugging, which is exactly the skill you need to catch an AI’s mistakes. The same study found that how people used the assistant made a real difference, and that is the idea behind Fenzo. It guides you through a problem with hints and questions, and it leaves the thinking to you.

### 3. Recalling beats re-reading#

Doing the thinking once is not enough, because the knowledge also has to stay with you. In a [memory experiment by Roediger and Karpicke](https://journals.sagepub.com/doi/10.1111/j.1467-9280.2006.01693.x), students who practiced recalling a passage remembered 61% of it a week later, compared with 40% for students who only re-read it. That is why Fenzo places quick checks and recall prompts throughout every lesson instead of saving one quiz for the end.

![Research findings shaped how every Fenzo lesson is built](data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7)

Research findings shaped how every Fenzo lesson is built

Together, these findings describe what a great tutor already does. A tutor keeps you active, makes you think for yourself, checks what you remember, and adapts all of it to you. That last part has always been the hardest to do in software, and it is where most of our engineering went.

## Under the hood of one-on-one learning at scale#

If you’ve built applications using large language models, you know that generating text is often the easier part. The greater challenge is tracking a learner’s progress, staying focused on their learning goals, and recognizing when to assess understanding rather than provide further explanations. Experienced teachers make these decisions based on observation, experience, and professional judgment. The Fenzo learning agent is designed to apply these principles consistently throughout the learning experience.

You can come to it with whatever you have: a question, a goal, a skill to practice, your own material to learn on, or something your employer has asked you to learn. Here’s what happens next:

- **Set a goal:** You tell it what you want to learn, and it asks a few simple questions to understand your goal and where you are starting from.
- **See the path:** You see the path to your goal, sized to what you asked for.
- **Agree on next steps:** You know what comes next before you start.
- **Learn in small bites:** Each idea comes in a small, interactive bite instead of a long lesson.
- **Practice as you go:** You learn by doing, not just by reading.
- **Shape the path:** It remembers what you tell it and reshapes the path from what you say and do.
- **Show what you learned:** At the end you have what you came for, and the evidence to show for it.

Your learning experience adapts as your knowledge, goals, and needs evolve. Unlike a course that follows a predefined learning path, the learning agent adapts that path to you.

![The Fenzo learning agent updates your plan with every answer and every request](data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7)

The Fenzo learning agent updates your plan with every answer and every request

This loop is what Bloom’s tutors did by hand, one student at a time. What has changed is that we can now run it for every learner at once, on almost any subject. To see what that feels like from the learner’s side, let’s follow a single session.

## What learning with Fenzo looks like#

Every session on Fenzo starts with a blank box and whatever you want to learn that day. Nothing is waiting on a shelf for you. Fenzo creates the learning the moment you ask, built around that one request.

A few weeks ago, I was asked to speak to a room of school principals about AI in education. I knew the research well, but I did not know their world. Fenzo gave me a guide to how schools make decisions, a summary of Michael Fullan’s *Leading in a Culture of Change*, and a roleplay where a skeptical principal pushed back on my ideas. Each one prepared me in a different way, and Fenzo offers formats like these for almost any goal.

- **Courses:** End-to-end learning for building a skill, with lessons, practice, and assessments along the way.
- **Guides:** A focused way to explore an idea and build a clear understanding of it.
- **Book summaries:** The key ideas of a book, condensed so you can take them in during one sitting.
- **Flashcards:** Quick recall practice that helps key facts and terms stick.
- **Test prep:** Practice built around a specific exam, such as the SAT, so you can prepare with focus.
- **AI roleplay:** A simulated real-world situation where you take on a role and the AI plays the other side, so you can practice before the real moment arrives.

All of this is available in the language you are most comfortable learning in. Whether you are building a skill for work or exploring something out of curiosity, it starts with a single sentence. Within minutes, Fenzo turns that sentence into learning built around you.

![From one sentence, Fenzo builds the format that fits your goal, in the language you learn best in](data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7)

From one sentence, Fenzo builds the format that fits your goal, in the language you learn best in

## The future is already here#

When I first began researching intelligent tutoring systems, the idea of a personal tutor for every learner seemed decades away. Today, you can open a browser and start learning with an AI tutor.

That doesn’t make traditional courses obsolete. Well-designed content still matters. What changes is how the learning experience adapts to each learner. Rather than following the same predefined learning path as everyone else, you follow a personalized learning plan that assesses your understanding and adapts as you progress.

Try Fenzo with something you’ve been meaning to learn, whether that’s a new framework, a concept you’ve never quite understood, or something entirely unrelated to work.

[**Start your first session**](https://fenzo.ai/learning-agent)

---

Written By:

Khayyam Hashmi

Free Resources

blog

Where can you find the Grokking System Design course?

blog

Debugging Interview: How to Prepare for the Bug Bash Round

blog

Why the Team Behind Educative Built Fenzo
