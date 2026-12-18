---
title: "Scikit-learn: Machine Learning in Python"
source: "Data Science Research Papers"
source_id: "data-science-papers"
category: "paper"
url: "https://arxiv.org/pdf/1201.0490"
author: ""
published: "2011"
fetched_at: "2026-12-15T09:12:31+00:00"
tags: []
---

# Scikit-learn: Machine Learning in Python

_Original: https://arxiv.org/pdf/1201.0490_

![Equation 1](assets/scikit-learn-machine-learning-in-python-89f850c1/eq-01.png)

![Equation 2](assets/scikit-learn-machine-learning-in-python-89f850c1/eq-02.png)

![Equation 3](assets/scikit-learn-machine-learning-in-python-89f850c1/eq-03.png)

![Equation 4](assets/scikit-learn-machine-learning-in-python-89f850c1/eq-04.png)

![Equation 5](assets/scikit-learn-machine-learning-in-python-89f850c1/eq-05.png)

![Equation 6](assets/scikit-learn-machine-learning-in-python-89f850c1/eq-06.png)

![Equation 7](assets/scikit-learn-machine-learning-in-python-89f850c1/eq-07.png)

![Equation 8](assets/scikit-learn-machine-learning-in-python-89f850c1/eq-08.png)

Columbia University New York, USA

![Equation 9](assets/scikit-learn-machine-learning-in-python-89f850c1/eq-09.png)

Sydney Informatics Hub University of Sydney, NSW, Australia

![Equation 10](assets/scikit-learn-machine-learning-in-python-89f850c1/eq-10.png)

![Equation 11](assets/scikit-learn-machine-learning-in-python-89f850c1/eq-11.png)

Li\`ege, Belgium

![Equation 12](assets/scikit-learn-machine-learning-in-python-89f850c1/eq-12.png)

Weimar, Germany

![Equation 13](assets/scikit-learn-machine-learning-in-python-89f850c1/eq-13.png)

New York, NY, USA

![Equation 14](assets/scikit-learn-machine-learning-in-python-89f850c1/eq-14.png)

Clermont-Ferrand, France

![Equation 15](assets/scikit-learn-machine-learning-in-python-89f850c1/eq-15.png)

Astronomy Department

![Equation 16](assets/scikit-learn-machine-learning-in-python-89f850c1/eq-16.png)

![Equation 17](assets/scikit-learn-machine-learning-in-python-89f850c1/eq-17.png)

IESL Lab UMass Amherst Amherst, USA

c⃝2011 Fabian Pedregosa, Ga¨el Varoquaux, Alexandre Gramfort, Vincent Michel, Bertrand Thirion, Olivier Grisel, Mathieu Blondel et al.

Pedregosa, Varoquaux, Gramfort et al.

![Equation 18](assets/scikit-learn-machine-learning-in-python-89f850c1/eq-18.png)

![Equation 19](assets/scikit-learn-machine-learning-in-python-89f850c1/eq-19.png)

![Equation 20](assets/scikit-learn-machine-learning-in-python-89f850c1/eq-20.png)

![Equation 21](assets/scikit-learn-machine-learning-in-python-89f850c1/eq-21.png)

![Equation 22](assets/scikit-learn-machine-learning-in-python-89f850c1/eq-22.png)

LNAO Neurospin, Bˆat 145, CEA Saclay Gif sur Yvette – France

Editor: Mikio Braun

Abstract

Scikit-learn is a Python module integrating a wide range of state-of-the-art machine learnfocuses on bringing machine learning to non-specialists using a general-purpose high-level encouraging its use in both academic and commercial settings. Source code, binaries, and documentation can be downloaded from `http://scikit-learn.org`.

![Equation 23](assets/scikit-learn-machine-learning-in-python-89f850c1/eq-23.png)

![Equation 24](assets/scikit-learn-machine-learning-in-python-89f850c1/eq-24.png)

![Equation 25](assets/scikit-learn-machine-learning-in-python-89f850c1/eq-25.png)

