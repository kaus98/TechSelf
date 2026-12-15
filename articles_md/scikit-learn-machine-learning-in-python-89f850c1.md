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

arXiv:1201.0490v4  [cs.LG]  5 Jun 2018 Journal of Machine Learning Research 12 (2011) 2825-2830 Su bmitted 3/11; Revised 8/11; Published 10/11 Scikit-learn: Machine Learning in Python F abian Pedregosa fabian.pedregosa@inria.fr Ga¨ el V aroquaux gael.varoquaux@normalesup.org Alexandre Gramfort alexandre.gramfort@inria.fr Vincent Michel vincent.michel@logilab.fr Bertrand Thirion bertrand.thirion@inria.fr Parietal, INRIA Saclay Neurospin, Bˆ at 145, CEA Saclay Gif sur Yvette, France Olivier Grisel olivier.grisel@ensta.fr Nuxeo Paris, France Mathieu Blondel mblondel@ai.cs.kobe-u.ac.jp Kobe University Kobe, Japan Andreas M¨ uller andreas.mueller@columbia.edu Department of Computer Science & Data Science Institute Columbia University New York, USA Joel Nothman joel.nothman@gmail.com Sydney Informatics Hub University of Sydney, NSW, Australia Gilles Louppe g.louppe@ulg.ac.be Dept. of EE & CS University of Li` ege Li` ege, Belgium Peter Prettenhofer peter.prettenhofer@gmail.com Bauhaus-Universit¨ at Weimar Weimar, Germany Ron W eiss ronweiss@gmail.com Google Inc New York, NY, USA Vincent Dubourg vincent.dubourg@gmail.com Clermont Universit´ e, IFMA, EA 3867, LaMI Clermont-Ferrand, France Jake V anderplas vanderplas@astro.washington.edu Astronomy Department University of Washington, Box 351580 Seattle, WA, USA Alexandre Passos alexandre.tp@gmail.com IESL Lab UMass Amherst Amherst, USA c⃝2011 Fabian Pedregosa, Ga¨ el Varoquaux, Alexandre Gramfor t, Vincent Michel, Bertrand Thirion, Olivier Grisel, Mathieu Blondel et al.

Pedregosa, V aroquaux, Gramfort et al. David Cournapeau cournape@gmail.com Enthought Cambridge, UK Matthieu Brucher matthieu.brucher@gmail.com Total SA, CSTJF Pau, France Matthieu Perrot matthieu.perrot@cea.fr ´Edouard Duchesnay edouard.duchesnay@cea.fr LNAO Neurospin, Bˆ at 145, CEA Saclay Gif sur Yvette – France Editor: Mikio Braun

## Abstract

Scikit-learn is a Python module integrating a wide range of state-of-the-art ma chine learning algorithms for medium-scale supervised and unsupervised proble ms. This package focuses on bringing machine learning to non-specialists using a gener al-purpose high-level language. Emphasis is put on ease of use, performance, document ation, and API consistency. It has minimal dependencies and is distributed under the simp liﬁed BSD license, encouraging its use in both academic and commercial settings. Sour ce code, binaries, and documentation can be downloaded from http://scikit-learn.org.

Keywords: Python, supervised learning, unsupervised learning, model select ion

## 1. Introduction

The Python programming language is establishing itself as o ne of the most popular languages for scientiﬁc computing. Thanks to its high-level in teractive nature and its maturing ecosystem of scientiﬁc libraries, it is an appealing choice for algorithmic development and exploratory data analysis (Dubois, 2007; Milmann and Avaiz is, 2011). Yet, as a generalpurpose language, it is increasingly used not only in academ ic settings but also in industry.

