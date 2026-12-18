---
title: "Dropout: A Simple Way to Prevent Neural Networks from Overfitting"
source: "Data Science Research Papers"
source_id: "data-science-papers"
category: "paper"
url: "https://jmlr.org/papers/volume15/srivastava14a/srivastava14a.pdf"
author: ""
published: "2014"
fetched_at: "2026-12-15T09:12:06+00:00"
tags: []
---

# Dropout: A Simple Way to Prevent Neural Networks from Overfitting

_Original: https://jmlr.org/papers/volume15/srivastava14a/srivastava14a.pdf_

![Equation 1](assets/dropout-a-simple-way-to-prevent-neural-networks-from-overfitting-39d3feb8/eq-01.png)

Dropout: A Simple Way to Prevent Neural Networks from Overﬁtting

![Equation 2](assets/dropout-a-simple-way-to-prevent-neural-networks-from-overfitting-39d3feb8/eq-02.png)

Department of Computer Science University of Toronto 10 Kings College Road, Rm 3302 Toronto, Ontario, M5S 3G4, Canada.

Editor: Yoshua Bengio

Abstract

Deep neural nets with a large number of parameters are very powerful machine learning systems. However, overﬁtting is a serious problem in such networks. Large networks are also slow to use, making it diﬃcult to deal with overﬁtting by combining the predictions of many diﬀerent large neural nets at test time. Dropout is a technique for addressing this problem. it is easy to approximate the eﬀect of averaging the predictions of all these thinned networks

![Equation 3](assets/dropout-a-simple-way-to-prevent-neural-networks-from-overfitting-39d3feb8/eq-03.png)

![Equation 4](assets/dropout-a-simple-way-to-prevent-neural-networks-from-overfitting-39d3feb8/eq-04.png)

![Equation 5](assets/dropout-a-simple-way-to-prevent-neural-networks-from-overfitting-39d3feb8/eq-05.png)

1. Introduction

Deep neural networks contain multiple non-linear hidden layers and this makes them very expressive models that can learn very complicated relationships between their inputs and will be the result of sampling noise, so they will exist in the training set but not in real test data even if it is drawn from the same distribution. This leads to overﬁtting and many methods have been developed for reducing it. These include stopping the training as soon as performance on a validation set starts to get worse, introducing weight penalties of various kinds such as L1 and L2 regularization and soft weight sharing (Nowlan and Hinton, 1992). With unlimited computation, the best way to “regularize” a ﬁxed-sized model is to average the predictions of all possible settings of the parameters, weighting each setting by

![Equation 6](assets/dropout-a-simple-way-to-prevent-neural-networks-from-overfitting-39d3feb8/eq-06.png)

c⃝2014 Nitish Srivastava, Geoﬀrey Hinton, Alex Krizhevsky, Ilya Sutskever and Ruslan Salakhutdinov.

![Figure 1](assets/dropout-a-simple-way-to-prevent-neural-networks-from-overfitting-39d3feb8/figure-01.png)

*Figure 1: Dropout Neural Net Model. Left: A standard neural net with 2 hidden layers. Right:*

![Equation 7](assets/dropout-a-simple-way-to-prevent-neural-networks-from-overfitting-39d3feb8/eq-07.png)

its posterior probability given the training data. This can sometimes be approximated quite well for simple or small models (Xiong et al., 2011; Salakhutdinov and Mnih, 2008), but we would like to approach the performance of the Bayesian gold standard using considerably less computation. We propose to do this by approximating an equally weighted geometric mean of the predictions of an exponential number of learned models that share parameters.

Model combination nearly always improves the performance of machine learning methods. With large neural networks, however, the obvious idea of averaging the outputs of many separately trained nets is prohibitively expensive. Combining several models is most helpful when the individual models are diﬀerent from each other and in order to make neural net models diﬀerent, they should either have diﬀerent architectures or be trained on diﬀerent data. Training many diﬀerent architectures is hard because ﬁnding optimal hyperparameters for each architecture is a daunting task and training each large network requires a lot of computation. Moreover, large networks normally require large amounts of training data and there may not be enough data available to train diﬀerent networks on diﬀerent subsets of the data. Even if one was able to train many diﬀerent large networks, using them all at test time is infeasible in applications where it is important to respond quickly.

Dropout is a technique that addresses both these issues. It prevents overﬁtting and provides a way of approximately combining exponentially many diﬀerent neural network visible) in a neural network. By dropping a unit out, we mean temporarily removing it from the network, along with all its incoming and outgoing connections, as shown in Figure 1. The choice of which units to drop is random. In the simplest case, each unit is retained with a ﬁxed probability p independent of other units, where p can be chosen using a validation set or can simply be set at 0.5, which seems to be close to optimal for a wide range of networks and tasks. For the input units, however, the optimal probability of retention is usually closer to 1 than to 0.5.

![Equation 8](assets/dropout-a-simple-way-to-prevent-neural-networks-from-overfitting-39d3feb8/eq-08.png)

![Figure 2](assets/dropout-a-simple-way-to-prevent-neural-networks-from-overfitting-39d3feb8/figure-02.png)

*Figure 2: Left: A unit at training time that is present with probability p and is connected to units*

![Equation 9](assets/dropout-a-simple-way-to-prevent-neural-networks-from-overfitting-39d3feb8/eq-09.png)

Applying dropout to a neural network amounts to sampling a “thinned” network from it. The thinned network consists of all the units that survived dropout (Figure 1b). A neural net with n units, can be seen as a collection of 2npossible thinned neural networks. These networks all share weights so that the total number of parameters is still O(n2), or less. For each presentation of each training case, a new thinned network is sampled and trained. So training a neural network with dropout can be seen as training a collection of 2n

