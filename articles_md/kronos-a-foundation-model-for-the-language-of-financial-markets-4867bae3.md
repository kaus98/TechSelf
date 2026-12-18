---
title: "Kronos: A Foundation Model for the Language of Financial Markets"
source: "Hugging Face Daily & Monthly Papers"
source_id: "huggingface-papers"
category: "paper"
url: "https://arxiv.org/pdf/2508.02739"
author: ""
published: "2025"
fetched_at: "2026-12-17T09:51:23+00:00"
tags: []
---

# Kronos: A Foundation Model for the Language of Financial Markets

_Original: https://arxiv.org/pdf/2508.02739_

![Figure 1](assets/kronos-a-foundation-model-for-the-language-of-financial-markets-4867bae3/figure-01.png)

pose enabling it to learn nuanced temporal and cross-asset representations. Kronos excels in a zero-shot setting across a diverse set of financial tasks. On benchmark datasets, Kronos boosts price series forecasting RankIC by 93% over the leading TSFM and 87% over the best non-pre-trained baseline. It also achieves a 9% lower MAE in volatility forecasting and a 22% improvement in generative fidelity for synthetic K-line sequences. These results establish Kronos as a robust,

versatile foundation model for end-to-end financial time series analysis. Our pre-trained model is publicly available at https://github.com/shiyu-coder/Kronos.

## 1 Introduction

The emergence of Foundation Models (FMs) has initiated a paradigm shift across artificial intelligence, reshaping the methodologies of representation learning and downstream task adaptation. This shift is exemplified by the success of Large Language Models (LLMs) for natural language processing (Brown et al. 2020; Achiam et al. 2023), with parallel breakthroughs in computer vision (Radford et al. 2021; Kirillov et al. 2023). Inspired by these advances, the FM paradigm has recently been extended to temporal data, giving rise to Time Series Foundation Models (TSFMs) (Garza, Challu, and Mergenthaler-Canseco 2023; Woo et al. 2024; Xiaoming et al. 2025). The central aim is to build pre-trained, taskagnostic architectures that serve as universal backbones for

†Equal contribution

*Figure 1: Comprehensive performance of Kronos across several quantitative finance tasks. The chart benchmarks our Kronos models (blue family) against several categories of specialized baselines. A greater distance from the center signifies superior performance.*

diverse time series analytical tasks—from forecasting and anomaly detection to causal inference—thereby substantially reducing the need for bespoke model design in each application domain. Within this expanding research landscape, financial markets stand out as a critical and challenging application area for TSFMs, given their inherent data richness, highfrequency observations, and complex, non-stationary temporal dynamics. At the core of this domain are K-line sequences, multivariate time series derived from candlestick charts that record Open, High, Low, and Close prices, along with trading Volume and Amount (Turnover) over fixed intervals (**OHLCVA**). These sequences constitute a highly compact, information-dense “language” through which market participants interpret price movements, volatility regimes, liquidity shifts, and collective sentiment (Nison 2001). Consequently, K-line data forms the bedrock of numerous algorithmic trading strategies, portfolio optimization schemes, and risk management systems. However, applying general-purpose TSFMs to financial

K-line data presents significant challenges, due to two principal factors. First, K-line sequences exhibit unique statistical properties—such as low signal-to-noise ratios, strong non-stationarities, and intricate, high-order dependencies among OHLCVA attributes (Zhang and Hua 2025; Baidya and Lee 2024)—that are often misaligned with the inductive biases of generic TSFMs. Second, the financial domain has largely been underserved by mainstream TSFM research; financial sequences constitute a minor fraction of pre-training corpora for most existing TSFMs (Das et al. 2024; Gao et al. 2024; Xiaoming et al. 2025) , and the spectrum of downstream tasks critical to quantitative finance—spanning volatility estimation, synthetic sequence generation, and risk management—remains largely unaddressed. These factors lead to an important observation, which we empirically validate in this work: general-purpose TSFMs often under-perform specialized, non-pre-trained models (e.g., iTransformer (Liu et al. 2023)) on financial tasks and fail to generalize across the broader landscape of quantitative finance. To address these shortcomings, we introduce **Kronos,** **a unified, scalable pre-training framework designed** **specifically for financial K-line data**. Kronos employs a specialized tokenizer to discretize continuous, multivariate K-line inputs into a sequence of compact tokens, preserving critical price–volume interactions. It then undergoes autoregressive pre-training on an expansive, heterogeneous corpus of over 12 billion K-line records drawn from over 45 global markets and 7 temporal granularities. We validate the efficacy of Kronos through comprehensive experiments across a range of quantitative finance tasks, with a high-level summary presented in Figure 1. On the core task of price series forecasting, Kronos establishes a new state-of-the-art, boosting the RankIC by 93% over the leading TSFM and by 87% over the best-performing non-pre-trained baseline. Furthermore, it demonstrates strong versatility by achieving a 9% lower MAE in volatility forecasting and a 22% improvement in generative fidelity for synthetic K-line generation. These findings highlight the broad effectiveness of our approach and underscore Kronos’s potential as a robust foundation model for interpreting the complex “language” of financial markets. Our main contributions can be summarized as follows:

- We propose a novel modeling framework for financial Kline data that learns hierarchical representations. It features a specialized tokenizer that quantizes each multivariate K-line record into structured, dual-component (coarse and fine) tokens, coupled with a tailored autoregressive objective that predicts these subtokens sequentially. This coarse-to-fine prediction scheme allows Kronos to explicitly model multi-scale market dynamics.

- We conduct large-scale pre-training for a family of Kronos models with varying capacities. This is performed on a massive, diverse financial corpus of over 12 billion Kline records from over 45 global exchanges, which is fundamental to learning the robust and generalizable market representations that underpin the models’ effectiveness.

- We conduct comprehensive empirical evaluations across a set of quantitative finance tasks. Our results show that

Kronos establishes a new state-of-the-art in price series forecasting, significantly outperforming both TSFMs and specialized baselines. The model’s versatility is further demonstrated by its strong performance across a broader spectrum of quantitative tasks, including volatility forecasting and synthetic K-line generation.

## 2 Preliminary

Let D-dimensional vector xt ∈RDdenote the K-line observation at discrete time t, comprising D key financial indicators. In this work, we fix the dimension D = 6 to represent OHLCVA attributes (Open, High, Low, Close prices, trading Volume, and Amount). The rationale for this input choice is detailed in Appendix H (Q1). Given a historical sequence x1:T = (x1, x2, . . . , xT ), our objective is to predict the following H observations ˆxT +1:T +H = Rather than operating on raw continuous inputs, Kronos first quantizes each multivariate observation xt into a discrete token bt via a learnable codebook C. Consequently, the original sequence x1:T = (x1, . . . , xT ) is mapped to b1:T = (b1, . . . , bT ). The forecasting task then reduces to an autoregressive token-sequence modeling problem:

![Equation 1](assets/kronos-a-foundation-model-for-the-language-of-financial-markets-4867bae3/eq-01.png)

![Equation 2](assets/kronos-a-foundation-model-for-the-language-of-financial-markets-4867bae3/eq-02.png)

![Equation 3](assets/kronos-a-foundation-model-for-the-language-of-financial-markets-4867bae3/eq-03.png)

Such a discrete formulation is inherently scalable and naturally extends to other tasks that can be framed generatively, such as synthetic data generation and volatility forecasting.

## 3 Methodology

Kronos abstracts financial K-line sequences as a discrete language and implements this via a two-phase framework illustrated in Figure 2: **(1) K-line Tokenization** and **(2) Au-** **toregressive Pre-training**. In the first phase, we design a specialized Transformer-based tokenizer to quantize a continuous, multivariate K-line sequence into a corresponding sequence of discrete tokens, via a learnable codebook. Each K-line item (OHLCVA) is treated as an individual instance and quantized into a discrete token. Each token is composed of a coarse-grained subtoken and a fine-grained subtoken. This property is enforced via a hierarchical reconstruction loss, which explicitly compels the subtokens to model distinct levels of information, thereby creating a coarse-to-fine informational hierarchy. In the second phase, an autoregressive decoder-only Transformer is pre-trained on these tokenized sequences, using the standard next-token prediction objective to sequentially forecast both subtoken levels at each future time step conditioned on the given historical context. This unified *discretize-and-generate* paradigm enables Kronos to construct a high-fidelity, hierarchical representation of market dynamics, providing a robust foundation for downstream quantitative analysis.

## K-line Tokenization

The first stage of Kronos transforms a continuous, Ddimensional K-line sequence x = (x1, . . . , xT ), where xt ∈

*Figure 2: The two-stage framework of Kronos. **(1) Instance-based K-line Tokenization:** A Transformer-based autoencoder with a dual reconstruction objective quantizes continuous K-line data into a vocabulary of hierarchical discrete tokens, each comprising a coarse and a fine subtoken. **(2) Autoregressive Pre-training:** A decoder-only Transformer is pre-trained to model the temporal dynamics by sequentially predicting the hierarchical subtokens for the next time step, conditioned on the past.*

RDencodes OHLCVA indicators, into a corresponding series of discrete tokens. This is achieved using a Transformerbased autoencoder (Figure 3) composed of an encoder Eenc, a quantizer Q, and a decoder Edec. Drawing inspiration from video quantization methods in generative modeling (Van Den Oord, Vinyals et al. 2017; Yu et al. 2023), we adapt Binary Spherical Quantization (BSQ) (Zhao, Xiong, and Kr ̈ahenb ̈uhl 2024), a variant of Look-up Free Quantization (LFQ) (Yu et al. 2023), for this task. We discuss the rationale for this choice in Appendix H (Q2). BSQ quantizes a continuous latent vector ξt into a k-bit binary code bt ∈{−1, 1}k by projecting it onto a set of learnable hyperplanes. While a large number of bits k (e.g., k = 20) is desirable for capturing rich financial patterns, it results in an exponentially large vocabulary of size 2k, which introduces significant challenges for the subsequent autoregressive model in terms of computational cost and parameter size. To mitigate this, we follow recent work in video quantization and generation (Yu et al. 2023; Wang et al. 2025) and factorize the k-bit code into n subspaces. Motivated by the trade-off between parameter savings and latency costs detailed in Appendix H (Q3), we set n = 2. We partition the code into a tand a fine subtoken bf coarse subtoken bc tof equal bit length, kc = kf = k/2, where k = kc + kf. The resulting code bt t, bf bc   is a concatenation of these two subtokens: bt = , t, bf with bc t∈{−1, 1}k/2. This decomposition transforms a single prediction over a large vocabulary of size 2kinto two sequential predictions over 2k/2entries, substantially reducing both computational and parameter complexity. To enforce a coarse-to-fine structure within each token,

t

we train the tokenizer with a composite objective that combines a hierarchical reconstruction loss and a commitment loss for BSQ: Ltokenizer = Lcoarse + Lfine + λLquant, (2) where λ is a balancing hyperparameter. The components are defined as:

- Lcoarse = E ∥x −Edec(bc)∥2  , which trains the coarse subtoken bcto form a low-fidelity reconstruction.

- fine ∥x −Edec(b)∥2 , which evaluates the highfidelity reconstruction using the complete token b.

- Lquant is the quantization loss from BSQ (Zhao, Xiong, and Kr ̈ahenb ̈uhl 2024) that regularizes the learning process. It penalizes the L2 distance between continuous latent vectors ξ and their binary codes b, aligning the encoder’s outputs with the learned codebook to ensure stable training. This hierarchical reconstruction objective is central to our design. By optimizing Lcoarse, the coarse subtoken bclearns to capture the principal structure of the input. Consequently, during the optimization of Lfine, the fine-grained subtoken bfis guided to encode the residual information required to refine the coarse approximation. Prior work has shown that a coarse-to-fine decoding order improves generation quality (Wang et al. 2025). Instead of identifying and prioritizing the decoding of tokens that inherently contain coarse information, our approach is designed to explicitly impose this hierarchy into the tokens during quantization. This ensures that the first subtoken consistently represents coarsegrained information, establishing the desired conditional dependency for the subsequent autoregressive modeling stage.

![Equation 4](assets/kronos-a-foundation-model-for-the-language-of-financial-markets-4867bae3/eq-04.png)

*Figure 3: Architecture of the K-line Tokenizer. It employs a Transformer-based autoencoder with a Binary Spherical Quantization (BSQ) layer.*

## Hierarchical Autoregressive Modeling

Following the tokenization stage, the resulting discrete sequences are modeled using a decoder-only Transformer, denoted as Ear, which employs causal-attention to ensure that predictions at each time step depend exclusively on historical context. The primary objective is to estimate the joint distribution over the token sequence b = {b1, . . . , bT }. A simplified form of Equation 1 can be derived as:

![Equation 6](assets/kronos-a-foundation-model-for-the-language-of-financial-markets-4867bae3/eq-06.png)

![Equation 7](assets/kronos-a-foundation-model-for-the-language-of-financial-markets-4867bae3/eq-07.png)

where b\<t denotes all preceding tokens up to time t −1. Given the hierarchical token design, in which each token is structured as , we further decompose the conditional probability using the chain rule to explicitly capture the inherent coarse-to-fine dependency:

![Equation 8](assets/kronos-a-foundation-model-for-the-language-of-financial-markets-4867bae3/eq-08.png)

![Table 1](assets/kronos-a-foundation-model-for-the-language-of-financial-markets-4867bae3/table-01.png)

*Table 1: Model configurations for the Kronos family. We detail the number of Transformer layers, model dimension (dmodel), feed-forward dimension (dff), number of attention heads, vocabulary size, and the total number of parameters.*

where \[·; ·\] denotes concatenation, and Wfuse is a learnable weight matrix responsible for projecting the combined representation into the model’s latent space. The sequence of fused inputs {v1, . . . , vt−1} is then processed by the Transformer Ear, which outputs contextualized hidden states. The final hidden state from processing b\<t, denoted as ht, is then used to predict the token bt. This hidden state subsequently informs the autoregressive pre-dictions of both coarse and fine subtokens at the next step, thereby enabling the model to effectively capture multi-scale temporal dependencies inherent in the data. **Coarse Subtoken Prediction.** The history vector ht is projected by a linear head Wc to produce logits for the first subtoken’s distribution:

![Equation 5](assets/kronos-a-foundation-model-for-the-language-of-financial-markets-4867bae3/eq-05.png)

b softmaxh

**Fine Subtoken Prediction.** To model the conditional dependency in Equation (4), the context needs to be up-dated with the predicted coarse subtoken,ˆbc t. During training, we use the model’s own prediction from the previous step,ˆbc t, which is sampled from the predicted distribution p(bc t|b\< t), rather than using the ground-truth subtoken (i.e., teacher-forcing). We find that this sampling strategy enhances model robustness by mitigating exposure bias, better aligning the training distribution with the auto-regressive nature of multi-step inference where ground-truth tokens are unavailable. We use a cross-attention mechanism where the embedding ofˆbc tacts as the query, and the history htprovides the key and value. The result is projected by the second head:

![Equation 9](assets/kronos-a-foundation-model-for-the-language-of-financial-markets-4867bae3/eq-09.png)