1. Introduction

The Python programming language is establishing itself as one of the most popular languages for scientiﬁc computing. Thanks to its high-level interactive nature and its maturing ecosystem of scientiﬁc libraries, it is an appealing choice for algorithmic development and exploratory data analysis (Dubois, 2007; Milmann and Avaizis, 2011). Yet, as a generalpurpose language, it is increasingly used not only in academic settings but also in industry. Scikit-learn harnesses this rich environment to provide state-of-the-art implementations of many well known machine learning algorithms, while maintaining an easy-to-use interface tightly integrated with the Python language. This answers the growing need for statistical data analysis by non-specialists in the software and web industries, as well as in ﬁelds machine learning toolboxes in Python for various reasons: i) it is distributed under the BSD license ii) it incorporates compiled code for eﬃciency, unlike MDP (Zito et al., 2008) and pybrain (Schaul et al., 2010), iii) it depends only on numpy and scipy to facilitate easy distribution, unlike pymvpa (Hanke et al., 2009) that has optional dependencies such as R and shogun, and iv) it focuses on imperative programming, unlike pybrain which uses a data-ﬂow framework. While the package is mostly written in Python, it incorporates

![Equation 26](assets/scikit-learn-machine-learning-in-python-89f850c1/eq-26.png)

Scikit-learn: Machine Learning in Python

the C++ libraries LibSVM (Chang and Lin, 2001) and LibLinear (Fan et al., 2008) that provide reference implementations of SVMs and generalized linear models with compatible licenses. Binary packages are available on a rich set of platforms including Windows and any POSIX platforms. Furthermore, thanks to its liberal license, it has been widely distributed as part of major free software distributions such as Ubuntu, Debian, Mandriva, NetBSD and Macports and in commercial distributions such as the “Enthought Python Distribution”.

2. Project Vision

Code quality. Rather than providing as many features as possible, the project’s goal has been to provide solid implementations. Code quality is ensured with unit tests—as of release 0.8, test coverage is 81%—and the use of static analysis tools such as pyflakes and pep8. Finally, we strive to use consistent naming for the functions and parameters used throughout a strict adherence to the Python coding guidelines and numpy style documentation. BSD licensing. Most of the Python ecosystem is licensed with non-copyleft licenses. While such policy is beneﬁcial for adoption of these tools by commercial projects, it does impose some restrictions: we are unable to use some existing scientiﬁc code, such as the GSL. Bare-bone design and API. To lower the barrier of entry, we avoid framework code and keep the number of diﬀerent objects to a minimum, relying on numpy arrays for data containers. Community-driven development. We base our development on collaborative tools such as mentation, class references, a tutorial, installation instructions, as well as more than 60 examples, some featuring real-world applications. We try to minimize the use of machinelearning jargon, while maintaining precision with regards to the algorithms employed.

![Equation 27](assets/scikit-learn-machine-learning-in-python-89f850c1/eq-27.png)

3. Underlying Technologies

Numpy: the base data structure used for data and model parameters. Input data is pre-sented as numpy arrays, thus integrating seamlessly with other scientiﬁc Python libraries. Numpy’s view-based memory model limits copies, even when binding with compiled code (Van der Walt et al., 2011). It also provides basic arithmetic operations. Scipy: eﬃcient algorithms for linear algebra, sparse matrix representation, special functions and basic statistical functions. Scipy has bindings for many Fortran-based standard numerical packages, such as LAPACK. This is important for ease of installation and portability, as providing libraries around Fortran code can prove challenging on various platforms. Cython: a language for combining C in Python. Cython makes it easy to reach the performance of compiled languages with Python-like syntax and high-level operations. It is also used to bind compiled libraries, eliminating the boilerplate code of Python/C extensions.

4. Code Design

Objects speciﬁed by interface, not by inheritance. To facilitate the use of external objects with scikit-learn, inheritance is not enforced; instead, code conventions provide a consistent interface. The central object is an estimator, that implements a fit method, accepting as

