---
title: "Leveraging PyFixest for High-Cardinality Marketplace Modeling at Instacart"
source: "Instacart Tech"
source_id: "instacart-tech"
category: "company"
url: "https://tech.instacart.com/leveraging-pyfixest-for-high-cardinality-marketplace-modeling-at-instacart-3913df91a04b?source=rss----587883b5d2ee---4"
author: "Benjamin Knight"
published: "2026-06-29"
fetched_at: "2026-12-14T14:16:50+00:00"
tags: []
---

# Leveraging PyFixest for High-Cardinality Marketplace Modeling at Instacart

_Original: https://tech.instacart.com/leveraging-pyfixest-for-high-cardinality-marketplace-modeling-at-instacart-3913df91a04b?source=rss----587883b5d2ee---4_

Press enter or click to view image in full size

[Statistics](https://medium.com/tag/statistics?source=post_page---header_tags--3913df91a04b------------------------------------------)

[Pyfixest](https://medium.com/tag/pyfixest?source=post_page---header_tags--3913df91a04b------------------------------------------)

[Fixed Effects Model](https://medium.com/tag/fixed-effects-model?source=post_page---header_tags--3913df91a04b------------------------------------------)

[Linear Regression](https://medium.com/tag/linear-regression?source=post_page---header_tags--3913df91a04b------------------------------------------)

[Data Science](https://medium.com/tag/data-science?source=post_page---header_tags--3913df91a04b------------------------------------------)

[Benjamin Knight](https://medium.com/@knight.benjamin?source=post_page---byline--3913df91a04b------------------------------------------)

13 min read

·

Jun 29, 2026

--

Benjamin S. Knight

*Scaling Marketplace experiments requires specialized statistical techniques. We examine why standard ordinary least squares regression (OLS) becomes computationally intractable when controlling for high-cardinality categories. We then dive into the underlying math and demonstrate how modern packages — specifically*[*Fixest*](https://lrberge.github.io/fixest/)*and*[*Pyfixest*](https://pyfixest.org/pyfixest.html)*— bypass these limitations. We conclude by benchmarking these methods to show their real-world impact on processing speed, memory efficiency, and estimator precision.*

At Instacart we strive to give our customers access to all the fresh foods and ingredients that they would normally get from a trip to the grocery store, but without the hassle of driving, finding parking, waiting in line, etc. Instacart’s Marketplace team is responsible for surfacing customers’ orders to shoppers, aligning Instacart’s delivery windows with shoppers’ *projected* availabilities as efficiently as possible.

This entails a careful balancing act. If we offer delivery windows that are sooner / more popular, then we risk overextending shoppers’ ability to fulfill those orders on time. If we are too conservative in our delivery option offerings, then we risk losing potential orders. Accurately measuring the impact of changes in our batching and routing algorithms requires thoughtful experiment design *and software*.

Press enter or click to view image in full size

Better predictions of future demand / time-to-fulfill allow Instacart to offer more convenient delivery windows.

## **Experimentation on Marketplace**

One of our primary concerns in Marketplace is *treatment spillage*. For example, if we adjust our batching algorithm and increase the rate at which multiple orders are combined into batches in Brooklyn and Queens, then we face a real risk of also influencing the rate of batch creation / completion in Staten Island, the Bronx, and Manhattan. In this case the treatment impacts the control group — a classic source of measurement bias as a consequence of violating the Stable Unit Treatment Value Assumption ([SUTVA](https://blogs.iq.harvard.edu/violations_of_s)). For this reason, we typically analyze experiments using a time-series crossover design like the [Geo:Time Switchback Mode](https://tech.instacart.com/it-all-depends-4bb7b22e854b) design below:

Press enter or click to view image in full size

Typical statistical estimator where the unit of assignment is the geographic region : time slice.

Unpacking the expression above, the unit of experimental assignment is tuples of geographic regions (‘geos’) and time periods (days, 4-hour time blocks, etc.). The measured outcome of some metric ***y*** in geo ***z*** at time ***t*** is a function of whether or not that geo:time pair was treated (i.e. the treatment variable), the unique intercept term for that geo, the unique intercept term for that date (this captures day of week seasonality, major holidays, etc.) and the error term for that geo:time. By defining the unit of experimental assignment in terms of both time *and* space, we capture a much richer set of data. This additional information allows us to effectvely flag and statistically adjust for treatment spillage.

There are also times when we need to be concerned about treatment spilling over across time units. For example, a shopper experiencing the treatment might accept so many batches that they decide to not work the subsequent day— regardless of whether the treatment is still active then. In these situations when the influence of the treatment persists, we need to run a **Static-Geo** experiment where we fix experimental assignment for that geographical unit for the entirety of the experiment.

Press enter or click to view image in full size

A static-geo model, where the unit of experimental assignment is geographic region.

The formulation is similar to the geo:time switchback framework, but with a key difference. Because we are dealing with geographic regions instead of geographic region:time slices, our effective sample size is an order of magnitude smaller. This significantly reduces the available statistical power. To help mitigate this, we can add data from before the beginning of the experiment. The interaction term then acts as a gatekeeper — subsetting the data to time units when the treatment was live.

Geo:time switchback and static-geo are two of the most common experiment designs on Marketplace. Both approaches leverage fixed effects to improve estimate precision. The use of fixed effects is especially important for static-geo experiments given that the geographic region will only ever experience the control OR treatment (not both unlike the switchback design).

## **The High-Cardinality Bottleneck**

While the ability to apply fixed effects is critical for building performant models, we begin to run into problems when the number of groups being controlled for increases. Let’s revisit the solution for the 𝛽 coefficient within the OLS normal equations (most software does not actually use this approach, but it is a good starting point).

Press enter or click to view image in full size

**Figure 1:**The OLS normal equation for the 𝛽 estimate.

The right side — Xᵀy — is the dot product of our predictors X and the response variable, y. It is a relatively cheap operation — only O(nk) where *k* is the number of predictors and *n* is the number of observations. The left side (inside the parentheses) is the Gram matrix ( XᵀX). Taking the product of the feature space and its transpose is more expensive — O(nk²). Inverting the Gram matrix is where our problems begin. Matrix inversion is O(k³) in terms of computational complexity, i.e. a 2-fold increase in the number of predictors induces an 8-fold increase in the compute time.

This becomes a problem in the context of high-cardinality fixed effects, since each distinct level within the fixed effect requires its own dummy variable. For example, if we have 1,000 regions then our Gram matrix grows to encompass 999 additional dimensions. Taking the inverse of such a matrix would increase the required compute time nearly a billion times. If we do nothing, then more ambitious applications of fixed effects (e.g. shopper-level fixed effects, customer-level fixed effects) become intractable — both computationally and with respect to memory requirements.

The problem gets worse. As mentioned, most statistical software does not actually use the normal equations. For example, [OLS estimation in Statsmodels](https://www.statsmodels.org/dev/generated/statsmodels.regression.linear_model.OLS.fit.html#statsmodels.regression.linear_model.OLS.fit) defaults to [Moore–Penrose inverse](https://en.wikipedia.org/wiki/Moore%E2%80%93Penrose_inverse) via [singular value decomposition](https://en.wikipedia.org/wiki/Singular_value_decomposition) (Note — Scikitlearn also uses a [SVD-based approach](https://github.com/scikit-learn/scikit-learn/blob/main/sklearn/linear_model/_base.py#L644-L750)). This alternative methodology protects users from ‘silent’ (i.e. catastrophic) failures of the normal equations in the context of near-collinear predictors, but at the cost of increased time and memory footprint.

Admittedly, getting linear coefficient estimates from large feature sets is not a new problem. For many applications, [stochastic gradient descent](https://en.wikipedia.org/wiki/Stochastic_gradient_descent) and other iterative methods provide viable estimates. At the same time, it would be ideal if there was a solution with zero stochastic component and no hyperparameters. In the next sections, we’ll walk through how we can achieve this through a combination of the Frisch-Waugh-Lovell theorem and the method of alternating projections as implemented in fixest / pyfixest.

## **Applying the Frisch-Waugh-Lovell Theorem**

Gram matrices can only grow to a certain dimensionality before becoming practically uninvertible. Fortunately, we have a tool that allows us to slim down the Gram matrix to only contain the predictors we are interested in. First articulated by Ragnar Frisch and Frederick V. Waugh (1933) and later generalized by Michael C. Lovell (1963), the [Frisch–Waugh–Lovell (FWL) theorem](https://en.wikipedia.org/wiki/Frisch%E2%80%93Waugh%E2%80%93Lovell_theorem) states that for any regression expression of the form

any coefficient 𝛃**ⱼ** can be obtained by:

1. Regressing Xⱼ on the set of other independent variables
2. Regressing *y* on the residuals from the preceding step, thereby yielding 𝛃ⱼ where

The Frisch–Waugh–Lovell theorem states an alternate path for the derivation of 𝛃**ⱼ.**

…and ***tilde*** **Xⱼ**denotes the residual obtained from regressing the independent variable **Xⱼ**on all the *other* independent variables in the model.

The key implication of the FWL Theorem is that the system of β estimates is separable — any subset of the βs can be solved by inferring within-group variation alone. Using the FWL Theorem, we can show algebraically that the β estimates obtained via demeaning are identical to the β estimates that we would normally obtain from the full model. We now have a powerful tool for reducing the size of the Gram matrix. For every dummy variable / fixed effect we can just subtract the means for each level from the response variable and any other regressors, dispensing with the dummy variable entirely.

This approach is not without drawbacks. Inverting the Gram matrix produces the joint covariance matrix which includes standard errors for every group intercept — omitting the fixed effects mean we no longer get these standard errors off the shelf. Also, we no longer get the point estimates from the fixed effects (albeit they are retrievable via a cheap post-estimation step). There is also the problem of how to approach multiple fixed effects. It turns out that there is a relatively straightforward solution to this, the method of alternating projections.

## **Method of Alternating Projections (MAP)**

Through demeaning, we can control for the group characteristics that the fixed effect would otherwise need to capture. This leaves us with a much smaller and easier-to-fit multivariate model. Unfortunately, this process breaks down in the context of multiple fixed effects as the following example makes clear.

Say we are interested in modeling the number of batches shoppers deliver per week. Our sample data consists of three shoppers: *shopper A*, who tends to work in Smallsville, *shopper B* who accepts batches in Smallsville and Metro City, and *shopper C* who has only ever works in Metro City.

We want to fit two fixed effects — one at the shopper level, and another at the region level. Applying our earlier strategy of demeaning on the region, we get:

We create a new column with the number of batches-per-shopper after demeaning by region.

We know that our demeaning by region worked because if we take the mean of the demeaned number of weekly batches for each region (i.e. the rightmost column)…

…the two means are zero. We’ll repeat this process for shopper-level demeaning — starting with calculating the mean de-meaned weekly batches for each shopper (just taking the shopper-level means of the rightmost column above).

Applying this second stage of demeaning yields the values in the rightmost column below.

Press enter or click to view image in full size

Here a problem emerges. If we take the region-level means again (i.e. the means of the rightmost column above)…

…we see that the regions no longer have a mean of zero — demeaning by shopper, effectively re-introduced the region-level information we wanted to remove. While this is problematic, let’s repeat this cycle of demeaning and see where it leads us. In the table below, we consolidate the demeaning that we’ve already done under the column “Iteration 1.”

Continuing the pattern, we subtract the updated region-level means — the results are in the column — “Iteration 2 (Demeaned on Region).” We’ll then re-update the shopper-level means as follows…

…and demean once again (see the rightmost column below).

Press enter or click to view image in full size

Updating the region-level means, we get:

So the region-level means are still not equal to zero — we still haven’t removed the region-level information. However, notice how the distance from zero has halved relative to the initial iteration. Look what happens if we continue the pattern.

Press enter or click to view image in full size

We can see that the distance between the demeaned values and zero halves with each iteration. More generally, the residual shrinks at a geometric rate — in this case, halving with each full iteration — until it falls below a tolerance threshold.

This is the [method of alternating projections (MAP)](https://en.wikipedia.org/wiki/Projections_onto_convex_sets) first identified by Von Neumann (1950), who proved that alternating between two demeaning operations will always converge to the correct answer. Smyth (1996) refers to this approach as a full [Gauss-Seidel](https://en.wikipedia.org/wiki/Gauss%E2%80%93Seidel_method) partitioned algorithm, a.k.a. the “Zig Zag” based on the path one takes in traversing the subspace as shown in Figure 2. It was Guimarães & Portugal (2010) who flagged the applications of MAP for the estimation of high-dimensional fixed effects.

Press enter or click to view image in full size

**Figure 2:**We can iterate over all constraints an arbitrary number of times, each iteration taking us closer to the intersection.

The key implication of MAP is that while demeaning across multiple sets of groups will invariably “undo” some of the orthogonalization achieved with the previous round of demeaning, we can simply add additional iterations to reduce the residual information to an arbitrarily small number. An interesting characteristic of the Zig Zag algorithm is that its speed depends on the structure of fixed effects. Hypothetically, if the fixed effects are orthogonal (for example if every shopper works in every region for exactly one time period), then the demeaning of one vs the other fixed effects leads to no contamination, and MAP should converge in one iteration.

As a final note, the actual implementation of this demeaning can be quite specialized. Fixest uses [five arguments](https://lrberge.github.io/fixest/reference/demeaning_algo.html) to parameterize its demeaning. Meanwhile, pyfixest offers [***seven*** distinct demeaning backends](https://github.com/py-econometrics/pyfixest/blob/master/pyfixest/estimation/api/feols.py#L140-L156) including [Numba](https://numba.pydata.org/), [Cupy](https://cupy.dev/), [JAX](https://github.com/jax-ml/jax), and [Rust](https://github.com/py-econometrics/within).

## **Applications**

When taken together, the FWL Theorem and the Method of Alternating Projections provide a path for estimating high-cardinality fixed effects models with a fraction of the compute that would normally be required. We can see this clearly if we compare [pyfixest](https://pyfixest.org/pyfixest.html) to other estimators available from [statsmodels](https://www.statsmodels.org/stable/mixed_linear.html) and [scikit-learn](https://scikit-learn.org/stable/modules/generated/sklearn.linear_model.LinearRegression.html).

For our first point of comparison, we’ll look at statsmodels. For our baseline we will manually implement a single fixed effect by using dummy variables, increasing the cardinality from 20 to 20k categories. We use the Moore-Penrose pseudoinverse (*pinv*) estimation option as it is the default (although we recommend using QR-based estimation as *pinv* can hide duplicated variables and may not offer the best trade-off between performance and numeric stability). For our second trial, we’ll use the proper statsmodel API and invoke the dedicated *mixedlm* class. For our third trial, we’ll use linear regression via scikit-learn, once again creating dummy variables to implement the fixed effect. Our fourth and final trial is pyfixest.

Press enter or click to view image in full size

**Figure 3:**Pyfixest is consistently the fastest estimator while keeping memory requirements trivial.

One immediate takeaway is how quickly high cardinality fixed effects become computationally intractable given conventional methods. When we have cardinality in the tens of thousands, memory consumption quickly becomes untenable. Using statsmodel’s intended API keeps memory consumption at more reasonable levels (<100mb), but run time still scales polynomially with the cardinality of the fixed effect. Note how this is less of a problem for scikit-learn, as it stores the dummy variables within a sparse matrix. When processed by the Least Squares with QR factorization solver ([LSQR](https://docs.scipy.org/doc/scipy/reference/generated/scipy.sparse.linalg.lsqr.html)) scikit-learn uses memory at the rate of O(N) (as opposed to O(N·k)).

We can also see that while the dummy variable implementation in scikit-learn may match pyfixest’s performance initially, scikit-learn’s sparse solver will continue to fall behind pyfixest as cardinality increases. Most importantly, our method of deploying dummy variables via scikit-learn will not scale to *interactions across multiple fixed effects* — something that pyfixest supports natively.

What are the practical implications of leveraging methods that enable high-cardinality fixed effects? As an example, we looked at a recent experiment run by Marketplace where Instacart removed a specific type of delivery window option. For this static-geo test, we wanted to know whether there was any change in the average amount of time it took to fulfill an order (we refer to this as ‘active time’). Figure 4 shows the relative sizes of the standard errors for our mainstay difference-in-differences two-way fixed effects model (generated by Pyfixest) versus simple bivariate regression.

Press enter or click to view image in full size

**Figure 4: The**two-way fixed effects model drops the standard error from 285% of the average treatment effect to ~70% of the average treatment effect.

Thanks to our ability to deploy high-cardinality fixed effects, we get a 4.1x reduction in the metric’s relative standard error — the equivalent to having ~17x more observations in the bivariate regression model. It would be difficult to envision running static-geo tests*without*leveraging fixed effects.

## **Conclusion**

For Marketplace experimentation, the stakes are high when it comes to flagging statistically defensible movement in key metrics. The aforementioned 4.1x reduction in standard error size means the difference between an experiment that can detect a meaningful effect within a reasonable timeframe and one that cannot. Static-geo tests, which are already operating at a fraction of the sample size of a standard A/B test, are particularly sensitive to this.

Without high-cardinality fixed effects, many of the experiments we run today would simply be underpowered. At the same time, deploying the necessary fixed effects for a large number of levels quickly becomes problematic for software packages not explicitly designed for this use case. By leveraging the FWL Theorem addition to the method of alternating projections, packages like Fixest and Pyfixest enable the modeling of high-cardinality spaces, allowing Instacart to get the most accurate insight possible.

## **References**

- Bergé, L. R., Butts, K., & McDermott, G. (2026). Fast and user-friendly econometrics estimations: The R package fixest. arXiv. https://doi.org/10.48550/arXiv.2601.21749
- Frisch, R., & Waugh, F. V. (1933). Partial Time Regressions as Compared with Individual Trends. Econometrica, 1(4), 387. https://doi.org/10.2307/1907330
- Gaure, S. (2013). OLS with multiple high dimensional category variables. Computational Statistics &amp; Data Analysis, 66, 8–18. https://doi.org/10.1016/j.csda.2013.03.024
- Guimarães, P., & Portugal, P. (2010). A simple feasible procedure to fit models with high-dimensional fixed effects. The Stata Journal, 10(4), 628–649. https://doi.org/10.1177/1536867X1101000406
- Lovell, M. C. (1963). Seasonal Adjustment of Economic Time Series and Multiple Regression Analysis. Journal of the American Statistical Association, 58(304), 993–1010. https://doi.org/10.1080/01621459.1963.10480682
- The PyFixest Authors. (2025). pyfixest: Fast high-dimensional fixed effect estimation in Python [Computer software]. GitHub. https://github.com/py-econometrics/pyfixest
- Smyth, G. K. (1996). Partitioned algorithms for maximum likelihood and other non-linear estimation. Statistics and Computing, 6(3), 201–216. https://doi.org/10.1007/BF00140865
- Von Neumann, J. (1950). Functional Operators (AM-22), Volume 2: The Geometry of Orthogonal Spaces. (AM-22). Princeton University Press. http://www.jstor.org/stable/j.ctt1bc543b