This formulation allows the model to first predict the coarsegrained subtoken, which serves as a scaffold for subsequently generating the fine-grained residual subtoken. Consequently, the pre-training objective reduces to maximizing the log-likelihood of the observed sequence under this hierarchical factorization. As depicted in Figure 2 (Right), the autoregressive process begins by constructing a unified input vector for each iand bf time step. Specifically, at time i, the subtokens bc are independently projected into vector representations using two distinct embedding layers, resulting in representai) and ef(bf tions ec(bc i), respectively. These embeddings are then concatenated and linearly projected to produce a fused input vector:

i

![Equation 12](assets/kronos-a-foundation-model-for-the-language-of-financial-markets-4867bae3/eq-12.png)

vfuse

CrossAttn hupdate

![Equation 10](assets/kronos-a-foundation-model-for-the-language-of-financial-markets-4867bae3/eq-10.png)

softmaxhupdate

The overall training objective Lar is the negative loglikelihood of the data, summed over both prediction steps:

![Equation 11](assets/kronos-a-foundation-model-for-the-language-of-financial-markets-4867bae3/eq-11.png)

arb

where D represents the data distribution.

## Model Pre-training Dataset

To ensure the quality of pre-training, we curate a large-scale, high-quality financial K-line dataset from the ground up. In contrast to foundation-model research on generic time series—where well-curated public datasets are

![Figure 4](assets/kronos-a-foundation-model-for-the-language-of-financial-markets-4867bae3/figure-02.png)

*Figure 4: Main experimental results across five representative financial tasks. Subfigures (a-c) show forecasting performance on price series, returns, and realized volatility. Subfigure (d) displays generative model performance in terms of fidelity and usefulness. Subfigure (e) presents the investment simulation backtesting results.*

readily pooled—comprehensive, high-quality financial data remain limited. Our dataset spans over 12 billion observations across 7 sampling frequencies, encompassing a broad spectrum of asset classes drawn from 45 global exchanges. To guarantee data quality, we develop a streamlined datacleaning pipeline tailored to the unique characteristics of financial K-line data, which identifies and filters out lowquality segments such as those with abnormal price spikes or prolonged periods of inactivity. Further details on the cleaning pipeline are available in Appendix B.

## Model Training

Informed by the scaling laws observed in LLMs (Kaplan et al. 2020), we trained three variants of Kronos with increasing parameter counts, up to nearly 0.5 billion, to provide a trade-off between performance and inference budget. The detailed model configurations are pre-sented in Table 1. Considering resource constraints and practical deployment scenarios, we limit the maximum context length to 512 tokens. Nevertheless, this design remains fully compatible with arbitrary forecasting horizons by leveraging K-line data at varying frequencies; for instance, using 1-minute data for short-term forecasting and daily data for weekly or monthly predictions. Complete training details are provided in Appendix C.

## Inference

At inference time, we generate future token sequences autoregressively, analogous to text generation. The

stochasticity of this process is controlled via standard techniques like temperature scaling and top-p (nucleus) sampling (Holtzman et al. 2019). The probability of sampling token i from logits z is given by pi ∝exp(zi/T), where T is the temperature. For tasks requiring high precision, prediction accuracy can be enhanced by generating multiple future trajectories (i.e., Monte Carlo rollouts) and averaging the decoded continuous values to produce a more stable forecast. As demonstrated in our experiments, this approach consistently improves forecast quality.

## 4 Experiments

To comprehensively evaluate the capabilities of Kronos as a foundation model for financial K-line data, we design a suite of experiments spanning 5 representative tasks. These tasks are selected to evaluate Kronos’s performance in both pre-dictive and generative applications, thereby demonstrating its versatility in practical quantitative finance scenarios.

## Experimental Setup

The experimental tasks span predictive applications (price series, return and realized volatility forecasting), generative capabilities (synthetic K-line generation), and an investment simulation to gauge real-world applicability. For a rigorous comparison, we benchmark Kronos against a comprehensive suite of 25 baseline models. These base-

![Table 2](assets/kronos-a-foundation-model-for-the-language-of-financial-markets-4867bae3/table-02.png)

*Table 2: Ablation study dissecting the architectural choices of Kronos. We compare our model against variants targeting different **Prediction Spaces** (continuous vs. discrete) with corresponding **Training Objectives**. *Direct-AR* serves as a standard regression baseline. *Prob-AR* evaluates the benefit of probabilistic modeling in the continuous space. *Kronos-Parallel* ablates our sequential subtoken design by predicting subtokens concurrently. Best results are in **bold**.*

![Figure 5](assets/kronos-a-foundation-model-for-the-language-of-financial-markets-4867bae3/figure-03.png)

*Figure 5: Visual comparison of generative models on the dataset of Shanghai Stock Exchange, 15-minute frequency. **Top row:** t-SNE embeddings of original (red) versus synthetic (blue) data. **Bottom row:** Kernel Density Estimates (KDE) of original versus synthetic data.*

lines are carefully selected to represent the state-of-the-art across four distinct paradigms: non-pre-trained fullshot models (e.g., iTransformer (Liu et al. 2023)), zero-shot time series foundation models (e.g., TimeMOE (Xiaoming et al. 2025)), econometric volatility models (e.g., GARCH (Bollerslev 1986), classical approaches for volatility prediction from econometrics), and generative time series models (e.g., DiffusionTS (Yuan and Qiao 2024)). Task details and baselines are in Appendix D. An overview of our main experimental results is presented in Figure 4, with a complete results breakdown in Appendix F.

## Main Results Prediction Tasks

Figure 4(a-c) presents the results for the three forecasting tasks. Kronos achieves consistent stateof-the-art performance across all of them. In particular, for price series forecasting, Kronos achieves a remarkable 93% improvement in RankIC compared to the strongest TSFM baseline, and an 87% gain over the best non-pre-trained model. Furthermore, as the model size scales up, performance on these tasks consistently improves, empirically validating the scaling laws for time series foundation models (Yao et al. 2024).

## Generative Tasks

Following established practices (Yoon, Jarrett, and Van der Schaar 2019), we evaluate the quality of synthetic data from three perspectives: *diversity*, *fidelity*, and *usefulness*. To assess *diversity*—how well generated samples

cover the real data’s distribution—we use two visual methods: projecting original and synthetic data into a 2D space using t-SNE, and comparing their distributions via kernel density estimation (KDE). As shown in Figure 5 and Appendix F, the t-SNE plots show that Kronos’s synthetic data better overlaps the original data space, and the KDE plots confirm a higher similarity in distributions. For quantitative evaluation, we assess *fidelity* (i.e., data realism) using the discriminative score, which measures how difficult it is for a classifier to distinguish between original and synthetic samples. We also evaluate *usefulness* (the synthetic data’s effectiveness for training downstream models) via the Train-on-Synthetic, Test-on-Real (TSTR) protocol, where a forecasting model is trained on synthetic data and its resulting IC and RankIC are evaluated on a test set composed of real data. As shown in Figure 4(d), Kronos achieves the best performance in both *fidelity* and *usefulness*. This superiority is also enhanced as the model size scales.

## Investment Simulation

To validate Kronos’s performance in a realistic investment scenario, we simulate a longonly investment strategy on the Chinese A-shares market by constructing portfolios with the top-k stocks ranked by each model’s predictive signals. As shown in Figure 4(e), Kronos outperforms all other baselines, achieving the highest Annualized Excess Return (AER) and Information Ratio (IR). This demonstrates that the model can effectively translate its superior predictive accuracy into tangible investment gains.

![Figure 6](assets/kronos-a-foundation-model-for-the-language-of-financial-markets-4867bae3/figure-04.png)

*Figure 6: Impact of vocabulary size on model performance. We plot reconstruction quality and downstream forecasting performance as vocabulary size increases.*

## Ablation Study

We conduct ablation studies to validate our core design choices, focusing on two questions: (Q1) the effectiveness of our modeling paradigm compared to other alternatives, and (Q2) the impact of vocabulary size. An additional ablation on the tokenizer is provided in Appendix E.

**Analysis of Modeling Paradigms.** To address Q1, we compare Kronos against variants that differ in their prediction spaces and objectives, while maintaining comparable parameter counts. (Table 2). Detailed descriptions of these architectural variants are provided in Appendix D. We test two continuous-space models: *Direct-AR* (a regression baseline with MSE) and *Prob-AR*. Following established work (Yao et al. 2024), *Prob-AR* uses a Student-t mixture distribution to better model heavy-tailed data distributions. The results show that our discrete-space models markedly outperform these continuous alternatives.We also find that *Kronos-* *Parallel*, a variant that predicts subtokens concurrently, performs worse than our sequential approach, demonstrating the importance of modeling subtoken dependencies. These findings validate our discrete, sequential modeling framework as a more effective approach for this domain.

**Impact of Vocabulary Size.** To answer Q2, we investigate how vocabulary size affects model performance. As shown in Figure 6, increasing the vocabulary size improves both reconstruction quality and forecasting accuracy. A larger vocabulary provides a finer-grained representation, reducing quantization error. Crucially, this enhanced representational precision translates to better predictive outcomes. This finding aligns with observations in video generation, where for quantization techniques like LFQ and BSQ, larger vocabularies have been shown to lead to improved generation quality (Zhao, Xiong, and Kr ̈ahenb ̈uhl 2024; Yu et al. 2023).

![Figure 7](assets/kronos-a-foundation-model-for-the-language-of-financial-markets-4867bae3/figure-05.png)

*Figure 7: Impact of the number of inference samples (N) on forecasting performance.The lines represent the mean performance over 5 runs with different random seeds, while the shaded areas indicate the standard deviation.*

## Test-Time Scaling

A notable advantage of our probabilistic, generative framework is the ability to enhance predictive accuracy at inference time without retraining the model. By leveraging stochastic sampling, Kronos can generate multiple distinct future trajectories from the same context. We investigate the effect of ensembling these predictions by averaging the outcomes from an increasing number of sampled paths. Figure 7 presents the performance on forecasting tasks as a function of the number of samples. The results demonstrate a consistent improvement in both IC and RankIC as more samples are included in the ensemble. Averaging across multiple paths mitigates the stochasticity inherent in the generation process and reduces prediction variance, yielding a more robust and stable estimate. This capability offers a trade-off, allowing practitioners to balance computational cost at inference with desired levels of predictive accuracy.

## 5 Conclusion

In this work, we introduce Kronos, a foundation model specifically designed for financial K-line sequences. Kronos employs a novel two-stage framework, where an instancebased tokenizer first discretizes continuous market data into hierarchical coarse-to-fine tokens, which are then modeled by a large autoregressive Transformer. Comprehensive empirical evaluations demonstrate that Kronos establishes new state-of-the-art benchmarks in price series forecasting, as well as in other relevant applications such as synthetic Kline generation and volatility forecasting, significantly outperforming existing TSFMs and other baselines. These results position Kronos as a robust and versatile foundation for a range of applications in quantitative finance.

## References

Achiam, J.; Adler, S.; Agarwal, S.; Ahmad, L.; Akkaya, I.;

Aleman, F. L.; Almeida, D.; Altenschmidt, J.; Altman, S.; *arXiv*

Anadkat, S.; et al. 2023. Gpt-4 technical report.

*preprint arXiv:2303.08774*.

Ansari, A. F.; Stella, L.; Turkmen, C.; Zhang, X.; Mercado,

P.; Shen, H.; Shchur, O.; Rangapuram, S. S.; Arango, S. P.;

Kapoor, S.; et al. 2024. Chronos: Learning the language of

time series. *arXiv preprint arXiv:2403.07815*.

Baidya, R.; and Lee, S.-W. 2024. Addressing the Non-

Stationarity and Complexity of Time Series Data for Long-

Term Forecasts. *Applied Sciences*, 14(11): 4436.

Baker, M.; and Wurgler, J. 2006. Investor sentiment and the

cross-section of stock returns. *The journal of Finance*, 61(4):

1645–1680.

Bollerslev, T. 1986. Generalized autoregressive conditional *Journal of econometrics*, 31(3): 307–

heteroskedasticity.

327.

Brown, T.; Mann, B.; Ryder, N.; Subbiah, M.; Kaplan, J. D.;

Dhariwal, P.; Neelakantan, A.; Shyam, P.; Sastry, G.; Askell,

A.; et al. 2020. Language models are few-shot learners. *Ad-*

*vances in neural information processing systems*, 33: 1877–

1901.

Brownlees, C. T.; and Gallo, G. M. 2006. Financial econo-

metric analysis at ultra-high frequency: Data handling con- *Computational statistics & data analysis*, 51(4):

cerns.

2232–2245.

Da, Z.; Engelberg, J.; and Gao, P. 2011. In search of atten-

tion. *The journal of finance*, 66(5): 1461–1499.

Das, A.; Kong, W.; Sen, R.; and Zhou, Y. 2024. A decoder-

only foundation model for time-series forecasting. In *Forty-*

*first International Conference on Machine Learning*.

Desai, A.; Freeman, C.; Wang, Z.; and Beaver, I. 2021.

Timevae: A variational auto-encoder for multivariate time

series generation. *arXiv preprint arXiv:2111.08095*.

Ding, X.; Mittal, A.; and Gopal, A. 2025. DELPHYNE: A

Pre-Trained Model for General and Financial Time Series.

*arXiv preprint arXiv:2506.06288*.

Engle, R. F. 1982. Autoregressive conditional heteroscedas-

ticity with estimates of the variance of United Kingdom in-

flation. *Econometrica: Journal of the econometric society*,

987–1007.

Flannery, M. J.; and Protopapadakis, A. A. 2002. Macroe-

conomic factors do influence aggregate stock returns. *The*

*review of financial studies*, 15(3): 751–782.

Gao, S.; Koker, T.; Queen, O.; Hartvigsen, T.; Tsiligkaridis,

T.; and Zitnik, M. 2024. Units: Building a unified time series

model. *arXiv e-prints*, arXiv–2403.

Garza, A.; Challu, C.; and Mergenthaler-Canseco, M. 2023.

TimeGPT-1. *arXiv preprint arXiv:2310.03589*.

Goswami, M.; Szafer, K.; Choudhry, A.; Cai, Y.; Li, S.; and

Dubrawski, A. 2024. Moment: A family of open time-series

foundation models. *arXiv preprint arXiv:2402.03885*.

Holtzman, A.; Buys, J.; Du, L.; Forbes, M.; and Choi, Y.

2019. The curious case of neural text degeneration. *arXiv*

*preprint arXiv:1904.09751*.

Kaplan, J.; McCandlish, S.; Henighan, T.; Brown, T. B.;

Chess, B.; Child, R.; Gray, S.; Radford, A.; Wu, J.; and

Amodei, D. 2020. Scaling laws for neural language mod-

els. *arXiv preprint arXiv:2001.08361*.

Kim, O.; and Verrecchia, R. E. 1991. Trading volume and *Journal of ac-*

price reactions to public announcements.

*counting research*, 29(2): 302–321.

Kirillov, A.; Mintun, E.; Ravi, N.; Mao, H.; Rolland, C.;

Gustafson, L.; Xiao, T.; Whitehead, S.; Berg, A. C.; Lo,

W.-Y.; et al. 2023. Segment anything. In *Proceedings of*

*the IEEE/CVF international conference on computer vision*,

4015–4026.

Kohli, R. K.; and Kohers, T. 1992. The week-of-the-month

effect in stock returns: The evidence from the S&P compos-

ite index. *Journal of economics and finance*, 16(2): 129–137.

Li, J.; Liu, Y.; Liu, W.; Fang, S.; Wang, L.; Xu, C.; and

Bian, J. 2024. MarS: a Financial Market Simulation Engine

Powered by Generative Foundation Model. *arXiv preprint*

*arXiv:2409.07486*.

Liu, Y.; Hu, T.; Zhang, H.; Wu, H.; Wang, S.; Ma, L.;

and Long, M. 2023. itransformer: Inverted transformers *arXiv preprint*

are effective for time series forecasting.

*arXiv:2310.06625*.

Liu, Y.; Qin, G.; Shi, Z.; Chen, Z.; Yang, C.; Huang, X.;

Wang, J.; and Long, M. 2025. Sundial: A Family of Highly *arXiv preprint*

Capable Time Series Foundation Models.

*arXiv:2502.00816*.

Liu, Y.; Wu, H.; Wang, J.; and Long, M. 2022. Non-

stationary transformers: Exploring the stationarity in time

series forecasting. *Advances in neural information process-*

*ing systems*, 35: 9881–9893.

Liu, Y.; Zhang, H.; Li, C.; Huang, X.; Wang, J.; and Long,

M. 2024. Timer: Generative pre-trained transformers are

large time series models. *arXiv preprint arXiv:2402.02368*.

Loshchilov, I.; and Hutter, F. 2017. Decoupled weight decay

regularization. *arXiv preprint arXiv:1711.05101*.

Mandelbrot, B.; et al. 1963. The variation of certain specu-

lative prices. *Journal of business*, 36(4): 394.

McKibbin, W.; Noland, M.; and Shuetrim, G. 2025. The

global economic effects of Trump’s 2025 tariffs. Technical

report, Peterson Institute for International Economics.

Nie, Y.; Nguyen, N. H.; Sinthong, P.; and Kalagnanam, J.

2022. A time series is worth 64 words: Long-term forecast-

ing with transformers. *arXiv preprint arXiv:2211.14730*.

Nison, S. 2001. *Japanese candlestick charting techniques:*

*a contemporary guide to the ancient investment techniques*

*of the Far East*. Penguin.

Ozenbas, D.; et al. 2008. Intra-day trading volume patterns

of equity markets: A study of US and European stock mar-

kets. *International Business & Economics Research Journal*

*(IBER)*, 7(8).

Podobnik, B.; Horvatic, D.; Petersen, A. M.; and Stanley,

H. E. 2009. Cross-correlations between volume change and

price change. *Proceedings of the National Academy of Sci-*

*ences*, 106(52): 22079–22084.

Rabanser, S.; Januschowski, T.; Flunkert, V.; Salinas, D.;

and Gasthaus, J. 2020. The effectiveness of discretization in

forecasting: An empirical study on neural time series mod-

els. *arXiv preprint arXiv:2005.10111*.

Radford, A.; Kim, J. W.; Hallacy, C.; Ramesh, A.; Goh, G.;

Agarwal, S.; Sastry, G.; Askell, A.; Mishkin, P.; Clark, J.;

et al. 2021. Learning transferable visual models from nat-

ural language supervision. In *International conference on*

*machine learning*, 8748–8763. PmLR.

Rasul, K.; Ashok, A.; Williams, A. R.; Khorasani, A.;

Adamopoulos, G.; Bhagwatkar, R.; Biloˇs, M.; Ghonia, H.;

Hassen, N.; Schneider, A.; et al. 2023. Lag-llama: Towards

foundation models for time series forecasting. In *R0-FoMo:*

*Robustness of Few-shot and Zero-shot Learning in Large*

*Foundation Models*.

Shi, F.; Luo, Z.; Ge, Y.; Yang, Y.; Shan, Y.; and Wang, L.

2025. Scalable Image Tokenization with Index Backpropa-

gation Quantization. arXiv:2412.02692.

Su, J.; Ahmed, M.; Lu, Y.; Pan, S.; Bo, W.; and Liu, Y. 2024.

Roformer: Enhanced transformer with rotary position em-

bedding. *Neurocomputing*, 568: 127063.

Talukder, S.; Yue, Y.; and Gkioxari, G. 2024. Totem: Tok-

enized time series embeddings for general time series anal-

ysis. *arXiv preprint arXiv:2402.16412*.

Van Den Oord, A.; Vinyals, O.; et al. 2017. Neural dis-

crete representation learning. *Advances in neural informa-*

*tion processing systems*, 30.

Wang, S.; Wu, H.; Shi, X.; Hu, T.; Luo, H.; Ma, L.; Zhang,

J. Y.; and Zhou, J. 2024a. Timemixer: Decomposable mul*arXiv preprint*

tiscale mixing for time series forecasting.

*arXiv:2405.14616*.

Wang, Y.; Lin, Z.; Teng, Y.; Zhu, Y.; Ren, S.; Feng, J.;

and Liu, X. 2025. Bridging continuous and discrete to*arXiv preprint*

kens for autoregressive visual generation.

*arXiv:2503.16430*.

Wang, Y.; Wu, H.; Dong, J.; Liu, Y.; Long, M.; and Wang, J.

2024b. Deep time series models: A comprehensive survey

and benchmark. *arXiv preprint arXiv:2407.13278*.

Wang, Y.; Wu, H.; Dong, J.; Qin, G.; Zhang, H.; Liu, Y.;

Qiu, Y.; Wang, J.; and Long, M. 2024c. Timexer: Empower-

ing transformers for time series forecasting with exogenous

variables. *arXiv preprint arXiv:2402.19072*.

Wheeler, A.; and Varner, J. D. 2024. MarketGPT: Develop-

ing a Pre-trained transformer (GPT) for Modeling Financial

Time Series. *arXiv preprint arXiv:2411.16585*.

Woo, G.; Liu, C.; Kumar, A.; Xiong, C.; Savarese, S.; and

Sahoo, D. 2024. Unified Training of Universal Time Series

Forecasting Transformers. In *International Conference on*

*Machine Learning*, 53140–53164. PMLR.

Wu, H.; Hu, T.; Liu, Y.; Zhou, H.; Wang, J.; and Long, M.

2022. Timesnet: Temporal 2d-variation modeling for gen-

eral time series analysis. *arXiv preprint arXiv:2210.02186*.

Xiaoming, S.; Shiyu, W.; Yuqi, N.; Dianqi, L.; Zhou, Y.;

Qingsong, W.; and Jin, M. 2025. Time-MoE: Billion-Scale

Time Series Foundation Models with Mixture of Experts.

In *ICLR 2025: The Thirteenth International Conference*

*on Learning Representations*. International Conference on

Learning Representations.

Xiong, R.; Yang, Y.; He, D.; Zheng, K.; Zheng, S.; Xing,

C.; Zhang, H.; Lan, Y.; Wang, L.; and Liu, T. 2020. On

layer normalization in the transformer architecture. In *In-*

*ternational conference on machine learning*, 10524–10533.

PMLR.

Xu, Y.; Liu, A.; Hao, J.; Li, Z.; Meng, S.; and Zhang, G.

2024. PLUTUS: A Well Pre-trained Large Unified Trans-

former can Unveil Financial Time Series Regularities. *arXiv*

*preprint arXiv:2408.10111*.

Yang, X.; Liu, W.; Zhou, D.; Bian, J.; and Liu, T.-Y. 2020.

Qlib: An ai-oriented quantitative investment platform. *arXiv*

*preprint arXiv:2009.11189*.

Yao, Q.; Yang, C.-H. H.; Jiang, R.; Liang, Y.; Jin, M.; and

Pan, S. 2024. Towards Neural Scaling Laws for Time Series

Foundation Models. *arXiv preprint arXiv:2410.12360*.

Yoon, J.; Jarrett, D.; and Van der Schaar, M. 2019. Time-

series generative adversarial networks. *Advances in neural*

*information processing systems*, 32.

Yu, L.; Lezama, J.; Gundavarapu, N. B.; Versari, L.; Sohn,

K.; Minnen, D.; Cheng, Y.; Birodkar, V.; Gupta, A.; Gu, X.;

et al. 2023. Language Model Beats Diffusion–Tokenizer is

Key to Visual Generation. *arXiv preprint arXiv:2310.05737*.

Yuan, X.; and Qiao, Y. 2024. Diffusion-ts: Interpretable dif*arXiv preprint*

fusion for general time series generation.

*arXiv:2403.01742*.

Zeng, A.; Chen, M.; Zhang, L.; and Xu, Q. 2023. Are trans-

formers effective for time series forecasting? In *Proceedings*

*of the AAAI conference on artificial intelligence*, 9, 11121–

11128.

Zhang, B.; and Sennrich, R. 2019. Root mean square layer

normalization. *Advances in Neural Information Processing*

*Systems*, 32.

Zhang, L.; and Hua, L. 2025. Major Issues in High-

Frequency Financial Data Analysis: A Survey of Solutions.

*Mathematics*, 13(3): 347.

Zhao, Y.; Xiong, Y.; and Kr ̈ahenb ̈uhl, P. 2024. Image and

video tokenization with binary spherical quantization. *arXiv*

*preprint arXiv:2406.07548*.

Zhou, T.; Ma, Z.; Wen, Q.; Wang, X.; Sun, L.; and Jin, R.

2022. Fedformer: Frequency enhanced decomposed trans- In *International*

former for long-term series forecasting.

*conference on machine learning*, 27268–27286. PMLR.

Zhu, Y.; Li, B.; Xin, Y.; and Xu, L. 2024. Addressing repre-

sentation collapse in vector quantized models with one lin-

ear layer. *arXiv preprint arXiv:2411.02038*.

## Overview of Appendix

This appendix provides supplementary materials to support

the main paper. We detail our data preprocessing pipeline,

model and training configurations, experimental setups for

all tasks, and present additional results including hyperpa-

rameter sensitivity analyses, full result tables, and forecast-

ing showcases.

## A Related Work Time Series Tokenization

The recent success of large, token-based models has spurred

a growing interest in discretizing continuous time series.

This tokenization process is pivotal for adapting such archi-

tectures for time series analysis, yet dedicated research in

this area remains sparse. Early efforts like Chronos (Ansari

et al. 2024) employ scaling and uniform quantization, while

TOTEM (Talukder, Yue, and Gkioxari 2024) utilizes a

Vector Quantized Variational Autoencoder (VQ-VAE) (Van

Den Oord, Vinyals et al. 2017)—a seminal approach that

maps encoder outputs to learned discrete latent codes—for

codebook-based tokenization. Given this nascent landscape,

we draw inspiration from the more mature field of visual to-

kenization. Beyond the foundational VQ-VAE, innovations

include Lookup-Free Quantization (LFQ) (Yu et al. 2023),

achieving high-fidelity reconstruction via an implicit code-

book without explicit lookups. Binary Spherical Quantiza-

tion (BSQ) (Zhao, Xiong, and Kr ̈ahenb ̈uhl 2024) advances

implicit codebooks using spherical projection for an expo-

nentially growing vocabulary, offering bounded quantiza-

tion error and improved trainability over LFQ. Further, In-

dex Backpropagation Quantization (IBQ) (Shi et al. 2025)

tackles codebook collapse by making all code entries dif-

ferentiable, enabling stable joint optimization of large-scale

codebooks and the visual encoder. While primarily designed

for visual data, these methods can also be applied to dis-

cretize general multivariate time series.

## General-Purpose Time Series Foundation Models

The paradigm of time series analysis has recently been re-

shaped by Time Series Foundation Models (TSFMs), draw-

ing inspiration from the success of Large Language Models

in leveraging massive pre-trained Transformers. These mod-

els are trained on vast, multi-domain corpora—some with

over a hundred billion data points—to achieve remarkable

zero-shot or few-shot performance on general forecasting

benchmarks. This versatility is enabled by diverse architec-

tures, including decoder-only models like Lag-Llama (Ra-

sul et al. 2023), TimesFM (Das et al. 2024), Timer (Liu

et al. 2024), Time-MoE (Xiaoming et al. 2025), and Sum-

dial (Liu et al. 2025); encoder-only frameworks like MO-

MENT (Goswami et al. 2024) and Moirai (Woo et al.

2024); encoder-decoder structures such as TimeGPT (Garza,

Challu, and Mergenthaler-Canseco 2023); and models with

modified Transformer blocks for multi-task learning like

UniTS (Gao et al. 2024). At the input level, they employ

generic representations such as direct value patching (e.g.,

TimesFM (Das et al. 2024), MOMENT (Goswami et al.

2024)), value quantization into a fixed vocabulary (e.g.,

Chronos (Ansari et al. 2024)), or treating consecutive time

points as tokens (e.g., Timer (Liu et al. 2024)). Several of

these models also extend to probabilistic forecasting (e.g.,

Lag-Llama (Rasul et al. 2023), Moirai (Woo et al. 2024),

Chronos (Ansari et al. 2024) and Sumdial (Liu et al. 2025)). However, the very generality that drives their success on

broad benchmarks becomes a limitation in specialized do-

mains. To provide a concrete comparison, we summarize

key attributes of prominent TSFMs in Table 3. A important

observation from the table is the minuscule proportion of fi-

nancial data within the pre-training corpora of these general-

purpose models, with most dedicating less than 1% of their

data to this domain. This data imbalance means that the

unique structural properties, non-stationarity, and complex

dynamics of financial K-line sequences are largely over-

looked or averaged out during pre-training, often resulting

in suboptimal performance for financial tasks. To address

this fundamental gap in pre-training, we introduce Kronos,

a foundation model built from the ground up on a massive

corpus composed exclusively of financial K-line data.

## Financial Time Series Foundation Models

The development of foundation models specifically for fi-

nance time series is a nascent but rapidly growing field.

These efforts can be divided into two main streams. The

first focuses on general financial time series, including K-

line data. For instance, PLUTUS (Xu et al. 2024) introduces

an invertible embedding and multi-scale temporal attention,

pre-trained on massive datasets to uncover market regular-

ities. DELPHYNE (Ding, Mittal, and Gopal 2025) is de-

signed explicitly to counteract the negative transfer from

non-financial data. While promising, neither of these works

has released their code or models, precluding direct empiri-

cal comparison. The second stream targets order flow data,

where models like MarketGPT (Wheeler and Varner 2024)

and MarS (Li et al. 2024) act as generative engines for real-

istic market simulation. These pioneering efforts validate the

value of domain-specific pre-training. However, K-line data

possesses broader applicability than order flow, as it is read-

ily available across all markets and suitable for diverse time

horizons where order flow data is often inaccessible. Despite

its central importance, a versatile and open-source founda-

tion model for K-line analysis remains a notable gap. We

introduce Kronos to fill this void, offering a unified, scalable

framework designed specifically for financial K-line data.

B **Dataset Details**

**Data Preprocessing and Cleaning**

This section details the preprocessing and cleaning pipeline

applied to the large-scale K-line dataset used for pre-

training. The dataset is aggregated from over 40 exchanges

across more than 30 countries, comprising a diverse range

of asset classes at multiple temporal frequencies (1-minute

to weekly). A statistical overview is provided in Table 13.

The integrity of large-scale pre-training is contingent upon

high-quality input data. Raw K-line series, however, are fre-

quently contaminated by artifacts stemming from low liq-

uidity, price limits, or data feed errors. To mitigate the im-

![Table 3](assets/kronos-a-foundation-model-for-the-language-of-financial-markets-4867bae3/table-03.png)

Table 3: Comparison of time series foundation models. The table highlights architectural choices, tokenization methods, prob-

abilistic forecasting capabilities, and the estimated proportion of financial data in their pre-training corpora.

![Table 4](assets/kronos-a-foundation-model-for-the-language-of-financial-markets-4867bae3/table-04.png)

Table 4: Frequency-specific parameters for the low-quality

data filtering pipeline. Thresholds are adjusted to reflect the

distinct dynamics of different time frequencies.

pact of such issues, we implement a rigorous, two-stage

pipeline designed to process missing values and filter out

low-quality data segments.

## Missing Value Processing

We employ a field-specific

strategy to handle missing values, which are typically rep-

resented as ‘NaN’ (Not a Number) or ‘Inf’ (Infinity).

• **Price Fields (Open, High, Low, Close):** For pricerelated fields, we treat missing values as hard boundaries. Inspired by TimeMOE (Xiaoming et al. 2025), we partition the time series into contiguous, valid sub-sequences at each occurrence of a missing price value. This approach ensures that each resulting segment maintains its internal temporal integrity without unwarranted imputation.

• **Volume and Amount Fields:** In contrast, for volume and amount fields, which primarily serve as auxiliary covariates, we impute missing values with zero. To enhance model robustness to sparse or unavailable volumetric data, we introduce a regularization technique: during training, both volume and amount are randomly set to zero for 5% of the input samples. This encourages the model to learn to make effective predictions from price information alone.

Algorithm 1: Low-Quality Segment Filtering Pipeline

**Input:** Raw K-line series Sraw, Parameter set Θ for a given frequency (from Table 4) **Output:** A set of clean K-line segments C 1: **function** FILTERLOWQUALITYSEGMENTS(Sraw, Θ) C ←∅ ▷Initialize the set of final clean segments 2: Sinitial ←PartitionByPriceJumps(Sraw, Θjump) ▷ 3: Split by structural breaks **for all** segment S in Sinitial **do** 4: Milliquid ←FlagConsecutiveIlliquid(S, Θilliquid) 5: ▷Identify illiquid periods ← Mstagnant 6: FlagConsecutiveStagnant(S, Θstagnant) ▷Identify stagnant periods Minvalid ←Milliquid ∨Mstagnant ▷Combine 7: masks for all invalid points Sclean ←ExtractValidSubsequences(S, Minvalid) 8: ▷Split segment on invalid boundaries **for all** subsequence Ssub in Sclean **do** 9: **if** Length(Ssub) ≥Θmin len **then**

10: C ←C ∪{Ssub} ▷Add valid,

11: sufficiently long segment **end if**

12: **end for** **end for** **return** C

16: **end function**

13:

14:

15:

## Low-Quality Segment Filtering

Beyond addressing dis-

crete missing values, our pipeline systematically identifies

and removes entire segments of low-quality data. This is

achieved through a multi-stage filtering process where tol-

erance thresholds are dynamically adjusted according to the

data’s temporal frequency, as detailed in Table 4. The pro-

cedure, formalized in Algorithm 1, consists of the following

steps:

• **Structural Break Segmentation.** The initial filtering stage partitions the series based on significant price discontinuities. We identify these breaks by calculating the relative price jump between the previous bar’s close and the current bar’s open (|opent/closet−1−1|). If this jump exceeds a frequency-specific threshold, the sequence is

split. This step effectively isolates artifacts arising from events such as contract rollovers, stock splits, or dividend distributions.

• **Filtering of Illiquid Periods.** Within each segment from the previous step, we screen for periods of sustained illiquidity. A bar is deemed illiquid if its trading volume is zero or near-zero. If the number of consecutive illiquid bars exceeds a frequency-dependent threshold, the corresponding period is flagged as invalid.

• **Filtering of Price Stagnation.** We apply a similar method to filter periods of price stagnation, where the closing price remains constant over an extended duration. This often indicates potential data feed issues or market inactivity. If the length of a stagnant streak surpasses its frequency-specific tolerance, it is also flagged as an invalid period.

• **Final Segment Validation.** After flagging all illiquid and stagnant periods, the initial segments are further split at the boundaries of these flagged regions. Finally, only the resulting sub-segments that meet the frequency-specific minimum length requirement (Θmin len in Table 4) are retained for the final pre-training dataset. This ensures each sample is sufficiently long to support meaningful model learning.

## C Implementation Details

In this section, we provide further details on the implemen-

tation of Kronos, covering data preprocessing, model archi-

tecture, and configurations for training and inference.

## Input Preprocessing

Each input K-line sequence x = (x1, x2, . . . , xT ), where

xt ∈RD, is normalized in a two-step procedure before be-

ing passed to the tokenizer. First, we apply z-score normal-

ization independently to each of the D feature dimensions

(e.g., Open, High, Low, Close, Volume and Amount). Sec-

ond, to mitigate the potential impact of extreme outliers on

training stability, the normalized values are clipped to the

range \[−5, 5\]. This process ensures that all input features

have a consistent scale while preserving the model’s robust-

ness against anomalous data points.

**Model Architecture**

**Temporal Embeddings.** To capture cyclical patterns in-

herent in financial markets, such as intraday, weekly, and

monthly seasonality (Ozenbas et al. 2008; Kohli and Ko-

hers 1992), we incorporate learnable temporal embed-

dings. We extract five time-related features for each K-

line entry: minute-of-day, hour-of-day, day-of-week, day-

of-month, and month-of-year. Each feature is mapped to a

dense vector via a dedicated embedding layer. These tem-

poral embeddings are summed and then added to the input

representation of each corresponding token, providing the

model with explicit temporal context.

**K-line Tokenization.** The tokenizer’s autoencoder is de-

signed to be lightweight. The encoder and decoder each con-

sist of 3 Transformer layers, with a model dimension of 256,

a feed-forward network dimension of 512, and 4 attention

heads. Following the official open-source implementation of

BSQ, we configure the key quantization hyperparameters as

follows: a commitment weight β = 0.05, entropy penalty

weights γ0 = 1.0 and γ = 1.1, and an overall entropy scale

ζ = 0.05. The balancing hyperparameter λ for the quantiza-

tion loss in our objective is set to 1. The quantization group

size is set to 5 for tractable entropy computation.

**Transformer Block Architecture.** To encode the sequen-

tial nature of the data, we employ causal self-attention with

Rotary Position Embeddings (RoPE) (Su et al. 2024), which

injects relative positional information. The attention opera-

tion is formulated as follows:

![Equation 13](assets/kronos-a-foundation-model-for-the-language-of-financial-markets-4867bae3/eq-13.png)

Attention(Q, K, V ) = CausalMask

where dk is the dimension of the key vectors, and

CausalMask prevents attending to future positions. The ma-

trices Q′and K′represent the original query and key

matrices with RoPE transformations applied. Furthermore,

we adopt the Pre-Layer Normalization (Pre-LN) (Xiong

et al. 2020) to improve training stability, specifically

utilizing Root Mean Square Layer Normalization (RM-

SNorm) (Zhang and Sennrich 2019) for its computational

efficiency and performance.

## Training Configuration

The training hyperparameters are carefully selected for each

model size to ensure a stable pre-training process. As model

scale increases, we decrease the peak learning rate and

dropout probability while increasing the weight decay. We

employ the AdamW optimizer (Loshchilov and Hutter 2017)

and a cosine learning rate schedule with a linear warm-up

phase. The learning rate warms up from 10% of its peak

value over the first 15,000 training steps. Table 5 details the

specific hyperparameter settings for each model variant.

## Inference Hyperparameters

The generation process at inference time is controlled by

temperature scaling (T) and nucleus (top-p) sampling. The

optimal choice of these hyperparameters is task-dependent.

For example, forecasting tasks generally benefit from lower

temperatures to reduce randomness, whereas generative

tasks may require higher temperatures to increase diversity.

A detailed analysis of hyperparameter sensitivity is available

in Appendix E. The inference hyperparameters used for each

task are detailed in Table 6.

## Pre-training Data Rebalancing

The raw pre-training corpus exhibits a natural imbalance

across asset classes, with equities being more prevalent

than cryptocurrencies, futures, and foreign exchange (forex)

assets. To prevent potential underfitting on these less-

represented classes, we apply strategic resampling to the

training data. Specifically, we increase the sampling weights

https://github.com/zhaoyue-zephyrus/bsq-vit

![Table 5](assets/kronos-a-foundation-model-for-the-language-of-financial-markets-4867bae3/table-05.png)

Table 5: Hyperparameter configurations for the Kronos model series. All models are trained with the AdamW optimizer.

![Table 6](assets/kronos-a-foundation-model-for-the-language-of-financial-markets-4867bae3/table-06.png)

Table 6: Inference hyperparameters for downstream tasks. T denotes the temperature for sampling, Top-p controls nucleus

sampling, and N is the number of inference samples generated for each test instance.

for data from crypto, futures, and forex markets. This rebal-

ancing ensures the model gains more balanced exposure to

the diverse dynamics across different financial instruments.

## D Experimental Design and Implementation

In this section, we present the comprehensive experimental

design and implementation for the evaluation of Kronos. We

begin by outlining the core evaluation tasks and their corre-

sponding metrics. Next, we introduce the suite of baseline

models used for comparison and detail their specific config-

urations. Finally, we provide a detailed account of the imple-

mentation for each experimental task, covering the datasets,

parameters, and specific protocols used in our evaluation.

## Tasks and Evaluation Metrics

We evaluate Kronos on a diverse set of tasks that are central

to quantitative finance. The tasks and their respective evalu-

ation metrics are as follows:

• **Price Series Forecasting:** We assess the model’s ability to predict future price series. Performance is measured by the Information Coefficient (IC) and Rank Information Coefficient (RankIC) between the predicted and actual values.

• **Return Forecasting:** Similarly, we evaluate the model’s proficiency in forecasting asset returns, also using IC and RankIC as the metrics to gauge predictive accuracy.

• **Realized Volatility Forecasting:** We use the model’s high-frequency forecasts to estimate realized volatility. The accuracy of these estimations is evaluated using Mean Absolute Error (MAE) and the Coefficient of Determination (R2).

• **Synthetic K-line Generation:** Following established practices in time series generation (Yoon, Jarrett, and Van der Schaar 2019), we assess the quality of synthetic K-line sequences from three perspectives: *diversity*, assessing how well the generated samples cover the distribution of the real data; *fidelity*, assessing whether synthetic samples are indistinguishable from real data; and

*usefulness*, evaluating if synthetic data is as effective as real data for downstream predictive tasks (i.e., the Trainon-Synthetic, Test-on-Real paradigm).

• **Investment Simulation:** To measure the practical applicability of the model’s forecasts, we perform backtesting simulations. The performance is reported using Annualized Excess Return (AER) and Information Ratio (IR).

## Baselines and Configurations

For a rigorous evaluation, we benchmark Kronos against a

comprehensive suite of 25 baseline models. These models

are selected from prior works (e.g., (Xiaoming et al. 2025;

Wang et al. 2024b; Yuan and Qiao 2024)) to represent a di-

verse range of established and state-of-the-art approaches

across different paradigms. They are organized into four dis-

tinct groups:

• **Full-shot Time Series Models:** This category consists of modern, non-pre-trained time series models that are trained from scratch on the specific downstream task. It includes TimeXer (Wang et al. 2024c), Times- Net (Wu et al. 2022), TimeMixer (Wang et al. 2024a), PatchTST (Nie et al. 2022), Non-stationary Transformer (NSTransformer) (Liu et al. 2022), DLinear (Zeng et al. 2023), FEDformer (Zhou et al. 2022), and iTransformer (Liu et al. 2023).

• **Zero-shot Time Series Models:** This group comprises large-scale, pre-trained foundation models designed for general time series analysis. The baselines are TimeMOE (Xiaoming et al. 2025), Moirai (Woo et al. 2024), TimesFM (Das et al. 2024), Moment (Goswami et al. 2024), and Chronos (Ansari et al. 2024), which we evaluate in a zero-shot setting.

• **Econometric Volatility Models:** For the volatility forecasting task, we include established econometric models as specialized baselines, namely ARCH (Engle 1982) and GARCH (Bollerslev 1986).

• **Generative Time Series Models:** For the K-line generation task, we compare Kronos against mod-

els representing three mainstream generative architectures: DiffusionTS (diffusion-based) (Yuan and Qiao 2024), TimeVAE (VAE-based) (Desai et al. 2021), and TimeGAN (GAN-based) (Yoon, Jarrett, and Van der Schaar 2019).

**Full-shot Time Series Models.** For all non-pre-trained deep

learning models, we employ a composite loss function that

combines Mean Squared Error (MSE) with an Information

Coefficient (IC) term. We find this objective empirically im-

proves predictive performance on financial tasks compared

to using MSE alone, as it directly rewards the model for cap-

turing the directional accuracy of price movements. The loss

function is defined as:

![Equation 14](assets/kronos-a-foundation-model-for-the-language-of-financial-markets-4867bae3/eq-14.png)

(10)

where yi and ˆyi are the true and predicted sequences for the

i-th feature, respectively, M is the number of features, H is

the prediction horizon, and λ is a balancing hyperparameter,

set to 4 in our experiments. All models are trained with a batch size of 256 and an

Adam optimizer with a learning rate of 5 × 10−4. We train

for a maximum of 12 epochs, employing an early stopping

mechanism with a patience of 3 epochs based on the val-

idation loss. For each model, we test two sets of hyperpa-

rameters corresponding to smaller and larger model sizes to

ensure a fair and robust comparison. The configuration that

yields the best performance on the validation set is selected

for final evaluation. For DLinear, instead of varying model

dimensions, we evaluate two configurations based on its ‘in-

dividual’ parameter: one where a single linear layer is shared

across all variates (‘individual=False’) and another where

a separate linear layer is trained for each variate (‘individ-

![Table 7](assets/kronos-a-foundation-model-for-the-language-of-financial-markets-4867bae3/table-07.png)

Table 7: Hyperparameter configurations for the baseline

models. Values for the two evaluated sets are separated by

a slash (/). We detail the number of layers, model dimension

(dmodel), feed-forward dimension (dff), and the number of

attention heads.

**Econometric Volatility Models.** For the specialized volatil-

ity forecasting baselines, we follow standard econometric

practices for model selection.

• **ARCH**: For each time series, we fit ARCH models with lag orders p ∈{1, 2, 3}. The model with the lowest Bayesian Information Criterion (BIC) is selected for

forecasting. The BIC penalizes model complexity, helping to prevent overfitting.

• **GARCH**: We perform a grid search over the lag orders for both the autoregressive term (p) and the moving average term (q), with p, q ∈{1, 2, 3}. Similar to ARCH, the GARCH(p,q) model with the minimum BIC is chosen as the final model for that series.

## Task Implementation Details

Below, we describe the specific setups for each of our eval-

uation tasks.

## Forecasting Task Setup

The pre-training data for Kronos

extends up to June 2024. Consequently, our test period for

all tasks begins in July 2024 to ensure a strict temporal sep-

aration between training and evaluation. We select a diverse

set of assets and K-line frequencies to rigorously test model

generalization.

## Assets

We evaluate on three major asset classes: • **Stocks:** To test both in-distribution and out-of-distribution generalization, we use data from nine global stock exchanges. – *In-distribution exchanges:* Shanghai (XSHG), NAS- DAQ (XNAS), Japan (XJPX), India (XNSE), Korea (XKRX), and Hong Kong (XHKG). – *Out-of-distribution exchanges:* Indonesia (XIDX), Malaysia (XKLS), and Taiwan (XTAI). • **Cryptocurrency:** All spot trading pairs available on the Binance exchange. • **Forex:** A comprehensive dataset of over 1,000 foreign exchange pairs.

For cryptocurrency and forex assets, we intentionally ex-

clude volume and amount fields, providing only the OHLC

price series. This setup tests the models’ ability to make pre-

dictions based solely on price dynamics, a common scenario

where reliable volume data is unavailable.

## Frequencies and Horizons

We test on a range of K-line

frequencies, again including both in-distribution and out-of-

distribution settings. For each frequency, we define look-

back and forecast horizons that are relevant to practical ap-

plications in quantitative finance. These settings are detailed

in Table 8.

## Metric Calculation Details

• **Price Series Forecasting:** For each sample, the IC and RankIC are calculated between the predicted and true series for each of the four price channels (Open, High, Low, Close). The final reported metrics are the average across these four channels.

• **Return Forecasting:** We define the predicted return ˆr based on the last value of the predicted close price sequence ˆpt+H and the last value of the historical close price sequence pt:

![Equation 15](assets/kronos-a-foundation-model-for-the-language-of-financial-markets-4867bae3/eq-15.png)

![Table 8](assets/kronos-a-foundation-model-for-the-language-of-financial-markets-4867bae3/table-08.png)

Table 8: Look-back and forecast horizon settings for each

K-line frequency in the forecasting tasks.

The IC and RankIC are then computed between the vector of predicted returns and the vector of actual returns for all samples within a given asset class and frequency.

• **Realized Volatility Forecasting:** We estimate the realized volatility from a high-frequency price series. Using the model’s predicted closing prices {ˆpi}H i=1over the forecast horizon, the realized volatility is calculated as the sum of squared log returns:

![Equation 16](assets/kronos-a-foundation-model-for-the-language-of-financial-markets-4867bae3/eq-16.png)

![Equation 17](assets/kronos-a-foundation-model-for-the-language-of-financial-markets-4867bae3/eq-17.png)

We then compute the Mean Absolute Error (MAE) and

Coefficient of Determination (R2) between the predicted

and actual realized volatilities across all samples.

## Synthetic K-line Generation Setup

## Datasets and Generation Parameters

We use data

from two stock exchanges (in-distribution XSHG and out-

of-distribution XTAI), as well as the cryptocurrency and

forex datasets. We evaluate generation on two frequencies:

15-minute and daily. For the 15-minute frequency, we use a

look-back window of 120 and generate a future sequence of

length 96. For the daily frequency, the look-back is 96 and

the generation horizon is 35. For each asset-frequency pair,

we generate 6,000 synthetic sequences for evaluation.

## Evaluation Metrics

• **Discriminative Score:** To assess the fidelity of the generated data, we employ a post-hoc LSTM-based classifier to distinguish between real and synthetic sequences. The classifier consists of a single LSTM layer with a hidden dimension of 32. For training, we construct a balanced dataset of 6,000 samples (3,000 real, 3,000 synthetic) and a held-out test set of the same size and composition. The model is trained for 20 epochs with a batch size of 64, using the Adam optimizer (learning rate = 0.0005) and the binary cross-entropy (BCE) loss function. The Discriminative Score is defined as the classification error on the test set. A score approaching 0.5 indicates higher fidelity, signifying that the classifier struggles to differentiate generated data from real data.

• **Usefulness (TSTR):** To measure the practical usefulness of the synthetic data, we adopt the Train-on-Synthetic, Test-on-Real (TSTR) methodology. We train a post-hoc LSTM prediction model to forecast a future K-timestep window given a historical one. This model comprises two LSTM layers with a hidden dimension of 64. It is trained exclusively on 6,000 generated synthetic sequences for 20 epochs using the Adam optimizer (learning rate = 0.001) and a batch size of 64, with the Mean Squared Error (MSE) loss as the objective function. The look-back and horizon windows are set to (80, 16) for 15-minute data and (30, 5) for daily data, respectively. The trained model is then evaluated on the original, real test data. The final usefulness score is reported as the average Information Coefficient (IC) and Rank Information Coefficient (RankIC) of the predicted price series.

## Investment Simulation Setup

To evaluate the practical

profitability of Kronos and other baselines in real-world

markets, we conduct an investment simulation on the Chi-

nese A-share market. For simplicity, regarding the Zero-shot

Time Series Models, we only select the largest-sized model

from each family for comparison.

## Data

Our empirical analysis utilizes daily market data

for the Chinese A-share market, sourced from the Qlib plat-

form (Yang et al. 2020), an open-source framework for

quantitative finance. To promote transparency and repro-

ducibility, we apply no additional filtering or preprocessing

to the data, using it in its original, unprocessed state. Further-

more, we conduct all backtesting simulations within the Qlib

framework. This approach leverages its integrated backtest-

ing engine to ensure a standardized and consistent evaluation

protocol for all models under review.

We employ the top-k/drop-n portfolio con- **Strategy**

struction strategy. On each trading day, all stocks in the in-

vestment universe are ranked based on their predicted return

signal. An equal-weight portfolio is formed by taking long

positions in the top k stocks. To manage turnover and trad-

ing costs, a maximum of n stocks are bought or sold daily,

and a minimum holding period of 5 days is enforced for all

positions.

## Signal and Backtest

The predictive signal is formu-

lated as an expected return derived from a multi-step price

forecast over a horizon of H days. This signal generation

pipeline is applied uniformly to all models under evaluation,

including Kronos and the baselines, to ensure a fair com-

parison. For any given stock on trading day t, a sequence of

forecasted closing prices for the subsequent H days, denoted

as {ˆpt+i}H i=1, is first generated by the respective model. The

signal, which we term the H-day average expected return

(Rt→t+H), is then calculated by comparing the arithmetic

mean of these forecasted prices to the current closing price

pt:

![Equation 18](assets/kronos-a-foundation-model-for-the-language-of-financial-markets-4867bae3/eq-18.png)

![Figure 8](assets/kronos-a-foundation-model-for-the-language-of-financial-markets-4867bae3/figure-06.png)

Figure 8: Sensitivity analysis of Kronos’s performance on downstream tasks with respect to inference sampling hyperparame-

ters. (a) Varying temperature T while keeping top-p = 0.9 fixed. (b) Varying top-p while keeping temperature T = 1.0 fixed.

Optimal values, indicated by red dashed lines, are task-dependent, highlighting different requirements for precision versus di-

versity.

In our experiments, we set the forecast horizon to H = 10.

All price forecasts are generated using daily K-line data with

a 90-day look-back window. This methodology is designed

to produce a robust signal by averaging the forecasted price

path, thereby mitigating the influence of short-term predic-

tion noise and capturing the underlying trend more effec-

tively. Backtests are performed on the constituents of the CSI

300 and CSI 800 indices. These indices are chosen as they

represent two key segments of the Chinese A-share market:

the CSI 300 comprises large-cap, highly liquid stocks, while

the CSI 800 provides broader market coverage by including

both large- and mid-cap stocks. This allows for a compre-

hensive assessment of the model’s performance across dif-

ferent market segments.

## Parameters and Costs

For the CSI 300 index, we set

k = 50 and n = 5. For the broader CSI 800 index, we set

k = 200 and n = 10. The relatively large portfolio sizes

are chosen to ensure diversification and produce more stable

backtesting results, reducing the influence of idiosyncratic

stock movements. To ensure a realistic performance assess-

ment, a conservative transaction cost of 0.15% is applied to

each trade.

## Details of Ablation Study Baselines

To investigate the architectural choices of Kronos, we design

three baseline variants for our ablation study (Table 2). Each

variant targets a different modeling paradigm, allowing us

to isolate the benefits of our proposed discrete, sequential

framework. Below we provide a detailed description of each

model.

**Direct-AR.** This model serves as a standard autoregressive

forecasting baseline in the continuous space. Given a se-

quence of input features {x1, . . . , xT }, each feature vector

xt ∈RDis first mapped to a higher-dimensional embed-

ding via a linear projection. The sequence of embeddings

is then processed by a Transformer decoder backbone. The

model is trained to directly predict the value of the next time

step, ˆxT +1, from the historical context. The training objec-

tive is to minimize the Mean Squared Error (MSE) between

the predicted and ground-truth values. This approach rep-

resents the most common regression-based formulation for

time series forecasting.

**Prob-AR.** This is a probabilistic forecasting model oper-

ating in the continuous space. Following established prac-

tices (Yao et al. 2024), instead of a point estimate, Prob-AR

predicts the parameters of a probability distribution for the

next time step. We use a mixture of four Student-t distri-

butions to model the predicted distribution. The probability

density function (PDF) for a random variable x following a

single Student-t distribution is:

![Equation 19](assets/kronos-a-foundation-model-for-the-language-of-financial-markets-4867bae3/eq-19.png)

![Figure 9](assets/kronos-a-foundation-model-for-the-language-of-financial-markets-4867bae3/figure-07.png)

40%

30%

20%

10%

0%

10%

20.0%

15.0%

10.0%

5.0%

0.0%

5.0%

10.0%

Figure 9: Cumulative return curves of backtest using signals generated by different models.

where ν \> 0, µ ∈R, and σ \> 0 are the degrees of

freedom, location, and scale parameters, respectively, and

Γ(·) is the gamma function. The model employs indepen-

dent linear layers to predict the parameters for each of the

four components—degrees of freedom (νk), location (µk),

scale (σk), and mixture weights (wk). To ensure parameter

validity, a softplus transformation is applied to νk and σk

to enforce positivity, and a softmax function is applied to

the weights wk to ensure they form a valid probability dis-

tribution. The model is trained by minimizing the Negative

Log-Likelihood (NLL) of the true value under the predicted

mixture distribution.

**Kronos-Parallel.** This variant is a direct ablation of the

sequential subtoken generation mechanism within Kronos.

While it shares the same input quantization and discrete pre-

diction space as Kronos, it removes the intra-block module.

After the Transformer backbone produces a context vector

from the input history, a single prediction head is used to

concurrently predict the logits for both subtokens of the next

time step. The training objective is the sum of the cross-

entropy losses for each subtoken, optimized jointly.

## Experimental Environment

All experiments are conducted within a Kubernetes (k8s)

cluster. For all computational tasks, we utilize three iden-

tical pods. Each pod is provisioned with a dedicated set of

resources comprising 96 CPU cores (Intel Xeon Gold 6330

@ 2.00 GHz), 200 GB of system memory (RAM), and eight

NVIDIA GeForce RTX 4090D GPUs. This configuration

provides a total of 24 GPUs, which are collectively em-

ployed for model training and all subsequent evaluations. The software environment is containerized and standard-

ized across all pods. The primary components and their ver-

sions are detailed below:

• **Operating System:** Ubuntu 24.04.1 LTS

• **Software versions:** Python 3.13.2, PyTorch 2.7.0, NumPy 1.26.2, Pandas 2.2.2, Matplotlib 3.9.3, Hugging Face Hub (‘huggingface hub’) 1.57.4

E **Additional Results**

**Impact of Inference Sampling Hyperparameters**

The autoregressive generation process of Kronos is gov-

erned by sampling strategies that introduce controlled

stochasticity, namely temperature scaling (T) and top-p

(nucleus) sampling. The choice of these hyperparameters

can significantly influence model performance on different

downstream tasks. To provide guidance on their optimal set-

tings, we conduct a sensitivity analysis. Figure 8 illustrates

the performance of Kronos across our four main tasks while

varying one hyperparameter and holding the other constant. As shown in Figure 8, the optimal sampling hyperparam-

eters are task-dependent. For forecasting tasks (price series

and return), which demand precision, lower temperatures

(e.g., T ≈0.6) are preferable. This sharpens the next-token

distribution, compelling the model towards more determin-

istic and high-confidence predictions. Conversely, realized

volatility forecasting and synthetic K-line generation benefit

from greater stochasticity, achieving optimal performance at

temperatures closer to 1.0. A higher temperature encourages

the generation of more diverse sequences, which is essen-

tial for capturing the probabilistic nature of volatility and

for producing realistic, non-repetitive market data. The analysis of top-p sampling reveals a similar pattern:

forecasting tasks favor smaller p values to restrict the sam-

pling pool, whereas generative tasks perform better with a

larger nucleus (p ≥0.9) to preserve diversity. When com-

paring the two techniques, we observe that temperature scal-

ing generally offers more effective and nuanced control,

leading to slightly better peak performance across tasks.

This suggests that the global probability rescaling of tem-

perature may be a more suitable tuning mechanism than the

hard truncation of nucleus sampling.

## Ablation on Tokenizer Architecture

We perform an ablation study on the tokenizer architec-

ture to justify our design choices. We compare our pro-

posed Transformer-based tokenizer using a hierarchical loss

against two alternatives: (1) a Transformer-based tokenizer

with a standard, non-hierarchical reconstruction loss and

(2) a CNN-based architecture with a comparable parameter

count. All models are trained with a vocabulary size of 218.

![Table 9](assets/kronos-a-foundation-model-for-the-language-of-financial-markets-4867bae3/table-09.png)

Table 9: Ablation study on the K-line tokenizer architecture.

We compare our proposed Transformer-based tokenizer,

which employs a hierarchical reconstruction loss, against

two key variants: a Transformer-based tokenizer with a stan-

dard reconstruction loss and a CNN-based architecture. All

models are trained with a vocabulary size of 218. The table

reports reconstruction quality measured by MAE and MSE.

As shown in Table 9, the results indicate that Transformer-

based architectures outperform the CNN-based model in re-

construction quality, highlighting the effectiveness of self-

attention for capturing dependencies in K-line data. More

importantly, our model with hierarchical loss achieves re-

construction quality nearly identical to that of the stan-

dard loss variant. This confirms that our approach suc-

cessfully engineers a coarse-to-fine structure within the to-

kens—a property beneficial for the subsequent autoregres-

sive model—without a notable trade-off in representational

fidelity.

## K-line Reconstruction Visualizations

Figure 10 visualizes our tokenizer’s reconstruction results

on a diverse set of financial instruments. The plots show that

the reconstructed ‘Close Price’ and ‘Volume’ series closely

track the ground truth, confirming that our tokenizer effec-

tively preserves the essential dynamics of the original con-

tinuous data within its discrete token representation.

## Cumulative Return Curve Visualizations

Figure 9 presents the cumulative return curves derived from

backtesting using predictive signals by different models. As

illustrated, Kronos consistently demonstrates superior per-

formance, achieving the highest cumulative returns among

the evaluated models.

## F Full Experiment Results

In this section, we present the complete experimental results

for three forecasting tasks and the synthetic K-line genera-

![Table 10](assets/kronos-a-foundation-model-for-the-language-of-financial-markets-4867bae3/table-10.png)

Table 10: Full results of investment simulation. We re-

port Annualized Excess Return (AER) and Information Ra-

tio (IR). Best and second best results are marked with

red underline and blue underline, respectively.

tion task. For the forecasting tasks, we report the results for

each asset, averaged over all tested frequencies. Tables 14

and 15 show the results of the price series forecasting exper-

iments. The outcomes for return forecasting are presented in

Tables 16 and 17, while those for realized volatility forecast-

ing are in Tables 18 and 19. Furthermore, for the synthetic

K-line generation task, Figures 13 and 14 provide visualiza-

tions of the *diversity* of the generated sequences by different

models. The results for the discriminative score and predic-

tive usefulness are presented in Table 20 and Table 21, re-

spectively. Finally, the results of the investment simulation

experiment are presented in Table 10.

## G Forecast Showcases

Figures 15 to 19 present the forecasting results of our pro-

posed model, Kronos, against several baselines. We select a

few representative assets and showcase the predictions for

two key features: closing price and trading volume. As ob-

served, the forecasts from Kronos not only achieve compet-

itive predictive performance but also exhibit a strong qual-

itative resemblance to the ground-truth series. Notably, our

model adeptly captures the characteristic dynamics and pat-

terns of the actual price and volume sequences, producing

forecasts that are not only accurate but also visually plausi-

ble.

H **Discussion**

**Has K-line data embedded enough information to**

**drive the price movement of capital market in**

**short term? (Q1)**

In capital markets, the determinants of price dynamics are

conventionally bifurcated into:

• **Long-term driving factors**, which manifest as persistent trends and exert a lasting influence on intrinsic value;

• **Short-term driving factors**, which are typified by elevated volatility and immediate market impact.

Long-term driving factors establish the market’s prevail-

ing trajectory and valuation benchmarks, whereas short-term

ones introduce transient volatility and generate discrete trad-

ing opportunities. Extensive empirical evidence demonstrates that kline data

(**OHLCVA**, including **price** and **trading volume**) (Kim

and Verrecchia 1991), when analyzed in tandem, effectively

encapsulate the informational content of short-term driv-

ing factors—such as macroeconomic data releases (Flan-

nery and Protopapadakis 2002), corporate event disclo-

sures (Kim and Verrecchia 1991), and shifts in investor sen-

timent (Baker and Wurgler 2006; Da, Engelberg, and Gao

2011). The detail discussion about the above empirical evidences

is beyond the scope of this paper.

**What makes Krono’s tokenizer work? (Q2)**

The effectiveness of our vision-inspired quantization (BSQ)

tokenizer can be analyzed from two key perspectives: its in-

herent noise suppression and its ability to create a structured,

discrete state space suitable for sequence modeling.

## Noise Suppression and Stability

Financial time-series

data is often corrupted by noise and subject to extreme

outliers, such as “flash-crash” events caused by anomalous

trades. A primary challenge for regression-based models

is that such outliers can lead to unbounded approximation

errors, severely degrading model stability (Brownlees and

Gallo 2006). Our approach addresses this by transforming the rep-

resentation learning into a more robust, classification-like

framework. By quantizing continuous price-volume embed-

dings, we effectively cap the influence of any single data

point. Specifically, BSQ’s projection of embeddings onto

a unit sphere prior to binarization guarantees that the ex-

pected distortion is strictly upper-bounded (Zhao, Xiong,

and Kr ̈ahenb ̈uhl 2024):

![Equation 20](assets/kronos-a-foundation-model-for-the-language-of-financial-markets-4867bae3/eq-20.png)

This bound tightens as the codebook dimension L increases.

In contrast, simpler methods like sign-based quantization

without normalization (e.g., LFQ) lack such a guarantee,

leaving them vulnerable to arbitrarily large errors from

outlier inputs (Zhao, Xiong, and Kr ̈ahenb ̈uhl 2024). This

bounded error property is crucial for building reliable finan-

cial forecasting models.

**Learning in a Compact and Discrete State Space** High-

frequency financial data exists in a high-dimensional, con-

tinuous state space, posing significant challenges for se-

quence models. Our tokenizer maps these infinite states into

a finite, discrete vocabulary of tokens. This discretization

serves as a powerful form of regularization with two main

benefits (Rabanser et al. 2020):

• **Improved Sample Efficiency and Generalization**: Instead of learning a complex function over a continuous

space, a downstream model like a Transformer learns to predict transitions and patterns among a finite set of abstract states (tokens). This simplifies the learning task. Different but semantically similar input vectors can be mapped to the same token, effectively increasing the number of observations for each discrete state. This allows the model to learn robust patterns from fewer examples, which is particularly critical for modeling rare market phenomena like responses to liquidity shocks, where data is sparse.

• **Reduced Overfitting**: The quantization process inherently discards fine-grained, potentially noisy variations within each quantization cell. This prevents the model from fitting to spurious artifacts in the training data.

![Table 11](assets/kronos-a-foundation-model-for-the-language-of-financial-markets-4867bae3/table-11.png)

Table 11: Codebook usage for coarse-level subtoken and

fine-level subtoken.

The effectiveness of our tokenizer is further evidenced by

its codebook utilization. As shown in Table 11, the code us-

age of BSQ reaches 97.66% at the coarse level and 85.25%

at the fine level. Such high utilization indicates that our

method creates an expressive vocabulary, effectively parti-

tioning the feature space without suffering from codebook

collapse (where many codes are left unused) (Zhu et al.

2024). This expressiveness provides the rich foundation nec-

essary for a model to capture the nuanced and diverse states

of market microstructure. Additionally, the vocabulary is stratified into three cat-

egories based on usage frequency: (a) high-frequency, (b)

low-frequency, and (c) unused tokens. To investigate their

representational characteristics, we conduct an analysis

where we replace the final token of an encoded sequence

with a token from each category and then decode it back

to a K-line. Figure 12 presents the results of this procedure.

We observe a clear correspondence between token frequency

and pattern typicality. High-frequency tokens (a) map to

common K-bar shapes, indicative of stable market condi-

tions. Conversely, low-frequency (b) and unused (c) tokens

generate more extreme and atypical K-bars, such as those

with long bodies or wicks, signifying rare, high-volatility

events. This suggests that the learned codebook captures

a meaningful semantic hierarchy, effectively distinguishing

between common and significant market patterns based on

token frequency.

## Hyperspherical geometry for tail sensitivity

In finan-

cial contexts, market returns and price changes often exhibit

heavy tails (or fat tails) (Mandelbrot et al. 1963). The heavy-

tail distribution of price changes is one of the key sources of

trading profits in quantitative investment and cannot be ig-

nored. Unlike standard vector-quantization on the Euclidean

sphere, BSQ’s binary encoding preserves angular informa-

![Table 12](assets/kronos-a-foundation-model-for-the-language-of-financial-markets-4867bae3/table-12.png)

Table 12: Trade-off analysis for factorizing a k = 20 bit token into n subtokens, based on the Kronosbase architecture. The

model’s core Transformer blocks have ≈97.5M parameters.

tion very efficiently, making it more sensitive to fat-tail data

that manifest as sharp directional changes in feature space.

This aligns well with how microstructure events often ap-

pear as abrupt shifts in the “direction” of the joint price-

volume vector (Podobnik et al. 2009). Figure 11 illustrates the tokenizer’s ability to capture

and reconstruct the long-tailed market microstructure un-

der short-term high volatility and during extreme gap events

(in the economic context of Trump’s Trade War (McKibbin,

Noland, and Shuetrim 2025)). Above all, we summarize the concrete advantages of BSQ

for K-line time series data, leveraging its ability to preserve

angular information and capture sharp directional changes,

which are crucial for modeling financial time series with

heavy tails and abrupt shifts due to microstructure events.

**Analysis of Subtoken Factorization (Q3)**

Our methodology factorizes a k-bit token into n subtokens

to manage a large vocabulary size. A key design choice is

the number of factors, n. While further factorization (e.g.,

n \> 2) could reduce sub-vocabulary sizes even more (e.g.,

from 210to 25for a k = 20 token), we argue that n = 2

offers the best trade-off between parameter efficiency and

inference latency. This factorization introduces a fundamental trade-off. On

one hand, it significantly reduces the size of **vocabulary-**

**dependent parameters** in the input embedding and output

projection layers, replacing a single large table for a 2kvo-

cabulary with n smaller tables for 2k/nsub-vocabularies.

On the other hand, it introduces two costs: (1) a new **fusion**

**layer** (Wfuse in Equation 5), whose parameters (n×dmodel)×

dmodel grow linearly with n, and (2) increased **inference la-**

**tency**, as generating a full token requires n sequential au-

toregressive steps. Table 12 quantifies this trade-off for our Kronosbase

model. The most significant parameter reduction is achieved

by moving from no factorization (n = 1) to a 2-way split.

This single step reduces vocabulary-dependent parameters

by over 99.8% (from ≈1.7B to 3.4M), shrinking the total

model size by nearly 95% and making a large effective vo-

cabulary computationally feasible. However, further factorization yields diminishing returns

while incurring rising costs. Moving from n = 2 to n = 4

reduces vocabulary parameters by only 3.2M, a saving that

is partially offset by a 1.4M increase in fusion layer param-

eters. This results in a marginal total parameter reduction

of just ≈2%. As n increases to 5, the overhead from the

fusion layer outweighs the savings from the smaller vocab-

ularies, causing the total parameter count to increase. Cru-

cially, these marginal or negative parameter benefits come

at a direct and substantial latency cost: moving from n = 2

to n = 4 doubles the number of sequential generation steps

required per token. In summary, our choice of n = 2 represents an effec-

tive balance. It captures the vast majority of the parameter-

reduction benefits, making our large vocabulary practical,

while avoiding the significant latency penalties and growing

architectural overhead associated with finer-grained splits.

## Exchange / Country Asset Types Timeframes

## # Assets # Observations Start Date

Binance Crypto,Perpetual Swap T, 5T, 15T, 30T, H, D, W 1,237,002,843 2021/1/31

Athens Stock Exchange Stock, ETF D, W 226,315 2023/4/11

Beijing Stock Exchange Stock 5T, 15T, 30T, H, D, W 10,197,628 2021/11/19

Brazil Stock Exchange Stock, ETF D, W 2,058 1,315,290 2020/1/31

Moscow Exchange Stock, ETF D, W 567,351 2020/1/31

Euronext Amsterdam Stock, ETF D, W 602,083 2020/1/31

Australian Securities Exchange Stock, ETF 5T, 15T, 30T, H, D, W 3,381 86,613,897 2020/1/31

Stock Exchange of Thailand Stock, ETF 5T, 15T, 30T, H, D, W 1,664 49,590,394 2020/1/31

Bombay Stock Exchange Stock, ETF 5T, 15T, 30T, H, D, W 5,491 284,428,211 2020/1/31

Euronext Brussels Stock, ETF D, W 195,491 2020/1/31

Bucharest Stock Exchange Stock, ETF D, W 176,080 2020/1/31

Budapest Stock Exchange Stock, ETF D, W 57,586 2022/1/14

Buenos Aires Stock Exchange Stock D, W 225,352 2020/1/31

Colombo Stock Exchange Stock D, W 372,627 2020/1/31

Copenhagen Stock Exchange Stock D, W 617,464 2020/1/31

Frankfurt Stock Exchange Stock, ETF D, W 17,054 21,547,744 2020/1/31

Ghana Stock Exchange Stock D, W 57,690 2020/1/31

Hong Kong Stock Exchange Stock, ETF 5T, 15T, 30T, H, D, W 3,500 359,434,220 2020/1/31

Japan Exchange Group Stock, ETF 5T, 15T, 30T, H, D, W 4,467 280,601,980 2020/1/31

Indonesia Stock Exchange Stock 5T, 15T, 30T, H, D, W 38,627,125 2020/1/31

Borsa Istanbul Stock D, W 784,147 2020/1/31

Johannesburg Stock Exchange Stock, ETF D, W 681,587 2020/1/31

Pakistan Stock Exchange Stock, ETF D, W 595,505 2020/1/31

Kuala Lumpur Stock Exchange Stock, ETF 5T, 15T, 30T, H, D, W 1,150 45,938,559 2020/1/31

Korea Exchange Stock, ETF 5T, 15T, 30T, H, D, W 2,928 205,061,301 2020/1/31

Lima Stock Exchange Stock, ETF D, W 63,503 2020/1/31

Euronext Lisbon Stock, ETF D, W 65,753 2020/1/31

London Stock Exchange Stock, ETF 5T, 15T, 30T, H, D, W 8,660 177,947,624 2020/1/31

Luxembourg Stock Exchange Stock D, W 7,598 2020/1/31

Madrid Stock Exchange Stock, ETF D, W 331,745 2020/1/31

Mexican Stock Exchange Stock, ETF D, W 937,637 2020/1/31

Nasdaq Stock Exchange Stock, ETF T, 5T, 15T, 30T, H, D, W 8,725 2,478,662,459 2000/1/1

National Stock Exchange of India Stock, ETF 5T, 15T, 30T, H, D, W 2,554 242,429,169 2020/1/31

New York Stock Exchange Stock, ETF T, 5T, 15T, 30T, H, D, W 7,073 2,133,143,549 2000/1/1

Euronext Paris Stock, ETF D, W 1,781 1,981,059 2020/1/31

Philippine Stock Exchange Stock, ETF 5T, 15T, 30T, H, D, W 4,388,378 2020/1/31

Prague Stock Exchange Stock D, W 62,666 2020/1/31

Santiago Stock Exchange Stock D, W 160,638 2020/1/31

Shenzhen Stock Exchange Stock, ETF T, 5T, 15T, 30T, H, D, W 3,519 1,754,519,331 1990/12/19

Shenzhen Stock Exchange (B-shares) Stock 5T, 15T, 30T, H, D, W 4,198,702 2020/2/3

Shanghai Stock Exchange Stock, ETF T, 5T, 15T, 30T, H, D, W 3,064 1,967,996,343 1990/12/19

Shanghai Stock Exchange (B-shares) Stock 5T, 15T, 30T, H, D, W 4,526,152 2020/2/3

Stockholm Stock Exchange Stock, ETF D, W 1,305 1,463,722 2020/1/31

SIX Swiss Exchange Stock, ETF D, W 1,981 2,451,675 2020/1/31

Taiwan Stock Exchange Stock, ETF 5T, 15T, 30T, H, D, W 1,252 71,619,260 2020/1/31

Toronto Stock Exchange Stock, ETF D, W 3,035 3,356,561 2020/1/31

Vienna Stock Exchange Stock D, W 123,643 2020/1/31

China Future T, 5T, 15T, D 63,318,960 2010/1/1

\\ Foreign Exchange 5T, 15T, 30T, H, D, W 1,023 462,434,562 2020/1/31

Australia Stock Index 5T, 15T, 30T, H, D, W 183,158 2020/1/31

Belgium Stock Index D, W 8,109 2020/1/31

Brazil Stock Index D, W 4,766 2020/1/31

Canada Stock Index D, W 27,622 2020/1/31

China Stock Index 5T, 15T, 30T, H, D, W 55,884,065 2020/2/3

Germany Stock Index D, W 28,622 2020/1/31

Spain Stock Index D, W 3,257 2020/1/31

France Stock Index D, W 55,945 2020/1/31

Britain Stock Index 5T, 15T, 30T, H, D, W 5,355,869 2020/1/31

Greece Stock Index D, W 1,589 2020/1/31

Hong Kong, China Stock Index 5T, 15T, 30T, H, D, W 453,016 2020/1/31

Hungary Stock Index D, W 1,602 2020/1/31

*Continued on next page*

![Table 13](assets/kronos-a-foundation-model-for-the-language-of-financial-markets-4867bae3/table-13.png)

Table 13: Descriptive statistics of the multi-exchange, multi-asset K-line dataset. The timeframe abbreviations are: T (1-min),

H (1-hour), D (1-day), W (1-week).

11.3

11.2

11.1

11.0

10.9

10.8

Ground Truth

Reconstruction

10.7

Ground Truth

Reconstruction

6000

Ground Truth

Reconstruction

82

Ground Truth

Reconstruction

400000

![Figure 10](assets/kronos-a-foundation-model-for-the-language-of-financial-markets-4867bae3/figure-08.png)

Figure 10: Visualization of reconstruction results for the ‘Close Price’ and ‘Volume’ from our K-line Tokenizer. Blue lines

denote the ground truth, while red lines indicate the reconstructions generated by our model.

**Stock: CATL (interval = 5 min)**

Ground Truth

Reconstruction

Focus Area

## Focus View

Ground Truth

Reconstruction

240

0402 14:35 0403 10:45 0403 13:55 0407 10:05 0407 13:15 Time

## GroundTruth Kline Chart

![Figure 11](assets/kronos-a-foundation-model-for-the-language-of-financial-markets-4867bae3/figure-09.png)

Figure 11: Illustration of the reconstruction performance of 5-minute K-line data for CATL (Contemporary Amperex Technol-

ogy Co., Limited) on April 7th, 2025, in the economic context of Trump’s Trade War (McKibbin, Noland, and Shuetrim 2025).

In the visualization, the candlesticks follow a “red for up, green for down” convention (where up/down is determined by the

close price relative to the open price), and the volume bars are colored accordingly.

29.0

29.0

28.5

28.5

28.0

28.0

27.5

27.5

27.0

27.0

26.5

26.5

26.0

26.0

25.5

25.5

25.0

25.0

(a) Examples of high-frequency tokens.

29.0

29.0

28.5

28.5

28.0

28.0

27.5

27.5

27.0

27.0

26.5

26.5

26.0

26.0

25.5

25.5

25.0

25.0

(b) Examples of low-frequency tokens.

29.0

28.5

28.0

27.5

27.0

26.5

26.0

25.5

25.0

(c) Examples of unused tokens from the vocabulary.

29.0

28.5

28.0

27.5

27.0

26.5

26.0

25.5

25.0

(d) A sample of an original token sequence.

29.0

28.5

28.0

27.5

27.0

26.5

26.0

25.5

25.0

29.0

28.5

28.0

27.5

27.0

26.5

26.0

25.5

25.0

Figure 12: Visualization of token usage patterns. The figure illustrates token categories based on their occurrence frequency in

the corpus: (a) high-frequency, (b) low-frequency, and (c) unused (zero-frequency) tokens. A sample from an original sequence

(d) is shown for reference. The sequences in (a), (b), and (c) are constructed by replacing the last token of (d) with a randomly

sampled token from the corresponding category. In the visualization, the candlesticks follow a “red for up, green for down”

convention (where up/down is determined by the close price relative to the open price), and the volume bars are colored

accordingly.

Kronossmall

Original

Kronosbase

Original

Kronoslarge

10

10

Original

10

Original

Kronossmall

Original

Kronosbase

Original

Kronoslarge

1.4

1.4

1.4

1.2

1.2

1.2

1.0

1.0

1.0

0.8

0.8

0.8

0.6

0.6

0.6

0.4

0.4

0.4

0.2

0.2

0.2

0.0

0.0

0.0

0.0 0.2 0.4 0.6 0.8 1.0 Data Value

0.0 0.2 0.4 0.6 0.8 1.0 Data Value

0.0 0.2 0.4 0.6 0.8 1.0 Data Value

(a) Shanghai Stock Exchange (XSHG), Daily frequency

Kronossmall

Original

Kronosbase

10 Original

Kronoslarge

10

10

Original

Original

Kronossmall

Original

Kronosbase

Original

Kronoslarge

2.5

2.5

2.5

2.0

2.0

2.0

DiffusionTS

Original

TimeVAE

Original

TimeGAN

Original

10

10

10

1.75

Original

DiffusionTS

Original

TimeVAE

Original

TimeGAN

1.4

1.50

2.0

1.2

1.25

1.0

1.5

1.00

0.8

0.75

1.0

0.6

0.50

0.4

0.5

0.25

0.2

0.0

0.0

0.00

0.0 0.2 0.4 0.6 0.8 1.0 Data Value

0.0 0.2 0.4 0.6 0.8 1.0 Data Value

0.0 0.2 0.4 0.6 0.8 1.0 Data Value

DiffusionTS

Original

TimeVAE

Original

TimeGAN

10 Original

10

10

5

Original

DiffusionTS

Original

TimeVAE

Original

TimeGAN

2.5

2.5

2.0

2.0

![Figure 13](assets/kronos-a-foundation-model-for-the-language-of-financial-markets-4867bae3/figure-10.png)

Figure 13: Visual comparison of generative models on different datasets. **Top row in each subfigure:** t-SNE embeddings of

original (red) versus synthetic (blue) data. **Bottom row in each subfigure:** Kernel Density Estimates (KDE) of original versus

synthetic data.

Kronossmall

Original

Kronosbase

Original

Kronoslarge

10

Original

10

10

Original

Kronossmall

Original

Kronosbase

Original

Kronoslarge

1.2

1.2

1.2

1.0

1.0

1.0

DiffusionTS

Original

TimeVAE

Original

TimeGAN

Original

10

10

10

1.4

1.6

Original

DiffusionTS

Original

TimeVAE

Original

TimeGAN

1.4

1.2

1.4

1.2

![Figure 14](assets/kronos-a-foundation-model-for-the-language-of-financial-markets-4867bae3/figure-11.png)

Figure 14: Visual comparison of generative models on different datasets. **Top row in each subfigure:** t-SNE embeddings of

original (red) versus synthetic (blue) data. **Bottom row in each subfigure:** Kernel Density Estimates (KDE) of original versus

synthetic data.

![Table 14](assets/kronos-a-foundation-model-for-the-language-of-financial-markets-4867bae3/table-14.png)

Table 14: Full results of price series forecasting experiments (Part 1): Our model (Kronos) and full-shot time series models. A

higher IC or RankIC indicates a better prediction. Best and second best results are marked with red underline and blue underline,

![Table 15](assets/kronos-a-foundation-model-for-the-language-of-financial-markets-4867bae3/table-15.png)

Table 15: Full results of price series forecasting experiments (Part 2): Zero-shot time series models. A higher IC or RankIC

indicates a better prediction. Best and second best results are marked with red underline and blue underline, respectively.

![Table 16](assets/kronos-a-foundation-model-for-the-language-of-financial-markets-4867bae3/table-16.png)

Table 16: Full results of return forecasting experiments (Part 1): Our model (Kronos) and full-shot time series models. A higher

IC or RankIC indicates a better prediction. Best and second best results are marked with red underline and blue underline,

![Table 17](assets/kronos-a-foundation-model-for-the-language-of-financial-markets-4867bae3/table-17.png)

Table 17: Full results of return forecasting experiments (Part 2): Zero-shot time series models. A higher IC or RankIC indicates

a better prediction. Best and second best results are marked with red underline and blue underline, respectively.

![Table 18](assets/kronos-a-foundation-model-for-the-language-of-financial-markets-4867bae3/table-18.png)

Table 18: Full results of realized volatility forecasting experiments (Part 1): Our model (Kronos) and full-shot time series

models. A lower MAE or higher R2indicates a better prediction. Best and second best results are marked with red underline

![Table 19](assets/kronos-a-foundation-model-for-the-language-of-financial-markets-4867bae3/table-19.png)

Table 19: Full results of realized volatility forecasting experiments (Part 2): Zero-shot time series models. A lower MAE

or higher R2indicates a better prediction. Best and second best results are marked with red underline and blue underline,

respectively.

![Table 20](assets/kronos-a-foundation-model-for-the-language-of-financial-markets-4867bae3/table-20.png)

Table 20: Full discriminative score results for synthetic K-line generation experiments. A higher score indicates a better gener-

ation quality. Best and second best results are marked with red underline and blue underline, respectively.

![Table 21](assets/kronos-a-foundation-model-for-the-language-of-financial-markets-4867bae3/table-21.png)

Table 21: Full results of predictive usefulness (IC and RankIC) for synthetic K-line generation experiments. Higher IC and

RankIC scores suggest the generated data is more useful for building predictive financial models. Best and second best results

are marked with red underline and blue underline, respectively.

11.3

11.3

11.2

11.2

11.1

11.1

11.0

11.0

10.9

10.9

10.8

10.8

Ground Truth

Prediction

Ground Truth

Prediction

10.7

10.7

10.6

Ground Truth

Prediction

Ground Truth

Prediction

5000

5000

(a) Kronossmall

(b) Kronosbase

11.3

11.3

11.2

11.2

11.1

11.1

11.0

11.0

11.3

11.2

11.1

11.0

10.9

10.8

Ground Truth

Prediction

10.7

Ground Truth

Prediction

5000

(c) Kronoslarge

11.3

11.2

11.1

11.0

![Figure 15](assets/kronos-a-foundation-model-for-the-language-of-financial-markets-4867bae3/figure-12.png)

Figure 15: Forecasting results for the ‘Close Price’ and ‘Volume’ of China Film Co.,Ltd. (SSE: 600977), based on 5-minute

K-line data. The model uses a 400-step look-back window to predict a 120-step horizon. Blue lines represent the ground truths

and red lines are the model’s predictions.

82

82

Ground Truth

Prediction

Ground Truth

Prediction

80

80

Ground Truth

Prediction

Ground Truth

Prediction

800000

800000

(a) Kronossmall

(b) Kronosbase

82

Ground Truth

Prediction

80

Ground Truth

Prediction

800000

(c) Kronoslarge

![Figure 16](assets/kronos-a-foundation-model-for-the-language-of-financial-markets-4867bae3/figure-13.png)

Figure 16: Forecasting results for the ‘Close Price’ and ‘Volume’ of Pop Mart (HKEX: 09992), based on 5-minute K-line data.

The model uses a 400-step look-back window to predict a 120-step horizon. Blue lines represent the ground truths and red lines

are the model’s predictions.

Ground Truth

Prediction

Ground Truth

Prediction

100

100

1e8

1e8

1.6

1.6

Ground Truth

Prediction

Ground Truth

Prediction

1.4

1.4

1.2

1.2

1.0

1.0

0.8

0.8

0.6

0.6

0.4

0.4

0.2

0.2

(a) Kronossmall

(b) Kronosbase

Ground Truth

Prediction

100

1e8

1.6

Ground Truth

Prediction

1.4

1.2

1.0

0.8

0.6

0.4

0.2

(c) Kronoslarge

![Figure 17](assets/kronos-a-foundation-model-for-the-language-of-financial-markets-4867bae3/figure-14.png)

Figure 17: Forecasting results for the ‘Close Price’ and ‘Volume’ of NVIDIA (NASDAQ: NVDA), based on 1-hour K-line data.

The model uses a 240-step look-back window to predict a 60-step horizon. Blue lines represent the ground truths and red lines

are the model’s predictions.

Ground Truth

Prediction

Ground Truth

Prediction

41000

41000

100000

100000

Ground Truth

Prediction

Ground Truth

Prediction

(a) Kronossmall

(b) Kronosbase

Ground Truth

Prediction

41000

100000

Ground Truth

Prediction

(c) Kronoslarge

![Figure 18](assets/kronos-a-foundation-model-for-the-language-of-financial-markets-4867bae3/figure-15.png)

Figure 18: Forecasting results for the ‘Close Price’ and ‘Volume’ of the BTC/USDT perpetual contract on Binance, based on

15-minute K-line data. The model uses a 360-step look-back window to predict a 120-step horizon. Blue lines represent the

ground truths and red lines are the model’s predictions.

Ground Truth

Prediction

Ground Truth

Prediction

70

70

Ground Truth

Prediction

Ground Truth

Prediction

70000

70000

(a) Kronossmall

(b) Kronosbase

Ground Truth

Prediction

70

Ground Truth

Prediction

70000

(c) Kronoslarge

![Figure 19](assets/kronos-a-foundation-model-for-the-language-of-financial-markets-4867bae3/figure-16.png)

Figure 19: Forecasting results for the ‘Close Price’ and ‘Volume’ of BMW (FWB: BMW), based on daily K-line data. The

model uses a 120-step look-back window to predict a 30-step horizon. Blue lines represent the ground truths and red lines are

the model’s predictions.