Pedregosa, Varoquaux, Gramfort et al.

![Equation 28](assets/scikit-learn-machine-learning-in-python-89f850c1/eq-28.png)

![Equation 29](assets/scikit-learn-machine-learning-in-python-89f850c1/eq-29.png)

![Table 1](assets/scikit-learn-machine-learning-in-python-89f850c1/table-01.png)

![Equation 30](assets/scikit-learn-machine-learning-in-python-89f850c1/eq-30.png)

![Equation 31](assets/scikit-learn-machine-learning-in-python-89f850c1/eq-31.png)

Brain (Schaul et al., 2010), pymvpa (Hanke et al., 2009), MDP (Zito et al., `http://github.com/scikit-learn`.

![Equation 32](assets/scikit-learn-machine-learning-in-python-89f850c1/eq-32.png)

arguments an input data array and, optionally, an array of labels for supervised problems. Supervised estimators, such as SVM classiﬁers, can implement a predict method. Some estimators, that we call transformers, for example, PCA, implement a transform method, returning modiﬁed input data. Estimators may also provide a score method, which is an increasing evaluation of goodness of ﬁt: a log-likelihood, or a negated loss function. The other important object is the cross-validation iterator, which provides pairs of train and test indices to split input data, for example K-fold, leave one out, or stratiﬁed cross-validation. Model selection. Scikit-learn can evaluate an estimator’s performance or select parameters using cross-validation, optionally distributing the computation to several cores. This is accomplished by wrapping an estimator in a GridSearchCV object, where the “CV” stands for “cross-validated”. During the call to fit, it selects the parameters on a speciﬁed parameter grid, maximizing a score (the score method of the underlying estimator). predict, score, or transform are then delegated to the tuned estimator. This object can therefore be used transparently as any other estimator. Cross validation can be made more eﬃcient for certain estimators by exploiting speciﬁc properties, such as warm restarts or regularization paths (Friedman et al., 2010). This is supported through special objects, such as the LassoCV. Finally, a Pipeline object can combine several transformers and an estimator to create a combined estimator to, for example, apply dimension reduction before ﬁtting. It behaves as a standard estimator, and GridSearchCV therefore tune the parameters of all steps.

5. High-level yet Eﬃcient: Some Trade Oﬀs

While scikit-learn focuses on ease of use, and is mostly written in a high level language, care has been taken to maximize computational eﬃciency. In Table 1, we compare computation time for a few algorithms implemented in the major machine learning toolkits accessible attributes, The data set is quite large, but small enough for most algorithms to run. SVM. While all of the packages compared call libsvm in the background, the performance of scikit-learn can be explained by two factors. First, our bindings avoid memory copies and have up to 40% less overhead than the original libsvm Python bindings. Second, we patch

![Equation 33](assets/scikit-learn-machine-learning-in-python-89f850c1/eq-33.png)

Scikit-learn: Machine Learning in Python

libsvm to improve eﬃciency on dense data, use a smaller memory footprint, and better use memory alignment and pipelining capabilities of modern processors. This patched version also provides unique features, such as setting weights for individual samples. LARS. Iteratively reﬁning the residuals instead of recomputing them gives performance gains of 2–10 times over the reference R implementation (Hastie and Efron, 2004). Pymvpa uses this implementation via the Rpy R bindings and pays a heavy price to memory copies. Elastic Net. We benchmarked the scikit-learn coordinate descent implementations of Elastic Net. It achieves the same order of performance as the highly optimized Fortran version glmnet (Friedman et al., 2010) on medium-scale problems, but performance on very large problems is limited since we do not use the KKT conditions to deﬁne an active set. kNN. The k-nearest neighbors classiﬁer implementation constructs a ball tree (Omohundro, 1989) of the samples, but uses a more eﬃcient brute force search in large dimensions. PCA. For medium to large data sets, scikit-learn provides an implementation of a truncated PCA based on random projections (Rokhlin et al., 2009). k-means. scikit-learn’s k-means algorithm is implemented in pure Python. Its performance is limited by the fact that numpy’s array operations take multiple passes over data.

6. Conclusion

Scikit-learn exposes a wide variety of machine learning algorithms, both supervised and unsupervised, using a consistent, task-oriented interface, thus enabling easy comparison of methods for a given application. Since it relies on the scientiﬁc Python ecosystem, it can easily be integrated into applications outside the traditional range of statistical data analysis. Importantly, the algorithms, implemented in a high-level language, can be used as building blocks for approaches speciﬁc to a use case, for example, in medical imaging (Michel et al., 2011). Future work includes online learning, to scale to large data sets.

References

![Equation 34](assets/scikit-learn-machine-learning-in-python-89f850c1/eq-34.png)

Python package for predictive modeling. In NIPS, MLOSS workshop, 2008.

![Equation 35](assets/scikit-learn-machine-learning-in-python-89f850c1/eq-35.png)

`http://www.csie.ntu.edu.tw/cjlin/libsvm`, 2001.

![Equation 36](assets/scikit-learn-machine-learning-in-python-89f850c1/eq-36.png)

Engineering. IEEE/AIP, May 2007.

R.E. Fan, K.W. Chang, C.J. Hsieh, X.R. Wang, and C.J. Lin. LIBLINEAR: A library for large linear classiﬁcation. The Journal of Machine Learning Research, 9:1871–1874, 2008.

![Equation 37](assets/scikit-learn-machine-learning-in-python-89f850c1/eq-37.png)

models via coordinate descent. Journal of statistical software, 33(1):1, 2010.

I Guyon, S. R. Gunn, A. Ben-Hur, and G. Dror. Result analysis of the NIPS 2003 feature selection challenge, 2004.

Pedregosa, Varoquaux, Gramfort et al.

M. Hanke, Y.O. Halchenko, P.B. Sederberg, S.J. Hanson, J.V. Haxby, and S. Pollmann. PyMVPA: A Python toolbox for multivariate pattern analysis of fMRI data. Neuroinformatics, 7(1):37–53, 2009.

![Equation 38](assets/scikit-learn-machine-learning-in-python-89f850c1/eq-38.png)

`http://cran.r-project.org/web/packages/lars/lars.pdf`, 2004.

V. Michel, A. Gramfort, G. Varoquaux, E. Eger, C. Keribin, and B. Thirion. A supervised clustering approach for fMRI-based inference of brain states. Patt Rec, page epub ahead of print, April 2011. doi: 10.1016/j.patcog.2011.04.006.

K.J. Milmann and M. Avaizis, editors. Scientiﬁc Python, volume 11 of Computing in Science & Engineering. IEEE/AIP, March 2011.

S.M. Omohundro. Five balltree construction algorithms. ICSI Technical Report TR-89-063, 1989.

V. Rokhlin, A. Szlam, and M. Tygert. A randomized algorithm for principal component analysis. SIAM Journal on Matrix Analysis and Applications, 31(3):1100–1124, 2009.

T. Schaul, J. Bayer, D. Wierstra, Y. Sun, M. Felder, F. Sehnke, T. R¨uckstieß, and J. Schmidhuber. PyBrain. The Journal of Machine Learning Research, 11:743–746, 2010.

S. Sonnenburg, G. R¨atsch, S. Henschel, C. Widmer, J. Behr, A. Zien, F. de Bona, A. Binder, C. Gehl, and V. Franc. The SHOGUN Machine Learning Toolbox. Journal of Machine Learning Research, 11:1799–1802, 2010.

S. Van der Walt, S.C Colbert, and G. Varoquaux. The NumPy array: a structure for eﬃcient numerical computation. Computing in Science and Engineering, 11, 2011.

T. Zito, N. Wilbert, L. Wiskott, and P. Berkes. Modular toolkit for Data Processing (MDP): a Python data processing framework. Frontiers in neuroinformatics, 2, 2008.