Scikit-learn harnesses this rich environment to provide state-of-the-a rt implementations of many well known machine learning algorithms, while maint aining an easy-to-use interface tightly integrated with the Python language. This answers t he growing need for statistical data analysis by non-specialists in the software and web ind ustries, as well as in ﬁelds outside of computer-science, such as biology or physics. Scikit-learn diﬀers from other machine learning toolboxes in Python for various reasons: i) it is distributed under the BSD license ii) it incorporates compiled code for eﬃciency, unlike MDP (Zit o et al., 2008) and pybrain (Schaul et al., 2010), iii) it depends only on numpy and scipy to facilitate easy distribution, unlike pymvpa (Hanke et al., 2009) that has op tional dependencies such as R and shogun, and iv) it focuses on imperative programming, unlike pybrain which uses a data-ﬂow framework. While the package is mostly written in Python, it incorporates 2826 Scikit-learn: Machine Learning in Python the C++ libraries LibSVM (Chang and Lin, 2001) and LibLinear (Fan et al., 2008) that provide reference implementations of SVMs and generalized linear models with compatible licenses. Binary packages are available on a rich set of plat forms including Windows and any POSIX platforms. Furthermore, thanks to its liberal licens e, it has been widely distributed as part of major free software distributions such as Ubuntu, Debian, Mandriva, NetBSD and Macports and in commercial distributions such as the “Entho ught Python Distribution”.

## 2. Project Vision

Code quality. Rather than providing as many features as possible, the proj ect’s goal has been to provide solid implementations. Code quality is ensu red with unit tests—as of release 0.8, test coverage is 81%—and the use of static analysis tool s such as pyflakes and pep8.

Finally, we strive to use consistent naming for the function s and parameters used throughout a strict adherence to the Python coding guidelines and numpy style documentation. BSD licensing. Most of the Python ecosystem is licensed with non-copyleft l icenses. While such policy is beneﬁcial for adoption of these tools by comme rcial projects, it does impose some restrictions: we are unable to use some existing scient iﬁc code, such as the GSL.

Bare-bone design and API. To lower the barrier of entry, we avoid framework code and kee p the number of diﬀerent objects to a minimum, relying on numpy a rrays for data containers. Community-driven development. We base our development on collaborative tools such as git, github and public mailing lists. External contributio ns are welcome and encouraged.

Documentation. Scikit-learn provides a ∼300 page user guide including narrative documentation, class references, a tutorial, installation ins tructions, as well as more than 60 examples, some featuring real-world applications. We try t o minimize the use of machinelearning jargon, while maintaining precision with regards to the algorithms employed.

## 3. Underlying Technologies

Numpy: the base data structure used for data and model parameters. I nput data is presented as numpy arrays, thus integrating seamlessly with ot her scientiﬁc Python libraries. Numpy’s view-based memory model limits copies, even when bi nding with compiled code (Van der Walt et al., 2011). It also provides basic arithmeti c operations.

Scipy: eﬃcient algorithms for linear algebra, sparse matrix repre sentation, special functions and basic statistical functions. Scipy has bindings for many Fortran-based standard numerical packages, such as LAPACK. This is important for ease of i nstallation and portability, as providing libraries around Fortran code can prove challe nging on various platforms.

Cython: a language for combining C in Python. Cython makes it easy to r each the performance of compiled languages with Python-like syntax and hig h-level operations. It is also used to bind compiled libraries, eliminating the boilerpla te code of Python/C extensions.

## 4. Code Design

Objects speciﬁed by interface, not by inheritance. To facilitate the use of external objects with scikit-learn, inheritance is not enforced; instead, code conventions pr ovide a consistent interface. The central object is an estimator, that implements a fit method, accepting as 2827 Pedregosa, V aroquaux, Gramfort et al. scikit-learn mlpy pybrain pymvpa mdp shogun Support Vector Classiﬁcation 5.2 9.47 17.5 11.52 40.48 5.63 Lasso (LARS) 1.17 105.3 - 37.35 - - Elastic Net 0.52 73.7 - 1.44 - - k-Nearest Neighbors 0.57 1.41 - 0.56 0.58 1.36 PCA (9 components) 0.18 - - 8.93 0.47 0.33 k-Means (9 clusters) 1.34 0.79 ⋆ - 35.75 0.68 License BSD GPL BSD BSD BSD GPL -: Not implemented. ⋆: Does not converge within 1 hour.

