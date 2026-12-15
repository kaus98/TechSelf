---
title: "C++26 Draft Reopened over Contracts Objections, Now Finalized Again"
source: "InfoQ"
source_id: "infoq"
category: "system-design"
url: "https://www.infoq.com/news/2026/12/cpp-26-contracts-objections/?utm_campaign=infoq_content&utm_source=infoq&utm_medium=feed&utm_term=global"
author: "Sergio De Simone"
published: "2026-12-11"
fetched_at: "2026-12-14T14:31:55+00:00"
tags: ["cpp 26 contracts objections", "Development", "Architecture & Design", "C++26", "System Programming", "ISO", "Programming Languages"]
---

# C++26 Draft Reopened over Contracts Objections, Now Finalized Again

_Original: https://www.infoq.com/news/2026/12/cpp-26-contracts-objections/?utm_campaign=infoq_content&utm_source=infoq&utm_medium=feed&utm_term=global_

[InfoQ Homepage](https://www.infoq.com/) [News](https://www.infoq.com/news) C++26 Draft Reopened over Contracts Objections, Now Finalized Again

[Development](https://www.infoq.com/development/)

[QCon AI Engineering Certification (online, Jan 21): Move important AI decisions forward.](https://certification.qconferences.com/ai-engineering?utm_source=infoq&utm_medium=referral&utm_campaign=topblackribbon_qcertification-ai27 )

Dec 11, 2026 3 min read

by

- [Sergio De Simone](https://www.infoq.com/profile/Sergio-De-Simone/)

#### Follow us on

For the first time in C++ history, [the C++ 26 draft, finalized last March](https://www.infoq.com/news/2026/04/cpp-26-reflection-safety-async/), lost the national-body ballot and was sent back to the ISO committee for further review. Most objections were centered on Contracts, which former C++ ISO committee chair [Herb Sutter describes as "the most controversial feature in C++26"](https://herbsutter.com/2026/11/21/c26-is-done-again-trip-report-november-2026-iso-c-standards-meeting-buzios-brazil/).

> During the ISO DIS (Draft International Standard) process, additional late concerns were raised about contracts, including from five NBs that raised contracts concerns for the first time and voted Disapprove on C++26 because of them.

The committee rejected a proposal to remove contracts from C++26, reaffirming "it wants to retain contracts in C++26" and "spent most of this meeting rehearing contracts concerns and working hard again to address them".

To address the criticism, the ISO committee adopted an extension to contracts. It also committed to providing "detailed rationale and timeline to inform national bodies of the history and process by which contracts were developed, concerns heard repeatedly, and decisions made".

The key changes incorporated into the revised C++26 draft include a [`pre<enforced>(p)` label to guarantee that specific contracts are enforced](http://isocpp.org/files/papers/P4451R2.pdf), halting execution if they are violated regardless of build settings; [more flexible memory allocation control in `std::execution`](https://isocpp.org/files/papers/P4453R1.html); [reflection improvements to ensure more consistent behavior with modules](https://isocpp.org/files/papers/P4466R2.html), particularly `module std`; and a "[pragmatic approach to standard structural types]"([https://isocpp.org/files/papers/P3861R0.pdf](https://isocpp.org/files/papers/P3861R0.pdf)), enabling types such as `string_view`, `span`, and `tuple` to be used as template parameters and supporting the creation of type-safe strings at compile time.

Harry Bott, CEO of the C++ Alliance, which hosted the committee meeting, said he does not consider the rejected ballot a crisis:

> I don’t see a constitutional crisis or a failed standards process. I see a DIS that did not reach consensus on a national body level. WG21 prepared a draft, national bodies reviewed it, and the ballot did not confirm it. The ballot is a check built into the process, and now the process continues.

However, he advocated introducing a mechanism for national bodies to provide early feedback.

Commenting on Sutter's article on Reddit, user [Ambitious-Method-961 argued](https://www.reddit.com/r/cpp/comments/1y1y10z/comment/19szxv9cdbdfn/) that:

> people who want guaranteed enforced contracts are trying to use the feature for general error handling. For me, the whole point of contracts is that you use them as part of testing your program is correct using the various modes and can then shut the whole thing off outside of testing.

User Joker_vD expressed the opposite stance, emphasizing that "[it's very important to do the wrong thing very fast](https://www.reddit.com/r/cpp/comments/1y1y10z/comment/19t3j9o04s3pc/)", which can sometimes prevent attackers from getting control of a system instead, even if at the cost of a massive outage.

Similarly, [user pjmlp said](https://www.reddit.com/r/cpp/comments/1y1y10z/comment/19szhxuaznhz6/):

> Some of us consider disabling exception and RTTI is a huge mistake, and a big pain point to write C++ libraries, always having to consider which C++ dialect to support.

Whether the revised DIS will pass the upcoming national body ballots remains open, as user James20k points out, since "[we've already seen that wg21 consensus is not the same as NB consensus]"([https://www.reddit.com/r/cpp/comments/1y1y10z/comment/19sz5y47753uo/](https://www.reddit.com/r/cpp/comments/1y1y10z/comment/19sz5y47753uo/)):

> I'm not sure if this is increased consensus or not, because the number of abstains was higher. It seems potentially like the diehard anti contracts people are still voting against it.

The committee also approved several additions for C++29, including adding `.get_ptr()` to `std::optional` for direct pointer access; a `views::slice` adaptor for extracting a contiguous subrange from a sequence by specifying its starting and ending indices; and the type-erased `std::ranges::any_view` to customize "the traversal category of the view, its value type and a few other properties".

## About the Author

#### **Sergio De Simone**