thinned networks with extensive weight sharing, where each thinned network gets trained very rarely, if at all. At test time, it is not feasible to explicitly average the predictions from exponentially many thinned models. However, a very simple approximate averaging method works well in practice. The idea is to use a single neural net at test time without dropout. The weights of this network are scaled-down versions of the trained weights. If a unit is retained with probability p during training, the outgoing weights of that unit are multiplied by p at test time as shown in Figure 2. This ensures that for any hidden unit the expected output (under a single neural network to be used at test time. We found that training a network with dropout and using this approximate averaging method at test time leads to signiﬁcantly lower generalization error on a wide variety of classiﬁcation problems compared to training with other regularization methods. The idea of dropout is not limited to feed-forward neural nets. It can be more generally the dropout Restricted Boltzmann Machine model and compare it to standard Restricted Boltzmann Machines (RBM). Our experiments show that dropout RBMs are better than standard RBMs in certain respects. This paper is structured as follows. Section 2 describes the motivation for this idea. Section 3 describes relevant previous work. Section 4 formally describes the dropout model. Section 5 gives an algorithm for training dropout networks. In Section 6, we present our experimental results where we apply dropout to problems in diﬀerent domains and compare it with other forms of regularization and model combination. Section 7 analyzes the eﬀect of dropout on diﬀerent properties of a neural network and describes how dropout interacts with the network’s hyperparameters. Section 8 describes the Dropout RBM model. In Section 9 we explore the idea of marginalizing dropout. In Appendix A we present a practical guide

![Equation 10](assets/dropout-a-simple-way-to-prevent-neural-networks-from-overfitting-39d3feb8/eq-10.png)

![Equation 11](assets/dropout-a-simple-way-to-prevent-neural-networks-from-overfitting-39d3feb8/eq-11.png)

for training dropout nets. This includes a detailed analysis of the practical considerations involved in choosing hyperparameters when training dropout networks.

2. Motivation

A motivation for dropout comes from a theory of the role of sex in evolution (Livnat et al., 2010). Sexual reproduction involves taking half the genes of one parent and half of the other, adding a very small amount of random mutation, and combining them to produce an oﬀspring. The asexual alternative is to create an oﬀspring with a slightly mutated copy of the parent’s genes. It seems plausible that asexual reproduction should be a better way to optimize individual ﬁtness because a good set of genes that have come to work well together can be passed on directly to the oﬀspring. On the other hand, sexual reproduction is likely to break up these co-adapted sets of genes, especially if these sets are large and, intuitively, this should decrease the ﬁtness of organisms that have already evolved complicated coadaptations. However, sexual reproduction is the way most advanced organisms evolved. One possible explanation for the superiority of sexual reproduction is that, over the long term, the criterion for natural selection may not be individual ﬁtness but rather mix-ability of genes. The ability of a set of genes to be able to work well with another random set of genes makes them more robust. Since a gene cannot rely on a large set of partners to be present at all times, it must learn to do something useful on its own or in collaboration with a small number of other genes. According to this theory, the role of sexual reproduction is not just to allow useful new genes to spread throughout the population, but also to facilitate this process by reducing complex co-adaptations that would reduce the chance of a new gene improving the ﬁtness of an individual. Similarly, each hidden unit in a neural network trained with dropout must learn to work with a randomly chosen sample of other units. This should make each hidden unit more robust and drive it towards creating useful features on its own without relying on other hidden units to correct its mistakes. However, the hidden units within a layer will still learn to do diﬀerent things from each other. One might imagine that the net would become robust against dropout by making many copies of each hidden unit, but this is a poor solution for exactly the same reason as replica codes are a poor way to deal with a noisy channel. A closely related, but slightly diﬀerent motivation for dropout comes from thinking better way to create havoc than one big conspiracy that requires ﬁfty people to all play their parts correctly. If conditions do not change and there is plenty of time for rehearsal, a big conspiracy can work well, but with non-stationary conditions, the smaller the conspiracy the greater its chance of still working. Complex co-adaptations can be trained to work well on a training set, but on novel test data they are far more likely to fail than multiple simpler co-adaptations that achieve the same thing.

![Equation 12](assets/dropout-a-simple-way-to-prevent-neural-networks-from-overfitting-39d3feb8/eq-12.png)

3. Related Work

Dropout can be interpreted as a way of regularizing a neural network by adding noise to its hidden units. The idea of adding noise to the states of units has previously been used in the context of Denoising Autoencoders (DAEs) by Vincent et al. (2008, 2010) where noise

is added to the input units of an autoencoder and the network is trained to reconstruct the noise-free input. Our work extends this idea by showing that dropout can be eﬀectively applied in the hidden layers as well and that it can be interpreted as a form of model learning but can also be extended to supervised learning problems. In fact, our method can be applied to other neuron-based architectures, for example, Boltzmann Machines. While 5% noise typically works best for DAEs, we found that our weight scaling procedure applied at test time enables us to use much higher noise levels. Dropping out 20% of the input units and 50% of the hidden units was often found to be optimal. Since dropout can be seen as a stochastic regularization technique, it is natural to consider its deterministic counterpart which is obtained by marginalizing out the noise. In this paper, we show that, in simple cases, dropout can be analytically marginalized out also explored deterministic regularizers corresponding to diﬀerent exponential-family noise distributions, including dropout (which they refer to as “blankout noise”). However, they apply noise to the inputs and only explore models with no hidden layers. Wang and Manning (2013) proposed a method for speeding up dropout by marginalizing dropout noise. Chen et al. (2012) explored marginalization in the context of denoising autoencoders. In dropout, we minimize the loss function stochastically under a noise distribution. This can be seen as minimizing an expected loss function. Previous work of Globerson and Roweis (2006); Dekel et al. (2010) explored an alternate setting where the loss is minimized when an adversary gets to pick which units to drop. Here, instead of a noise distribution, the maximum number of units that can be dropped is ﬁxed. However, this work also does not explore models with hidden units.

![Equation 13](assets/dropout-a-simple-way-to-prevent-neural-networks-from-overfitting-39d3feb8/eq-13.png)

![Equation 14](assets/dropout-a-simple-way-to-prevent-neural-networks-from-overfitting-39d3feb8/eq-14.png)

4. Model Description

This section describes the dropout neural network model. Consider a neural network with L hidden layers. Let l ∈{1, . . . , L} index the hidden layers of the network. Let z(l)denote the vector of inputs into layer l, y(l)denote the vector of outputs from layer l (y(0)= x is the input). W(l)and b(l)are the weights and biases at layer l. The feed-forward operation of a standard neural network (Figure 3a) can be described as (for l ∈{0, . . . , L −1} and any hidden unit i)

![Equation 15](assets/dropout-a-simple-way-to-prevent-neural-networks-from-overfitting-39d3feb8/eq-15.png)

![Equation 16](assets/dropout-a-simple-way-to-prevent-neural-networks-from-overfitting-39d3feb8/eq-16.png)

With dropout, the feed-forward operation becomes (Figure 3b)

![Equation 17](assets/dropout-a-simple-way-to-prevent-neural-networks-from-overfitting-39d3feb8/eq-17.png)

![Equation 18](assets/dropout-a-simple-way-to-prevent-neural-networks-from-overfitting-39d3feb8/eq-18.png)

![Figure 3](assets/dropout-a-simple-way-to-prevent-neural-networks-from-overfitting-39d3feb8/figure-03.png)

+1

y(l

y(l

![Equation 19](assets/dropout-a-simple-way-to-prevent-neural-networks-from-overfitting-39d3feb8/eq-19.png)

*Figure 3: Comparison of the basic operations of a standard and dropout network.*

Here ∗denotes an element-wise product. For any layer l, r(l)is a vector of independent process is applied at each layer. This amounts to sampling a sub-network from a larger

![Equation 20](assets/dropout-a-simple-way-to-prevent-neural-networks-from-overfitting-39d3feb8/eq-20.png)

![Equation 21](assets/dropout-a-simple-way-to-prevent-neural-networks-from-overfitting-39d3feb8/eq-21.png)

5. Learning Dropout Nets

This section describes a procedure for training dropout neural nets.

![Equation 22](assets/dropout-a-simple-way-to-prevent-neural-networks-from-overfitting-39d3feb8/eq-22.png)

lar to standard neural nets. The only diﬀerence is that for each training case in a mini-batch, we sample a thinned network by dropping out units. Forward and backpropagation for that training case are done only on this thinned network. The gradients for each parameter are averaged over the training cases in each mini-batch. Any training case which does not use a parameter contributes a gradient of zero for that parameter. Many methods have been used to improve stochastic gradient descent such as momentum, annealed learning rates and L2 weight decay. Those were found to be useful for dropout neural networks as well. One particular form of regularization was found to be especially useful for dropout— constraining the norm of the incoming weight vector at each hidden unit to be upper bounded by a ﬁxed constant c. In other words, if w represents the vector of weights incident radius c, whenever w went out of it. This is also called max-norm regularization since it implies that the maximum value that the norm of any weight can take is c. The constant

![Equation 23](assets/dropout-a-simple-way-to-prevent-neural-networks-from-overfitting-39d3feb8/eq-23.png)

![Equation 24](assets/dropout-a-simple-way-to-prevent-neural-networks-from-overfitting-39d3feb8/eq-24.png)

regularization has been previously used in the context of collaborative ﬁltering (Srebro and training of deep neural nets, even when no dropout is used. Although dropout alone gives signiﬁcant improvements, using dropout along with maxnorm regularization, large decaying learning rates and high momentum provides a signiﬁcant boost over just using dropout. A possible justiﬁcation is that constraining weight vectors to lie inside a ball of ﬁxed radius makes it possible to use a huge learning rate without the possibility of weights blowing up. The noise provided by dropout then allows the optimization process to explore diﬀerent regions of the weight space that would have otherwise been diﬃcult to reach. As the learning rate decays, the optimization takes shorter steps, thereby doing less exploration and eventually settles into a minimum.

![Equation 25](assets/dropout-a-simple-way-to-prevent-neural-networks-from-overfitting-39d3feb8/eq-25.png)

5.2 Unsupervised Pretraining

Neural networks can be pretrained using stacks of RBMs (Hinton and Salakhutdinov, 2006), autoencoders (Vincent et al., 2010) or Deep Boltzmann Machines (Salakhutdinov and Hinton, 2009). Pretraining is an eﬀective way of making use of unlabeled data. Pretraining followed by ﬁnetuning with backpropagation has been shown to give signiﬁcant performance boosts over ﬁnetuning from random initializations in certain cases. Dropout can be applied to ﬁnetune nets that have been pretrained using these techniques. The pretraining procedure stays the same. The weights obtained from pretraining should be scaled up by a factor of 1/p. This makes sure that for each unit, the expected output from it under random dropout will be the same as the output during pretraining. We were initially concerned that the stochastic nature of dropout might wipe out the information in the pretrained weights. This did happen when the learning rates used during ﬁnetuning were comparable to the best learning rates for randomly initialized nets. However, when the learning rates were chosen to be smaller, the information in the pretrained weights seemed to be retained and we were able to get improvements in terms of the ﬁnal generalization error compared to not using dropout when ﬁnetuning.

6. Experimental Results

We trained dropout neural networks for classiﬁcation problems on data sets in diﬀerent domains. We found that dropout improved generalization performance on all data sets compared to neural networks that did not use dropout. Table 1 gives a brief description of the data sets. The data sets are

- MNIST : A standard toy data set of handwritten digits.

- TIMIT : A standard speech benchmark for clean speech recognition.

- CIFAR-10 and CIFAR-100 : Tiny natural images (Krizhevsky, 2009).

- Street View House Numbers data set (SVHN) : Images of house numbers collected by Google Street View (Netzer et al., 2011).

- ImageNet : A large collection of natural images.

- Reuters-RCV1 : A collection of Reuters newswire articles.

- Alternative Splicing data set: RNA features for predicting alternative gene splicing (Xiong et al., 2011).

We chose a diverse set of data sets to demonstrate that dropout is a general technique for improving neural nets and is not speciﬁc to any particular application domain. In this section, we present some key results that show the eﬀectiveness of dropout. A more detailed description of all the experiments and data sets is provided in Appendix B.

![Table 1](assets/dropout-a-simple-way-to-prevent-neural-networks-from-overfitting-39d3feb8/table-01.png)

![Equation 26](assets/dropout-a-simple-way-to-prevent-neural-networks-from-overfitting-39d3feb8/eq-26.png)

![Equation 27](assets/dropout-a-simple-way-to-prevent-neural-networks-from-overfitting-39d3feb8/eq-27.png)

*Table 1: Overview of the data sets used in this paper.*

6.1 Results on Image Data Sets

We used ﬁve image data sets to evaluate dropout—MNIST, SVHN, CIFAR-10, CIFAR-100 and ImageNet. These data sets include diﬀerent image types and training set sizes. Models

![Table 2](assets/dropout-a-simple-way-to-prevent-neural-networks-from-overfitting-39d3feb8/table-02.png)

![Equation 28](assets/dropout-a-simple-way-to-prevent-neural-networks-from-overfitting-39d3feb8/eq-28.png)

1.60 1.40 1.35 1.25 1.06 1.04 1.01 0.95

![Equation 29](assets/dropout-a-simple-way-to-prevent-neural-networks-from-overfitting-39d3feb8/eq-29.png)

1.18 0.96 0.92 0.79

![Equation 30](assets/dropout-a-simple-way-to-prevent-neural-networks-from-overfitting-39d3feb8/eq-30.png)

to classify the images into 10 digit classes. Table 2 compares the performance of dropout with other techniques. The best performing neural networks for the permutation invariant

setting that do not use dropout or unsupervised pretraining achieve an error of about 1.60% (Simard et al., 2003). With dropout the error reduces to 1.35%. Replacing logistic units with rectiﬁed linear units (ReLUs) (Jarrett et al., 2009) further reduces the error to 1.25%. Adding max-norm regularization again reduces it to 1.06%. Increasing the size of the network leads to better results. A neural net with 2 layers and 8192 units per layer gets down to 0.95% error. Note that this network has more than 65 million parameters and is being trained on a data set of size 60,000. Training a network of this size to give good generalization error is very hard with standard regularization methods and early stopping. Dropout, on the other hand, prevents overﬁtting, even in this case. It does not even need early stopping. Goodfellow et al. (2013) showed that results can be further improved to Dropout nets pretrained with stacks of RBMs and Deep Boltzmann Machines also give improvements as shown in Table 2. DBM—pretrained dropout nets achieve a test error of 0.79% which is the best performance ever reported for the permutation invariant setting. We note that it possible to obtain better results by using 2-D spatial information and augmenting the training set with distorted versions of images from the standard training set. We demonstrate the eﬀectiveness of dropout in that setting on more interesting data sets.

![Equation 31](assets/dropout-a-simple-way-to-prevent-neural-networks-from-overfitting-39d3feb8/eq-31.png)

![Equation 32](assets/dropout-a-simple-way-to-prevent-neural-networks-from-overfitting-39d3feb8/eq-32.png)

![Equation 33](assets/dropout-a-simple-way-to-prevent-neural-networks-from-overfitting-39d3feb8/eq-33.png)

![Equation 34](assets/dropout-a-simple-way-to-prevent-neural-networks-from-overfitting-39d3feb8/eq-34.png)

done with networks of many diﬀerent architectures keeping all hyperparameters, inerror rates obtained for these diﬀerent arsame architectures trained with and without dropout have drastically diﬀerent test errors as seen as by the two separate clusters of trajectories. Dropout gives a huge improvement across all architectures, without using hyperparameters that were tuned speciﬁcally for each architecture.

![Equation 35](assets/dropout-a-simple-way-to-prevent-neural-networks-from-overfitting-39d3feb8/eq-35.png)

![Equation 36](assets/dropout-a-simple-way-to-prevent-neural-networks-from-overfitting-39d3feb8/eq-36.png)

![Figure 4](assets/dropout-a-simple-way-to-prevent-neural-networks-from-overfitting-39d3feb8/figure-04.png)

![Equation 37](assets/dropout-a-simple-way-to-prevent-neural-networks-from-overfitting-39d3feb8/eq-37.png)

Data Set (Netzer et al., 2011) consists of color images of house numbers collected by Google Street View. Figure 5a shows some examples of images from this data set. The part of the data set that we use in our experiments consists of 32 × 32 color images roughly centered on a digit in a house number. The task is to identify that digit. For this data set, we applied dropout to convolutional neural networks (LeCun et al., 1989). The best architecture that we found has three convolutional layers followed by 2 fully connected hidden layers. All hidden units were ReLUs. Each convolutional layer was

![Equation 38](assets/dropout-a-simple-way-to-prevent-neural-networks-from-overfitting-39d3feb8/eq-38.png)

![Equation 39](assets/dropout-a-simple-way-to-prevent-neural-networks-from-overfitting-39d3feb8/eq-39.png)

![Table 3](assets/dropout-a-simple-way-to-prevent-neural-networks-from-overfitting-39d3feb8/table-03.png)

2.0

*Table 3: Results on the Street View House Numbers data set.*

followed by a max-pooling layer. Appendix B.2 describes the architecture in more detail. Dropout was applied to all the layers of the network with the probability of retaining a hidden unit being p = (0.9, 0.75, 0.75, 0.5, 0.5, 0.5) for the diﬀerent layers of the network (going from input to convolutional layers to fully connected layers). Max-norm regularization was used for weights in both convolutional and fully connected layers. Table 3 compares the results obtained by diﬀerent methods. We ﬁnd that convolutional nets outperform other methods. The best performing convolutional nets that do not use dropout achieve an error rate of 3.95%. Adding dropout only to the fully connected layers reduces the error to 3.02%. Adding dropout to the convolutional layers as well further reduces the error to 2.55%. Even more gains can be obtained by using maxout units.

The additional gain in performance obtained by adding dropout in the convolutional layers (3.02% to 2.55%) is worth noting. One may have presumed that since the convolutional layers don’t have a lot of parameters, overﬁtting is not a problem and therefore dropout would not have much eﬀect. However, dropout in the lower layers still helps because it provides noisy inputs for the higher fully connected layers which prevents them from overﬁtting.

6.1.3 CIFAR-10 and CIFAR-100

The CIFAR-10 and CIFAR-100 data sets consist of 32 × 32 color images drawn from 10 and 100 categories respectively. Figure 5b shows some examples of images from this data set. A detailed description of the data sets, input preprocessing, network architectures and other experimental details is given in Appendix B.3. Table 4 shows the error rate obtained by diﬀerent methods on these data sets. Without any data augmentation, Snoek et al. (2012) used Bayesian hyperparameter optimization to obtained an error rate of 14.98% on CIFAR-10. Using dropout in the fully connected layers reduces that to 14.32% and adding dropout in every layer further reduces the error to 12.61%. Goodfellow et al. (2013) showed that the error is further reduced to 11.68% by replacing ReLU units with maxout units. On CIFAR-100, dropout reduces the error from 43.48% to 37.20% which is a huge improvement. No data augmentation was used for either data set (apart from the input dropout).

![Figure 5](assets/dropout-a-simple-way-to-prevent-neural-networks-from-overfitting-39d3feb8/figure-05.png)

*Figure 5: Samples from image data sets. Each row corresponds to a diﬀerent category.*

![Equation 40](assets/dropout-a-simple-way-to-prevent-neural-networks-from-overfitting-39d3feb8/eq-40.png)

![Equation 41](assets/dropout-a-simple-way-to-prevent-neural-networks-from-overfitting-39d3feb8/eq-41.png)

![Table 4](assets/dropout-a-simple-way-to-prevent-neural-networks-from-overfitting-39d3feb8/table-04.png)

*Table 4: Error rates on CIFAR-10 and CIFAR-100.*

6.1.4 ImageNet

ImageNet is a data set of over 15 million labeled high-resolution images belonging to roughly 22,000 categories. Starting in 2010, as part of the Pascal Visual Object Challenge, an annual competition called the ImageNet Large-Scale Visual Recognition Challenge (ILSVRC) has been held. A subset of ImageNet with roughly 1000 images in each of 1000 categories is used in this challenge. Since the number of categories is rather large, it is conventional to report two error rates: top-1 and top-5, where the top-5 error rate is the fraction of test images for which the correct label is not among the ﬁve labels considered most probable by the model. Figure 6 shows some predictions made by our model on a few test images.

ILSVRC-2010 is the only version of ILSVRC for which the test set labels are available, so most of our experiments were performed on this data set. Table 5 compares the performance of diﬀerent methods. Convolutional nets with dropout outperform other methods by a large margin. The architecture and implementation details are described in detail in Krizhevsky et al. (2012).

*Figure 6: Some ImageNet test cases with the 4 most probable labels as predicted by our model. The length of the horizontal bars is proportional to the probability assigned to the labels*

![Table 5](assets/dropout-a-simple-way-to-prevent-neural-networks-from-overfitting-39d3feb8/table-05.png)

*Table 5: Results on the ILSVRC-2010 test set.*

![Equation 42](assets/dropout-a-simple-way-to-prevent-neural-networks-from-overfitting-39d3feb8/eq-42.png)

![Equation 43](assets/dropout-a-simple-way-to-prevent-neural-networks-from-overfitting-39d3feb8/eq-43.png)

![Table 6](assets/dropout-a-simple-way-to-prevent-neural-networks-from-overfitting-39d3feb8/table-06.png)

![Equation 44](assets/dropout-a-simple-way-to-prevent-neural-networks-from-overfitting-39d3feb8/eq-44.png)

![Equation 45](assets/dropout-a-simple-way-to-prevent-neural-networks-from-overfitting-39d3feb8/eq-45.png)

![Equation 46](assets/dropout-a-simple-way-to-prevent-neural-networks-from-overfitting-39d3feb8/eq-46.png)

![Equation 47](assets/dropout-a-simple-way-to-prevent-neural-networks-from-overfitting-39d3feb8/eq-47.png)

![Equation 48](assets/dropout-a-simple-way-to-prevent-neural-networks-from-overfitting-39d3feb8/eq-48.png)

*Table 6: Results on the ILSVRC-2012 validation/test set. Our model based on convolutional nets and dropout won the ILSVRC-2012 competition. Since the labels for the test set are not available, we report our results on the test set for the ﬁnal submission and include the validation set results for diﬀerent variations of our model. Table 6 shows the results from the competition. While the best methods based on standard vision features achieve a top-5 error rate of about 26%, convolutional nets with dropout achieve a test error of about 16% which is a staggering diﬀerence. Figure 6 shows some examples of predictions made by our model. We can see that the model makes very reasonable predictions, even when its best guess is not correct.*

6.2 Results on TIMIT

Next, we applied dropout to a speech recognition task. We use the TIMIT data set which consists of recordings from 680 speakers covering 8 major dialects of American English neural networks were trained on windows of 21 log-ﬁlter bank frames to predict the label describes the data preprocessing and training details. Table 7 compares dropout neural

![Equation 49](assets/dropout-a-simple-way-to-prevent-neural-networks-from-overfitting-39d3feb8/eq-49.png)

![Equation 50](assets/dropout-a-simple-way-to-prevent-neural-networks-from-overfitting-39d3feb8/eq-50.png)

nets with other models. A 6-layer net gives a phone error rate of 23.4%. Dropout further improves it to 21.8%. We also trained dropout nets starting from pretrained weights. A 4-layer net pretrained with a stack of RBMs get a phone error rate of 22.7%. With dropout, this reduces to 19.7%. Similarly, for an 8-layer net the error reduces from 20.5% to 19.7%.

![Equation 51](assets/dropout-a-simple-way-to-prevent-neural-networks-from-overfitting-39d3feb8/eq-51.png)

![Equation 52](assets/dropout-a-simple-way-to-prevent-neural-networks-from-overfitting-39d3feb8/eq-52.png)

![Equation 53](assets/dropout-a-simple-way-to-prevent-neural-networks-from-overfitting-39d3feb8/eq-53.png)

![Table 7](assets/dropout-a-simple-way-to-prevent-neural-networks-from-overfitting-39d3feb8/table-07.png)

*Table 7: Phone error rate on the TIMIT core test set.*

6.3 Results on a Text Data Set

To test the usefulness of dropout in the text domain, we used dropout networks to train a document classiﬁer. We used a subset of the Reuters-RCV1 data set which is a collection of over 800,000 newswire articles from Reuters. These articles cover a variety of topics. The task is to take a bag of words representation of a document and classify it into 50 disjoint topics. Appendix B.5 describes the setup in more detail. Our best neural net which did not use dropout obtained an error rate of 31.05%. Adding dropout reduced the error to 29.62%. We found that the improvement was much smaller compared to that for the vision and speech data sets.

6.4 Comparison with Bayesian Neural Networks

Dropout can be seen as a way of doing an equally-weighted averaging of exponentially many models with shared weights. On the other hand, Bayesian neural networks (Neal, 1996) are the proper way of doing model averaging over the space of neural network structures and network each model is weighted taking into account the prior and how well the model ﬁts the data, which is the more correct approach. Bayesian neural nets are extremely useful for solving problems in domains where data is scarce such as medical diagnosis, genetics, drug discovery and other computational biology applications. However, Bayesian neural nets are slow to train and diﬃcult to scale to very large network sizes. Besides, it is expensive to get predictions from many large nets at test time. On the other hand, dropout neural nets are much faster to train and use at test time. In this section, we report experiments that compare Bayesian neural nets with dropout neural nets on a small data set where Bayesian neural networks are known to perform well and obtain state-of-the-art results. The aim is to analyze how much does dropout lose compared to Bayesian neural nets. The data set that we use (Xiong et al., 2011) comes from the domain of genetics. The task is to predict the occurrence of alternative splicing based on RNA features. Alternative splicing is a signiﬁcant cause of cellular diversity in mammalian tissues. Predicting the

![Equation 54](assets/dropout-a-simple-way-to-prevent-neural-networks-from-overfitting-39d3feb8/eq-54.png)

![Equation 55](assets/dropout-a-simple-way-to-prevent-neural-networks-from-overfitting-39d3feb8/eq-55.png)

![Table 8](assets/dropout-a-simple-way-to-prevent-neural-networks-from-overfitting-39d3feb8/table-08.png)

*Table 8: Results on the Alternative Splicing Data Set.*

occurrence of alternate splicing in certain tissues under diﬀerent conditions is important for understanding many human diseases. Given the RNA features, the task is to predict the probability of three splicing related events that biologists care about. The evaluation metric is Code Quality which is a measure of the negative KL divergence between the target and the predicted probability distributions (higher is better). Appendix B.6 includes a detailed description of the data set and this performance metric. Table 8 summarizes the performance of diﬀerent models on this data set. Xiong et al. (2011) used Bayesian neural nets for this task. As expected, we found that Bayesian neural nets perform better than dropout. However, we see that dropout improves signiﬁcantly upon the performance of standard neural nets and outperforms all other methods. The challenge in this data set is to prevent overﬁtting since the size of the training set is small. One way to prevent overﬁtting is to reduce the input dimensionality using PCA. Thereafter, standard techniques such as SVMs or logistic regression can be used. However, with dropout we were able to prevent overﬁtting without the need to do dimensionality reduction. The dropout nets are very large (1000s of hidden units) compared to a few tens of units in the Bayesian network. This shows that dropout has a strong regularizing eﬀect.

6.5 Comparison with Standard Regularizers

Several regularization methods have been proposed for preventing overﬁtting in neural networks. These include L2 weight decay (more generally Tikhonov regularization (Tikhonov, 1943)), lasso (Tibshirani, 1996), KL-sparsity and max-norm regularization. Dropout can be seen as another way of regularizing neural networks. In this section we compare dropout with some of these regularization methods using the MNIST data set. The same network architecture (784-1024-1024-2048-10) with ReLUs was trained using stochastic gradient descent with diﬀerent regularizations. Table 9 shows the results. The values of diﬀerent hyperparameters associated with each kind of regularization (decay constants, target sparsity, dropout rate, max-norm upper bound) were obtained using a validation set. We found that dropout combined with max-norm regularization gives the lowest generalization error.

7. Salient Features

The experiments described in the previous section provide strong evidence that dropout is a useful technique for improving neural networks. In this section, we closely examine how dropout aﬀects a neural network. We analyze the eﬀect of dropout on the quality of features produced. We see how dropout aﬀects the sparsity of hidden unit activations. We

![Equation 56](assets/dropout-a-simple-way-to-prevent-neural-networks-from-overfitting-39d3feb8/eq-56.png)

![Equation 57](assets/dropout-a-simple-way-to-prevent-neural-networks-from-overfitting-39d3feb8/eq-57.png)

![Table 9](assets/dropout-a-simple-way-to-prevent-neural-networks-from-overfitting-39d3feb8/table-09.png)

*Table 9: Comparison of diﬀerent regularization methods on MNIST.*

also see how the advantages obtained from dropout vary with the probability of retaining units, size of the network and the size of the training set. These observations give some insight into why dropout works so well.

7.1 Eﬀect on Features

![Figure 7](assets/dropout-a-simple-way-to-prevent-neural-networks-from-overfitting-39d3feb8/figure-06.png)

![Equation 58](assets/dropout-a-simple-way-to-prevent-neural-networks-from-overfitting-39d3feb8/eq-58.png)

In a standard neural network, the derivative received by each parameter tells it how it should change so the ﬁnal loss function is reduced, given what all other units are doing. Therefore, units may change in a way that they ﬁx up the mistakes of the other units. This may lead to complex co-adaptations. This in turn leads to overﬁtting because these co-adaptations do not generalize to unseen data. We hypothesize that for each hidden unit, dropout prevents co-adaptation by making the presence of other hidden units unreliable. Therefore, a hidden unit cannot rely on other speciﬁc units to correct its mistakes. It must perform well in a wide variety of diﬀerent contexts provided by the other hidden units. To observe this eﬀect directly, we look at the ﬁrst level features learned by neural networks trained on visual tasks with and without dropout.

Figure 7a shows features learned by an autoencoder on MNIST with a single hidden layer of 256 rectiﬁed linear units without dropout. Figure 7b shows the features learned by toencoders had similar test reconstruction errors. However, it is apparent that the features shown in Figure 7a have co-adapted in order to produce good reconstructions. Each hidden unit on its own does not seem to be detecting a meaningful feature. On the other hand, in Figure 7b, the hidden units seem to detect edges, strokes and spots in diﬀerent parts of the image. This shows that dropout does break up co-adaptations, which is probably the main reason why it leads to lower generalization errors.

![Equation 59](assets/dropout-a-simple-way-to-prevent-neural-networks-from-overfitting-39d3feb8/eq-59.png)

7.2 Eﬀect on Sparsity

![Figure 8](assets/dropout-a-simple-way-to-prevent-neural-networks-from-overfitting-39d3feb8/figure-07.png)

*Figure 8: Eﬀect of dropout on sparsity. ReLUs were used for both models. Left: The histogram*

![Equation 60](assets/dropout-a-simple-way-to-prevent-neural-networks-from-overfitting-39d3feb8/eq-60.png)

We found that as a side-eﬀect of doing dropout, the activations of the hidden units become sparse, even when no sparsity inducing regularizers are present. Thus, dropout automatically leads to sparse representations. To observe this eﬀect, we take the autoencoders trained in the previous section and look at the sparsity of hidden unit activations on a random mini-batch taken from the test set. Figure 8a and Figure 8b compare the sparsity for the two models. In a good sparse model, there should only be a few highly activated units for any data case. Moreover, the average activation of any unit across data cases should be low. To assess both of these qualities, we plot two histograms for each model. For each model, the histogram on the left shows the distribution of mean activations of hidden units across the minibatch. The histogram on the right shows the distribution of activations of the hidden units. Comparing the histograms of activations we can see that fewer hidden units have high activations in Figure 8b compared to Figure 8a, as seen by the signiﬁcant mass away from

zero for the net that does not use dropout. The mean activations are also smaller for the dropout net. The overall mean activation of hidden units is close to 2.0 for the autoencoder without dropout but drops to around 0.7 when dropout is used.

7.3 Eﬀect of Dropout Rate

Dropout has a tunable hyperparameter p (the probability of retaining a unit in the network). In this section, we explore the eﬀect of varying this hyperparameter. The comparison is done in two situations.

1. The number of hidden units is held constant.

2. The number of hidden units is changed so that the expected number of hidden units that will be retained after dropout is held constant.

In the ﬁrst case, we train the same network architecture with diﬀerent amounts of dropout. We use a 784-2048-2048-2048-10 architecture. No input dropout was used. Figure 9a shows the test error obtained as a function of p. If the architecture is held constant, having a small p means very few units will turn on during training. It can be seen that this has led to underﬁtting since the training error is also high. We see that as p increases, the error goes down. It becomes ﬂat when 0.4 ≤p ≤0.8 and then increases as p becomes close to 1.

![Figure 9](assets/dropout-a-simple-way-to-prevent-neural-networks-from-overfitting-39d3feb8/figure-08.png)

*Figure 9: Eﬀect of changing dropout rates on MNIST. Another interesting setting is the second case in which the quantity pn is held constant where n is the number of hidden units in any particular layer. This means that networks dropout, the expected number of units that are present will be the same across diﬀerent architectures. However, the test networks will be of diﬀerent sizes. In our experiments, Figure 9b shows the test error obtained as a function of p. We notice that the magnitude of errors for small values of p has reduced by a lot compared to Figure 9a (for p = 0.1 it fell from 2.7% to 1.7%). Values of p that are close to 0.6 seem to perform best for this choice of pn but our usual default value of 0.5 is close to optimal.*

![Equation 61](assets/dropout-a-simple-way-to-prevent-neural-networks-from-overfitting-39d3feb8/eq-61.png)

![Equation 62](assets/dropout-a-simple-way-to-prevent-neural-networks-from-overfitting-39d3feb8/eq-62.png)

7.4 Eﬀect of Data Set Size

One test of a good regularizer is that it should make it possible to get good generalization error from models with a large number of parameters trained on small data sets. This section explores the eﬀect of changing the data set size when dropout is used with feedforward networks. Huge neural networks trained in the standard way overﬁt massively on small data sets. To see if dropout can help, we run classiﬁcation experiments on MNIST and vary the amount of data given to the network.

The results of these experiments are shown in Figure 10. The network was given data sets of size 100, 500, 1K, 5K, 10K and 50K chosen randomly from the MNIST ture (784-1024-1024-2048-10) was used for at the input layer. It can be observed that for extremely small data sets (100, 500) dropout does not give any improvements. The model has enough parameters that it can overﬁt on the training data, even with from doing dropout increases up to a point and then declines. This suggests that for any given architecture and dropout rate, there is a “sweet spot” corresponding to some amount of data that is large enough to not be memorized in spite of the noise but not so large that overﬁtting is not a problem anyways.

![Equation 63](assets/dropout-a-simple-way-to-prevent-neural-networks-from-overfitting-39d3feb8/eq-63.png)

![Equation 64](assets/dropout-a-simple-way-to-prevent-neural-networks-from-overfitting-39d3feb8/eq-64.png)

![Equation 65](assets/dropout-a-simple-way-to-prevent-neural-networks-from-overfitting-39d3feb8/eq-65.png)

Withdropout Withoutdropout

![Figure 10](assets/dropout-a-simple-way-to-prevent-neural-networks-from-overfitting-39d3feb8/figure-09.png)

![Equation 66](assets/dropout-a-simple-way-to-prevent-neural-networks-from-overfitting-39d3feb8/eq-66.png)

7.5 Monte-Carlo Model Averaging vs. Weight Scaling

The eﬃcient test time procedure that we propose is to do an approximate model combination by scaling down the weights of the trained neural network. An expensive but more correct way of averaging the models is to sample k neural nets using dropout for each test case and average their predictions. As k →∞, this Monte-Carlo model average gets close to the true model average. It is interesting to see empirically how many samples k are needed to match the performance of the approximate averaging method. By computing the error for diﬀerent values of k

1.35

Monte-CarloModelAveraging Approximateaveragingbyweightscaling

1.30

1.25

1.20

1.15

1.10

1.05

1.00

NumberofsamplesusedforMonte-Carloaveraging(k)

![Equation 67](assets/dropout-a-simple-way-to-prevent-neural-networks-from-overfitting-39d3feb8/eq-67.png)

We again use the MNIST data set and do classiﬁcation by averaging the predictions of k randomly sampled neural networks. Figure 11 shows the test error rate obtained for diﬀerent values of k. This is compared with the error obtained using the weight scaling method becomes as good as the approximate method. Thereafter, the Monte-Carlo method is slightly better than the approximate method but well within one standard deviation of it. This suggests that the weight scaling method is a fairly good approximation of the true model average.

![Equation 68](assets/dropout-a-simple-way-to-prevent-neural-networks-from-overfitting-39d3feb8/eq-68.png)

8. Dropout Restricted Boltzmann Machines

Besides feed-forward neural networks, dropout can also be applied to Restricted Boltzmann Machines (RBM). In this section, we formally describe this model and show some results to illustrate its key properties.

8.1 Model Description

Consider an RBM with visible units v ∈{0, 1}Dand hidden units h ∈{0, 1}F. It deﬁnes the following probability distribution

![Equation 69](assets/dropout-a-simple-way-to-prevent-neural-networks-from-overfitting-39d3feb8/eq-69.png)

![Equation 70](assets/dropout-a-simple-way-to-prevent-neural-networks-from-overfitting-39d3feb8/eq-70.png)

![Equation 71](assets/dropout-a-simple-way-to-prevent-neural-networks-from-overfitting-39d3feb8/eq-71.png)

others. If rj takes the value 1, the hidden unit hj is retained, otherwise it is dropped from the model. The joint distribution deﬁned by a Dropout RBM can be expressed as

![Equation 72](assets/dropout-a-simple-way-to-prevent-neural-networks-from-overfitting-39d3feb8/eq-72.png)

![Equation 73](assets/dropout-a-simple-way-to-prevent-neural-networks-from-overfitting-39d3feb8/eq-73.png)

![Equation 74](assets/dropout-a-simple-way-to-prevent-neural-networks-from-overfitting-39d3feb8/eq-74.png)

![Equation 75](assets/dropout-a-simple-way-to-prevent-neural-networks-from-overfitting-39d3feb8/eq-75.png)

![Equation 76](assets/dropout-a-simple-way-to-prevent-neural-networks-from-overfitting-39d3feb8/eq-76.png)

![Equation 77](assets/dropout-a-simple-way-to-prevent-neural-networks-from-overfitting-39d3feb8/eq-77.png)

![Equation 78](assets/dropout-a-simple-way-to-prevent-neural-networks-from-overfitting-39d3feb8/eq-78.png)

i

![Figure 12](assets/dropout-a-simple-way-to-prevent-neural-networks-from-overfitting-39d3feb8/figure-10.png)

*Figure 12: Features learned on MNIST by 256 hidden unit RBMs. The features are ordered by L2 norm.*

The distribution over v conditioned on h is same as that of an RBM

![Equation 79](assets/dropout-a-simple-way-to-prevent-neural-networks-from-overfitting-39d3feb8/eq-79.png)

![Equation 80](assets/dropout-a-simple-way-to-prevent-neural-networks-from-overfitting-39d3feb8/eq-80.png)

j

Conditioned on r, the distribution over {v, h} is same as the distribution that an RBM weights each using a diﬀerent subset of h.

![Equation 81](assets/dropout-a-simple-way-to-prevent-neural-networks-from-overfitting-39d3feb8/eq-81.png)

8.2 Learning Dropout RBMs

Learning algorithms developed for RBMs such as Contrastive Divergence (Hinton et al., 2006) can be directly applied for learning Dropout RBMs. The only diﬀerence is that r is ﬁrst sampled and only the hidden units that are retained are used for training. Similar to dropout neural networks, a diﬀerent r is sampled for each training case in every minibatch. In our experiments, we use CD-1 for training dropout RBMs.

8.3 Eﬀect on Features

Dropout in feed-forward networks improved the quality of features by reducing co-adaptations. This section explores whether this eﬀect transfers to Dropout RBMs as well. Figure 12a shows features learned by a binary RBM with 256 hidden units. Figure 12b shows features learned by a dropout RBM with the same number of hidden units. Features

![Figure 13](assets/dropout-a-simple-way-to-prevent-neural-networks-from-overfitting-39d3feb8/figure-11.png)

*Figure 13: Eﬀect of dropout on sparsity. Left: The activation histogram shows that a large num-*

![Equation 82](assets/dropout-a-simple-way-to-prevent-neural-networks-from-overfitting-39d3feb8/eq-82.png)

learned by the dropout RBM appear qualitatively diﬀerent in the sense that they seem to capture features that are coarser compared to the sharply deﬁned stroke-like features in the standard RBM. There seem to be very few dead units in the dropout RBM relative to the standard RBM.

8.4 Eﬀect on Sparsity

Next, we investigate the eﬀect of dropout RBM training on sparsity of the hidden unit activations. Figure 13a shows the histograms of hidden unit activations and their means on a test mini-batch after training an RBM. Figure 13b shows the same for dropout RBMs. The histograms clearly indicate that the dropout RBMs learn much sparser representations than standard RBMs even when no additional sparsity inducing regularizer is present.

9. Marginalizing Dropout

Dropout can be seen as a way of adding noise to the states of hidden units in a neural network. In this section, we explore the class of models that arise as a result of marginalizing this noise. These models can be seen as deterministic versions of dropout. In contrast to standard (“Monte-Carlo”) dropout, these models do not need random bits and it is possible to get gradients for the marginalized loss functions. In this section, we brieﬂy explore these models.

Deterministic algorithms have been proposed that try to learn models that are robust to feature deletion at test time (Globerson and Roweis, 2006). Marginalization in the context of denoising autoencoders has been explored previously (Chen et al., 2012). The marginalization of dropout noise in the context of linear regression was discussed in Srivastava (2013). Wang and Manning (2013) further explored the idea of marginalizing dropout to speed-up training. van der Maaten et al. (2013) investigated diﬀerent input noise distributions and

the regularizers obtained by marginalizing this noise. Wager et al. (2013) describes how dropout can be seen as an adaptive regularizer.

9.1 Linear Regression

![Equation 83](assets/dropout-a-simple-way-to-prevent-neural-networks-from-overfitting-39d3feb8/eq-83.png)

||y −Xw||2.

![Equation 84](assets/dropout-a-simple-way-to-prevent-neural-networks-from-overfitting-39d3feb8/eq-84.png)

![Equation 85](assets/dropout-a-simple-way-to-prevent-neural-networks-from-overfitting-39d3feb8/eq-85.png)

![Equation 86](assets/dropout-a-simple-way-to-prevent-neural-networks-from-overfitting-39d3feb8/eq-86.png)

This reduces to

![Equation 87](assets/dropout-a-simple-way-to-prevent-neural-networks-from-overfitting-39d3feb8/eq-87.png)

![Equation 88](assets/dropout-a-simple-way-to-prevent-neural-networks-from-overfitting-39d3feb8/eq-88.png)

expectation, to ridge regression with a particular form for Γ. This form of Γ essentially scales the weight cost for weight wi by the standard deviation of the ith dimension of the data. If a particular data dimension varies a lot, the regularizer tries to squeeze its weight more. Another interesting way to look at this objective is to absorb the factor of p into w. This leads to the following form

![Equation 89](assets/dropout-a-simple-way-to-prevent-neural-networks-from-overfitting-39d3feb8/eq-89.png)

![Equation 90](assets/dropout-a-simple-way-to-prevent-neural-networks-from-overfitting-39d3feb8/eq-90.png)

For p close to 1, all the inputs are retained and the regularization constant is small. As more dropout is done (by decreasing p), the regularization constant grows larger.

9.2 Logistic Regression and Deep Networks

For logistic regression and deep neural nets, it is hard to obtain a closed form marginalized model. However, Wang and Manning (2013) showed that in the context of dropout applied to logistic regression, the corresponding marginalized model can be trained approximately. Under reasonable assumptions, the distributions over the inputs to the logistic unit and over the gradients of the marginalized model are Gaussian. Their means and variances can be computed eﬃciently. This approximate marginalization outperforms Monte-Carlo dropout in terms of training time and generalization performance. However, the assumptions involved in this technique become successively weaker as more layers are added. Therefore, the results are not directly applicable to deep networks.

![Table 10](assets/dropout-a-simple-way-to-prevent-neural-networks-from-overfitting-39d3feb8/table-10.png)

*Table 10: Comparison of classiﬁcation error % with Bernoulli and Gaussian dropout. For MNIST,*

![Equation 91](assets/dropout-a-simple-way-to-prevent-neural-networks-from-overfitting-39d3feb8/eq-91.png)

![Equation 92](assets/dropout-a-simple-way-to-prevent-neural-networks-from-overfitting-39d3feb8/eq-92.png)

10. Multiplicative Gaussian Noise

Dropout involves multiplying hidden activations by Bernoulli distributed random variables which take the value 1 with probability p and 0 otherwise. This idea can be generalized by multiplying the activations with random variables drawn from other distributions. We recently discovered that multiplying by a random variable drawn from N(1, 1) works just as well, or perhaps better than using Bernoulli noise. This new form of dropout amounts to adding a Gaussian distributed random variable with zero mean and standard deviation was in the standard (Bernoulli) dropout. The expected value of the activations remains unchanged, therefore no weight scaling is required at test time. In this paper, we described dropout as a method where we retain units with probability p at training time and scale down the weights by multiplying them by a factor of p at test time. Another way to achieve the same eﬀect is to scale up the retained activations by multiplying by 1/p at training time and not modifying the weights at test time. These methods are equivalent with appropriate scaling of the learning rate and weight initializations at each layer.

![Equation 93](assets/dropout-a-simple-way-to-prevent-neural-networks-from-overfitting-39d3feb8/eq-93.png)

![Equation 94](assets/dropout-a-simple-way-to-prevent-neural-networks-from-overfitting-39d3feb8/eq-94.png)

![Equation 95](assets/dropout-a-simple-way-to-prevent-neural-networks-from-overfitting-39d3feb8/eq-95.png)

![Equation 96](assets/dropout-a-simple-way-to-prevent-neural-networks-from-overfitting-39d3feb8/eq-96.png)

11. Conclusion

Dropout is a technique for improving neural networks by reducing overﬁtting. Standard backpropagation learning builds up brittle co-adaptations that work for the training data but do not generalize to unseen data. Random dropout breaks up these co-adaptations by

making the presence of any particular hidden unit unreliable. This technique was found to improve the performance of neural nets in a wide variety of application domains including object classiﬁcation, digit recognition, speech recognition, document classiﬁcation and analysis of computational biology data. This suggests that dropout is a general technique and is not speciﬁc to any domain. Methods that use dropout achieve state-of-the-art results on SVHN, ImageNet, CIFAR-100 and MNIST. Dropout considerably improved the performance of standard neural nets on other data sets as well. This idea can be extended to Restricted Boltzmann Machines and other graphical models. The central idea of dropout is to take a large model that overﬁts easily and repeatedly sample and train smaller sub-models from it. RBMs easily ﬁt into this framework. We developed Dropout RBMs and empirically showed that they have certain desirable properties. One of the drawbacks of dropout is that it increases training time. A dropout network typically takes 2-3 times longer to train than a standard neural network of the same architecture. A major cause of this increase is that the parameter updates are very noisy. Each training case eﬀectively tries to train a diﬀerent random architecture. Therefore, the gradients that are being computed are not gradients of the ﬁnal architecture that will be used at test time. Therefore, it is not surprising that training takes a long time. However, it is likely that this stochasticity prevents overﬁtting. This creates a trade-oﬀbetween over-ﬁtting and training time. With more training time, one can use high dropout and suﬀer less overﬁtting. However, one way to obtain some of the beneﬁts of dropout without stochasticity is to marginalize the noise to obtain a regularizer that does the same thing as the dropout procedure, in expectation. We showed that for linear regression this regularizer is a modiﬁed form of L2 regularization. For more complicated models, it is not obvious how to obtain an equivalent regularizer. Speeding up dropout is an interesting direction for future work.

Acknowledgments

This research was supported by OGS, NSERC and an Early Researcher Award.

Appendix A. A Practical Guide for Training Dropout Networks

![Equation 97](assets/dropout-a-simple-way-to-prevent-neural-networks-from-overfitting-39d3feb8/eq-97.png)

networks are no exception. In this section, we describe heuristics that might be useful for applying dropout.

A.1 Network Size

It is to be expected that dropping units will reduce the capacity of a neural network. If n is the number of hidden units in any layer and p is the probability of retaining a unit, then instead of n hidden units, only pn units will be present after dropout, in expectation. Moreover, this set of pn units will be diﬀerent each time and the units are not allowed to build co-adaptations freely. Therefore, if an n-sized layer is optimal for a standard neural net on any given task, a good dropout net should have at least n/p units. We found this to be a useful heuristic for setting the number of hidden units in both convolutional and fully connected networks.

A.2 Learning Rate and Momentum

Dropout introduces a signiﬁcant amount of noise in the gradients compared to standard stochastic gradient descent. Therefore, a lot of gradients tend to cancel each other. In order to make up for this, a dropout net should typically use 10-100 times the learning rate that was optimal for a standard neural net. Another way to reduce the eﬀect the noise is to use a high momentum. While momentum values of 0.9 are common for standard nets, with dropout we found that values around 0.95 to 0.99 work quite a lot better. Using high learning rate and/or momentum signiﬁcantly speed up learning.

A.3 Max-norm Regularization

Though large momentum and learning rate speed up learning, they sometimes cause the network weights to grow very large. To prevent this, we can use max-norm regularization. This constrains the norm of the vector of incoming weights at each hidden unit to be bound by a constant c. Typical values of c range from 3 to 4.

A.4 Dropout Rate

Dropout introduces an extra hyperparameter—the probability of retaining a unit p. This of p mean more dropout. Typical values of p for hidden units are in the range 0.5 to 0.8. For input layers, the choice depends on the kind of input. For real-valued inputs (image patches or speech frames), a typical value is 0.8. For hidden layers, the choice of p is coupled with the choice of number of hidden units n. Smaller p requires big n which slows down the training and leads to underﬁtting. Large p may not produce enough dropout to prevent overﬁtting.

![Equation 98](assets/dropout-a-simple-way-to-prevent-neural-networks-from-overfitting-39d3feb8/eq-98.png)

Appendix B. Detailed Description of Experiments and Data Sets

. This section describes the network architectures and training details for the experimental results reported in this paper. The code for reproducing these results can be obtained from `http://www.cs.toronto.edu/~nitish/dropout`. The implementation is GPU-based. We used the excellent CUDA libraries—cudamat (Mnih, 2009) and cuda-convnet (Krizhevsky et al., 2012) to implement our networks.

B.1 MNIST

The MNIST data set consists of 60,000 training and 10,000 test examples each representing a 28×28 digit image. We held out 10,000 random training images for validation. Hyperparameters were tuned on the validation set such that the best validation error was produced after 1 million weight updates. The validation set was then combined with the training set and training was done for 1 million weight updates. This net was used to evaluate the performance on the test set. This way of using the validation set was chosen because we found that it was easy to set up hyperparameters so that early stopping was not required at all. Therefore, once the hyperparameters were ﬁxed, it made sense to combine the validation and training sets and train for a very long time.

The architectures shown in Figure 4 include all combinations of 2, 3, and 4 layer networks with 1024 and 2048 units in each layer. Thus, there are six architectures in all. For all the architectures (including the ones reported in Table 2), we used p = 0.5 in all hidden layers was used in all the layers. To test the limits of dropout’s regularization power, we also experimented with 2 and 3 layer nets having 4096 and 8192 units. 2 layer nets gave improvements as shown in Table 2. However, the three layer nets performed slightly worse than 2 layer ones with the same level of dropout. When we increased dropout, performance improved but not enough to outperform the 2 layer nets.

![Equation 99](assets/dropout-a-simple-way-to-prevent-neural-networks-from-overfitting-39d3feb8/eq-99.png)

B.2 SVHN

The SVHN data set consists of approximately 600,000 training images and 26,000 test images. The training set consists of two parts—A standard labeled training set and another set of labeled examples that are easy. A validation set was constructed by taking examples from both the parts. Two-thirds of it were taken from the standard set (400 per class) and one-third from the extra set (200 per class), a total of 6000 samples. This same process is used by Sermanet et al. (2012). The inputs were RGB pixels normalized to have zero mean and unit variance. Other preprocessing techniques such as global or local contrast normalization or ZCA whitening did not give any noticeable improvements. The best architecture that we found uses three convolutional layers each followed by a max-pooling layer. The convolutional layers have 96, 128 and 256 ﬁlters respectively. Each convolutional layer has a 5 × 5 receptive ﬁeld applied with a stride of 1 pixel. Each max pooling layer pools 3 × 3 regions at strides of 2 pixels. The convolutional layers are followed by two fully connected hidden layers having 2048 units each. All units use the rectiﬁed linear activation function. Dropout was applied to all the layers of the network with the probability of retaining the unit being p = (0.9, 0.75, 0.75, 0.5, 0.5, 0.5) for the diﬀerent layers of the network (going from input to convolutional layers to fully connected momentum of 0.95 was used in all the layers. These hyperparameters were tuned using a validation set. Since the training set was quite large, we did not combine the validation set with the training set for ﬁnal training. We reported test error of the model that had smallest validation error.

![Equation 100](assets/dropout-a-simple-way-to-prevent-neural-networks-from-overfitting-39d3feb8/eq-100.png)

B.3 CIFAR-10 and CIFAR-100

The CIFAR-10 and CIFAR-100 data sets consists of 50,000 training and 10,000 test images each. They have 10 and 100 image categories respectively. These are 32 × 32 color images. We used 5,000 of the training images for validation. We followed the procedure similar to MNIST, where we found the best hyperparameters using the validation set and then combined it with the training set. The images were preprocessed by doing global contrast normalization in each color channel followed by ZCA whitening. Global contrast normalization means that for image and each color channel in that image, we compute the mean of the pixel intensities and subtract it from the channel. ZCA whitening means that we mean center the data, rotate it onto its principle components, normalize each component

and then rotate it back. The network architecture and dropout rates are same as that for SVHN, except the learning rates for the input layer which had to be set to smaller values.

B.4 TIMIT The open source Kaldi toolkit (Povey et al., 2011) was used to preprocess the data into logﬁlter banks. A monophone system was trained to do a forced alignment and to get labels for speech frames. Dropout neural networks were trained on windows of 21 consecutive frames to predict the label of the central frame. No speaker dependent operations were performed. The inputs were mean centered and normalized to have unit variance. Gaussian RBM was ﬁxed to 1. For ﬁnetuning the DBN with dropout, we found that in order to get the best results it was important to use a smaller learning rate (about 0.01). Adding max-norm constraints did not give any improvements.

![Equation 101](assets/dropout-a-simple-way-to-prevent-neural-networks-from-overfitting-39d3feb8/eq-101.png)

![Equation 102](assets/dropout-a-simple-way-to-prevent-neural-networks-from-overfitting-39d3feb8/eq-102.png)

![Equation 103](assets/dropout-a-simple-way-to-prevent-neural-networks-from-overfitting-39d3feb8/eq-103.png)

classes. These classes are arranged in a tree hierarchy. We created a subset of this data set consisting of 402,738 articles and a vocabulary of 2000 words comprising of 50 categories in which each document belongs to exactly one class. The data was split into equal sized training and test sets. We tried many network architectures and found that dropout gave improvements in classiﬁcation accuracy over all of them. However, the improvement was not as signiﬁcant as that for the image and speech data sets. This might be explained by the fact that this data set is quite big (more than 200,000 training examples) and overﬁtting is not a very serious problem.

B.6 Alternative Splicing The alternative splicing data set consists of data for 3665 cassette exons, 1014 RNA features and 4 tissue types derived from 27 mouse tissues. For each input, the target consists of 4 softmax units (one for tissue type). Each softmax unit has 3 states (inc, exc, nc) which are of the biological importance. For each softmax unit, the aim is to predict a distribution over these 3 states that matches the observed distribution from wet lab experiments as closely as possible. The evaluation metric is Code Quality which is deﬁned as

![Equation 104](assets/dropout-a-simple-way-to-prevent-neural-networks-from-overfitting-39d3feb8/eq-104.png)

![Equation 105](assets/dropout-a-simple-way-to-prevent-neural-networks-from-overfitting-39d3feb8/eq-105.png)

![Equation 106](assets/dropout-a-simple-way-to-prevent-neural-networks-from-overfitting-39d3feb8/eq-106.png)

A two layer dropout network with 1024 units in each layer was trained on this data set. regularization with high decaying learning rates was used. Results were averaged across the same 5 folds used by Xiong et al. (2011).

![Equation 107](assets/dropout-a-simple-way-to-prevent-neural-networks-from-overfitting-39d3feb8/eq-107.png)

References

![Equation 108](assets/dropout-a-simple-way-to-prevent-neural-networks-from-overfitting-39d3feb8/eq-108.png)

![Equation 109](assets/dropout-a-simple-way-to-prevent-neural-networks-from-overfitting-39d3feb8/eq-109.png)

Learning, pages 767–774. ACM, 2012.

G. E. Dahl, M. Ranzato, A. Mohamed, and G. E. Hinton. Phone recognition with the meancovariance restricted Boltzmann machine. In Advances in Neural Information Processing Systems 23, pages 469–477, 2010.

O. Dekel, O. Shamir, and L. Xiao. Learning to classify with missing and corrupted features. Machine Learning, 81(2):149–178, 2010.

A. Globerson and S. Roweis. Nightmare at test time: robust learning by feature deletion. In Proceedings of the 23rd International Conference on Machine Learning, pages 353–360. ACM, 2006.

I. J. Goodfellow, D. Warde-Farley, M. Mirza, A. Courville, and Y. Bengio. Maxout networks. In Proceedings of the 30th International Conference on Machine Learning, pages 1319– 1327. ACM, 2013.

G. Hinton and R. Salakhutdinov. Reducing the dimensionality of data with neural networks. Science, 313(5786):504 – 507, 2006.

G. E. Hinton, S. Osindero, and Y. Teh. A fast learning algorithm for deep belief nets. Neural Computation, 18:1527–1554, 2006.

K. Jarrett, K. Kavukcuoglu, M. Ranzato, and Y. LeCun. What is the best multi-stage Computer Vision (ICCV’09). IEEE, 2009.

![Equation 110](assets/dropout-a-simple-way-to-prevent-neural-networks-from-overfitting-39d3feb8/eq-110.png)

A. Krizhevsky. Learning multiple layers of features from tiny images. Technical report, University of Toronto, 2009.

A. Krizhevsky, I. Sutskever, and G. E. Hinton. Imagenet classiﬁcation with deep convolutional neural networks. In Advances in Neural Information Processing Systems 25, pages 1106–1114, 2012.

Y. LeCun, B. Boser, J. S. Denker, D. Henderson, R. E. Howard, W. Hubbard, and L. D. Jackel. Backpropagation applied to handwritten zip code recognition. Neural Computation, 1(4):541–551, 1989.

Y. Lin, F. Lv, S. Zhu, M. Yang, T. Cour, K. Yu, L. Cao, Z. Li, M.-H. Tsai, X. Zhou, T. Huang, and T. Zhang. Imagenet classiﬁcation: fast descriptor coding and large-scale svm training. Large scale visual recognition challenge, 2010.

![Equation 111](assets/dropout-a-simple-way-to-prevent-neural-networks-from-overfitting-39d3feb8/eq-111.png)

modularity. Proceedings of the National Academy of Sciences, 107(4):1452–1457, 2010.

V. Mnih. CUDAMat: a CUDA-based matrix class for Python. Technical Report UTML TR 2009-004, Department of Computer Science, University of Toronto, November 2009.

A. Mohamed, G. E. Dahl, and G. E. Hinton. Acoustic modeling using deep belief networks. IEEE Transactions on Audio, Speech, and Language Processing, 2010.

R. M. Neal. Bayesian Learning for Neural Networks. Springer-Verlag New York, Inc., 1996.

Y. Netzer, T. Wang, A. Coates, A. Bissacco, B. Wu, and A. Y. Ng. Reading digits in natural images with unsupervised feature learning. In NIPS Workshop on Deep Learning and Unsupervised Feature Learning 2011, 2011.

S. J. Nowlan and G. E. Hinton. Simplifying neural networks by soft weight-sharing. Neural Computation, 4(4), 1992.

D. Povey, A. Ghoshal, G. Boulianne, L. Burget, O. Glembek, N. Goel, M. Hannemann, P. Motlicek, Y. Qian, P. Schwarz, J. Silovsky, G. Stemmer, and K. Vesely. The Kaldi Speech Recognition Toolkit. In IEEE 2011 Workshop on Automatic Speech Recognition and Understanding. IEEE Signal Processing Society, 2011.

R. Salakhutdinov and G. Hinton. Deep Boltzmann machines. In Proceedings of the International Conference on Artiﬁcial Intelligence and Statistics, volume 5, pages 448–455, 2009.

R. Salakhutdinov and A. Mnih. Bayesian probabilistic matrix factorization using Markov Learning. ACM, 2008.

![Equation 112](assets/dropout-a-simple-way-to-prevent-neural-networks-from-overfitting-39d3feb8/eq-112.png)

J. Sanchez and F. Perronnin. High-dimensional signature compression for large-scale image Pattern Recognition, pages 1665–1672, 2011.

![Equation 113](assets/dropout-a-simple-way-to-prevent-neural-networks-from-overfitting-39d3feb8/eq-113.png)

P. Sermanet, S. Chintala, and Y. LeCun. Convolutional neural networks applied to house numbers digit classiﬁcation. In International Conference on Pattern Recognition (ICPR 2012), 2012.

P. Simard, D. Steinkraus, and J. Platt. Best practices for convolutional neural networks applied to visual document analysis. In Proceedings of the Seventh International Conference on Document Analysis and Recognition, volume 2, pages 958–962, 2003.

J. Snoek, H. Larochelle, and R. Adams. Practical Bayesian optimization of machine learning algorithms. In Advances in Neural Information Processing Systems 25, pages 2960–2968, 2012.

N. Srebro and A. Shraibman. Rank, trace-norm and max-norm. In Proceedings of the 18th annual conference on Learning Theory, COLT’05, pages 545–560. Springer-Verlag, 2005.

N. Srivastava. Improving Neural Networks with Dropout. Master’s thesis, University of Toronto, January 2013.

![Equation 114](assets/dropout-a-simple-way-to-prevent-neural-networks-from-overfitting-39d3feb8/eq-114.png)

Statistical Society. Series B. Methodological, 58(1):267–288, 1996.

A. N. Tikhonov. On the stability of inverse problems. Doklady Akademii Nauk SSSR, 39(5): 195–198, 1943.

L. van der Maaten, M. Chen, S. Tyree, and K. Q. Weinberger. Learning with marginalized Learning, pages 410–418. ACM, 2013.

![Equation 115](assets/dropout-a-simple-way-to-prevent-neural-networks-from-overfitting-39d3feb8/eq-115.png)

P. Vincent, H. Larochelle, Y. Bengio, and P.-A. Manzagol. Extracting and composing robust features with denoising autoencoders. In Proceedings of the 25th International Conference on Machine Learning, pages 1096–1103. ACM, 2008.

P. Vincent, H. Larochelle, I. Lajoie, Y. Bengio, and P.-A. Manzagol. Stacked denoising autoencoders: Learning useful representations in a deep network with a local denoising criterion. In Proceedings of the 27th International Conference on Machine Learning, pages 3371–3408. ACM, 2010.

S. Wager, S. Wang, and P. Liang. Dropout training as adaptive regularization. In Advances in Neural Information Processing Systems 26, pages 351–359, 2013.

S. Wang and C. D. Manning. Fast dropout training. In Proceedings of the 30th International Conference on Machine Learning, pages 118–126. ACM, 2013.

H. Y. Xiong, Y. Barash, and B. J. Frey. Bayesian prediction of tissue-regulated splicing using RNA sequence and cellular context. Bioinformatics, 27(18):2554–2562, 2011.

M. D. Zeiler and R. Fergus. Stochastic pooling for regularization of deep convolutional neural networks. CoRR, abs/1301.3557, 2013.