Table 1: Time in seconds on the Madelon data set for various ma chine learning libraries exposed in Python: MLPy (Albanese et al., 2008 ), PyBrain (Schaul et al., 2010), pymvpa (Hanke et al., 2009), MDP (Zito et al., 2008) and Shogun (Sonnenburg et al., 2010). For more benchma rks see http://github.com/scikit-learn. arguments an input data array and, optionally, an array of la bels for supervised problems.

Supervised estimators, such as SVM classiﬁers, can impleme nt a predict method. Some estimators, that we call transformers, for example, PCA, implement a transform method, returning modiﬁed input data. Estimators may also provide a score method, which is an increasing evaluation of goodness of ﬁt: a log-likelihood, or a negated loss function. The other important object is the cross-validation iterator, which provides pairs of train and test indices to split input data, for example K-fold, leave one ou t, or stratiﬁed cross-validation.

Model selection. Scikit-learn can evaluate an estimator’s performance or select paramete rs using cross-validation, optionally distributing the comp utation to several cores. This is accomplished by wrapping an estimator in a GridSearchCV object, where the “CV” stands for “cross-validated”. During the call to fit, it selects the parameters on a speciﬁed parameter grid, maximizing a score (the score method of the underlying estimator). predict, score, or transform are then delegated to the tuned estimator. This object can th erefore be used transparently as any other estimator. Cross validation can be made more eﬃcient for certain estimators by exploiting speciﬁc properties, such as warm r estarts or regularization paths (Friedman et al., 2010). This is supported through special o bjects, such as the LassoCV.

Finally, a Pipeline object can combine several transformers and an estimator to create a combined estimator to, for example, apply dimension reduc tion before ﬁtting. It behaves as a standard estimator, and GridSearchCV therefore tune the parameters of all steps. 5. High-level yet Eﬃcient: Some Trade Oﬀs While scikit-learn focuses on ease of use, and is mostly written in a high level la nguage, care has been taken to maximize computational eﬃciency. In Table 1, we compare computation time for a few algorithms implemented in the major machine le arning toolkits accessible in Python. We use the Madelon data set (Guyon et al., 2004), 44 00 instances and 500 attributes, The data set is quite large, but small enough for most algorithms to run.

SVM. While all of the packages compared call libsvm in the backgro und, the performance of scikit-learn can be explained by two factors. First, our bindings avoid me mory copies and have up to 40% less overhead than the original libsvm Python b indings. Second, we patch 2828 Scikit-learn: Machine Learning in Python libsvm to improve eﬃciency on dense data, use a smaller memor y footprint, and better use memory alignment and pipelining capabilities of modern pro cessors. This patched version also provides unique features, such as setting weights for i ndividual samples.

LARS. Iteratively reﬁning the residuals instead of recomputing t hem gives performance gains of 2–10 times over the reference R implementation (Has tie and Efron, 2004). Pymvpa uses this implementation via the Rpy R bindings and pays a hea vy price to memory copies.

Elastic Net. We benchmarked the scikit-learn coordinate descent implementations of Elastic Net. It achieves the same order of performance as the highly o ptimized Fortran version glmnet (Friedman et al., 2010) on medium-scale problems, but perfo rmance on very large problems is limited since we do not use the KKT conditions to d eﬁne an active set. kNN. The k-nearest neighbors classiﬁer implementation constru cts a ball tree (Omohundro, 1989) of the samples, but uses a more eﬃcient brute force sear ch in large dimensions.

PCA. For medium to large data sets, scikit-learn provides an implementation of a truncated PCA based on random projections (Rokhlin et al., 2009). k-means. scikit-learn ’s k-means algorithm is implemented in pure Python. Its perf ormance is limited by the fact that numpy’s array operations take mul tiple passes over data.

## 6. Conclusion

Scikit-learn exposes a wide variety of machine learning algorithms, both supervised and unsupervised, using a consistent, task-oriented interfac e, thus enabling easy comparison of methods for a given application. Since it relies on the sci entiﬁc Python ecosystem, it can easily be integrated into applications outside the trad itional range of statistical data analysis. Importantly, the algorithms, implemented in a hi gh-level language, can be used as building blocks for approaches speciﬁc to a use case, for e xample, in medical imaging (Michel et al., 2011). Future work includes online learning, to scale to large data sets.

## References

D. Albanese, G. Merler, S.and Jurman, and R. Visintainer. ML Py: high-performance Python package for predictive modeling. In NIPS, MLOSS workshop , 2008. C.C. Chang and C.J. Lin. LIBSVM: a library for support vector machines. http://www.csie.ntu.edu.tw/cjlin/libsvm, 2001.

P.F. Dubois, editor. Python: batteries included , volume 9 of Computing in Science & Engineering. IEEE/AIP, May 2007. R.E. Fan, K.W. Chang, C.J. Hsieh, X.R. Wang, and C.J. Lin. LIB LINEAR: A library for large linear classiﬁcation. The Journal of Machine Learning Research , 9:1871–1874, 2008.

J. Friedman, T. Hastie, and R. Tibshirani. Regularization p aths for generalized linear models via coordinate descent. Journal of statistical software , 33(1):1, 2010. I Guyon, S. R. Gunn, A. Ben-Hur, and G. Dror. Result analysis o f the NIPS 2003 feature selection challenge, 2004. 2829 Pedregosa, V aroquaux, Gramfort et al.

M. Hanke, Y.O. Halchenko, P.B. Sederberg, S.J. Hanson, J.V. Haxby, and S. Pollmann. PyMVPA: A Python toolbox for multivariate pattern analysis of fMRI data. Neuroinformatics, 7(1):37–53, 2009. T. Hastie and B. Efron. Least Angle Regression, Lasso and For ward Stagewise. http://cran.r-project.org/web/packages/lars/lars.pd f, 2004.

V. Michel, A. Gramfort, G. Varoquaux, E. Eger, C. Keribin, an d B. Thirion. A supervised clustering approach for fMRI-based inference of brain stat es. Patt Rec, page epub ahead of print, April 2011. doi: 10.1016/j.patcog.2011.04.006.

K.J. Milmann and M. Avaizis, editors. Scientiﬁc Python, volume 11 of Computing in Science & Engineering . IEEE/AIP, March 2011. S.M. Omohundro. Five balltree construction algorithms. IC SI Technical Report TR-89-063, 1989.

V. Rokhlin, A. Szlam, and M. Tygert. A randomized algorithm f or principal component analysis. SIAM Journal on Matrix Analysis and Applications , 31(3):1100–1124, 2009. T. Schaul, J. Bayer, D. Wierstra, Y. Sun, M. Felder, F. Sehnke , T. R¨ uckstieß, and J. Schmidhuber. PyBrain. The Journal of Machine Learning Research , 11:743–746, 2010.

S. Sonnenburg, G. R¨ atsch, S. Henschel, C. Widmer, J. Behr, A. Zien, F. de Bona, A. Binder, C. Gehl, and V. Franc. The SHOGUN Machine Learning Toolbox. Journal of Machine Learning Research, 11:1799–1802, 2010.

S. Van der Walt, S.C Colbert, and G. Varoquaux. The NumPy arra y: a structure for eﬃcient numerical computation. Computing in Science and Engineering , 11, 2011. T. Zito, N. Wilbert, L. Wiskott, and P. Berkes. Modular toolk it for Data Processing (MDP): a Python data processing framework. Frontiers in neuroinformatics , 2, 2008. 2830
