# Deep Network Development (DND) 이론 1 & 이론 2 통합 완벽 정리 노트

이 문서는 **DND Theory Test 1 (Lecture 1~6 + NumPy, 149문항)**과 **DND Theory Test 2 (Lecture 7~12, 119문항)**에 출제되는 모든 핵심 이론, 수학적 공식, 텐서 차원(Shape) 계산법, NumPy 코드 함정, 그리고 복수 정답(Multiple-choice, select all true statements) 유형에서 자주 나오는 **오답 함정 패턴**을 하나도 빠짐없이 망라한 최종 시험 대비서입니다.

---

# PART 1. 이론 1 (DND Theory Test 1: Lecture 1~6 + NumPy)

## [그룹 1-A] 지도학습 파이프라인 설계 및 모델-손실 매칭 (Lecture 1, 3)

### 1. 기계학습의 3대 패러다임
* **지도학습 (Supervised Learning):** 입력 $x$와 정답 레이블 $y$의 쌍 $(x, y)$로 구성된 데이터셋을 통해 $x \mapsto y$ 매핑을 학습합니다.
  * **회귀 (Regression):** 출력이 연속적인 실수(scalar 또는 vector)인 문제 (예: 집값 예측, 주가 예측).
  * **분류 (Classification):** 출력이 이산적인 범주(Discrete class)인 문제 (예: 이진 분류, 다중 클래스 분류).
* **비지도학습 (Unsupervised Learning):** 정답 레이블 $y$가 전혀 주어지지 않으며, 입력 데이터 $X$ 자체의 통계적 구조나 패턴을 학습합니다.
  * **주요 태스크:** 군집화(Clustering), 차원 축소(Dimensionality Reduction, 예: PCA/Autoencoder), 노이즈 제거(Denoising), 데이터 분포 추정 및 새로운 표본 생성(Sample Generation).
* **강화학습 (Reinforcement Learning):** 에이전트가 환경(Environment)과 상호작용하며 상태(State)에 따른 행동(Action)을 취하고, **희소하고 지연된 보상(Sparse and delayed rewards)**의 누적합을 최대화하는 정책(Policy)을 학습합니다.
  * **신용 할당 문제 (Credit Assignment Problem):** 수십~수백 스텝 뒤에 보상을 받았을 때, 과거의 어떤 행동이 그 보상에 결정적 기여를 했는지 파악하기 어려운 강화학습 고유의 난제입니다.

### 2. 데이터, 가설함수, 파라미터, 손실함수의 엄격한 구분
* **데이터 포인트:** 하나의 데이터 샘플은 $(x^{(i)}, y^{(i)})$ 쌍을 의미합니다.
* **학습(최적화)의 주체와 대상:** 학습 과정에서 손실함수 $J(\theta)$를 최소화하기 위해 값을 업데이트하는 대상은 **오직 모델의 파라미터 $\theta$ (또는 가중치 $W$, 편향 $b$)**뿐입니다.
  * *함정 패턴:* "학습 과정에서 입력 $X$를 수정한다", "정답 $y$를 변화시켜 오차를 줄인다", "활성함수 $g$의 수식을 미분하여 바꾼다"는 보기는 모두 거짓입니다.
* **손실함수 $J(\theta)$의 출력 형태:** 샘플 수가 $m$개이든, 레이블 $y$가 다차원 벡터이든 상관없이, 전체 데이터셋에 대한 손실함수 $J(\theta)$의 최종 결과값은 **반드시 단일 스칼라(Scalar, $1 \times 1$ 실수)**입니다. (노름이나 평균 연산을 통해 스칼라로 축약하기 때문입니다.)

### 3. 과제별 가설함수($h_\theta$), 활성함수($g$), 손실함수($J$) 표준 매칭
| 과제 유형 | 출력층 활성함수 $g(z)$ | 가설함수 $h_\theta(x)$ 및 출력 범위 | 표준 손실함수 $J(\theta)$ | 비고 및 함정 포인트 |
| :--- | :--- | :--- | :--- | :--- |
| **선형 회귀**<br>(Regression) | 항등 함수 (Identity)<br>$g(z) = z$ | $\hat{y} = X\theta$<br>범위: $(-\infty, +\infty)$ | **평균제곱오차 (MSE)**<br>$\frac{1}{2m}\sum_{i=1}^m (\hat{y}^{(i)} - y^{(i)})^2$ | 기하학적으로 입력 공간의 **초평면(Hyperplane)**을 나타냄 |
| **이진 분류**<br>(Binary Class.) | 시그모이드 (Sigmoid)<br>$\sigma(z) = \frac{1}{1+e^{-z}}$ | $\hat{y} = \sigma(X\theta)$<br>범위: $(0, 1)$ (확률 해석) | **이진 교차엔트로피 (BCE)**<br>$-\frac{1}{m}\sum [y\log\hat{y} + (1-y)\log(1-\hat{y})]$ | 결정 경계는 $\theta^T x = 0$인 초평면($\hat{y}=0.5$ 기준) |
| **다중 클래스 분류**<br>(Multi-class) | 소프트맥스 (Softmax)<br>$\frac{e^{z_k}}{\sum_{j=1}^K e^{z_j}}$ | $\hat{y}_k \in (0, 1)$, $\sum_{k=1}^K \hat{y}_k = 1$ | **범주형 교차엔트로피 (CE)**<br>$-\frac{1}{m}\sum_{i=1}^m \sum_{k=1}^K y_{k}^{(i)} \log \hat{y}_{k}^{(i)}$ | 정답 $y$는 주로 **One-hot 인코딩** 벡터 형태 |

* **왜 분류 문제에 MSE를 쓰면 안 되는가?**
  * 시그모이드나 소프트맥스 출력 뒤에 MSE를 결합하면 손실함수 $J(\theta)$가 **비볼록(Non-convex)** 함수가 되어 수많은 지역 최솟값(Local minima)과 평탄 구간(Saddle/Plateau)이 생깁니다. 또한 예측이 완전히 틀렸을 때(예: $y=1, \hat{y} \to 0$) 시그모이드 미분값 $\hat{y}(1-\hat{y}) \to 0$이 되어 그래디언트가 소실됩니다. 반면 BCE/CE는 로그가 지수를 상쇄하여 볼록성을 유지하고 오차가 클수록 큰 그래디언트를 제공합니다.

### 4. 행렬 차원(Shape) 규칙 (벡터화 표기법)
샘플 수가 $m$, 입력 특징(Feature) 수가 $n$일 때, 절편(Bias) 처리를 위해 첫 번째 열에 상수 $x_0 = 1$을 추가한 설계 행렬(Design Matrix) 기준입니다.
* **입력 행렬 $X$:** $\mathbb{R}^{m \times (n+1)}$ (각 행이 하나의 샘플 $x^{(i)T}$)
* **파라미터 벡터 $\theta$:** $\mathbb{R}^{(n+1) \times 1}$ (가중치 $n$개 + 편향 $\theta_0$ 1개)
* **예측 벡터 $\hat{y}$ 및 정답 벡터 $y$:** $\mathbb{R}^{m \times 1}$
* **행렬 곱 검증:** $X \theta \implies (m \times (n+1)) \cdot ((n+1) \times 1) = (m \times 1)$

### 5. 특징 스케일링 (Feature Scaling)
* **목적:** 서로 다른 단위를 가진 특징들(예: 나이 $0\sim 100$, 연봉 $10^7 \sim 10^8$)의 스케일을 맞추어, 손실함수의 등고선이 한쪽으로 심하게 찌그러진 타원 형태가 되는 것을 방지합니다. 이를 통해 **경사하강법(Gradient Descent)의 진동을 줄이고 수렴 속도를 대폭 가속**합니다. (정규방정식 Closed-form 해를 쓸 때는 스케일링이 수렴 속도에 영향을 주지 않습니다.)
* **표준화 (Standardization / Z-score Normalization):**
  $$x' = \frac{x - \mu}{\sigma}$$
  * 평균이 $0$, 표준편차가 $1$이 되도록 변환합니다.
  * 값의 상한·하한 범위가 정해져 있지 않으며($(-\infty, \infty)$), 최솟값과 최댓값에 직접 의존하지 않으므로 **이상치(Outlier)에 Min-Max 스케일링보다 훨씬 강건(Robust)**합니다.
* **최소-최대 정규화 (Min-Max Scaling):**
  $$x' = \frac{x - x_{\min}}{x_{\max} - x_{\min}}$$
  * 모든 값을 엄격히 $[0, 1]$ 구간으로 압축합니다. 단 하나의 극단적인 이상치($x_{\max}$)가 존재하면 나머지 정상 데이터가 $0$ 근처의 매우 좁은 구간에 뭉치는 단점이 있습니다.
* **데이터 누출(Data Leakage) 주의:** 평균 $\mu$, 표준편차 $\sigma$, $x_{\min}, x_{\max}$는 **반드시 훈련 세트(Training set)에서만 계산**한 뒤, 그 동일한 통계량으로 검증 세트와 테스트 세트를 변환해야 합니다.

---

## [그룹 1-B] 최적화 수렴 조건과 일반화 제어 (Lecture 2, 4)

### 1. 전역 최적해 (Global Optimum) 보장 조건
경사하강법(Gradient Descent)이 초기값에 상관없이 유일한 전역 최솟값에 수렴하기 위해서는 다음 두 가지 조건이 동시에 충족되어야 합니다.
1. 손실함수 $J(\theta)$가 **볼록(Convex)**해야 합니다.
2. 학습률(Learning rate) $\alpha$가 발산하지 않을 만큼 **충분히 작아야** 합니다.

* **모델별 볼록성(Convexity) 판별:**
  * **볼록함 (전역 최적해 보장):** 선형 회귀 + MSE, 로지스틱 회귀 + BCE, L2 정규화(Ridge)가 추가된 선형/로지스틱 회귀.
  * **비볼록함 (전역 최적해 보장 안 됨):** 은닉층이 1개 이상인 다층 퍼셉트론(MLP), 시그모이드 + MSE, ReLU 신경망 전체.

### 2. 정규방정식 (Normal Equation)과 L2 정규화(Ridge) 닫힌 해
선형 회귀에서 경사하강법처럼 반복(Iteration)하지 않고 한 번의 행렬 연산으로 최적의 $\theta$를 직접 구하는 닫힌 해(Closed-form solution)입니다.
* **기본 정규방정식:** $\theta = (X^T X)^{-1} X^T y$
* **L2 정규화가 포함된 정규방정식:**
  $$\theta = (X^T X + \lambda I)^{-1} X^T y$$
* **핵심 출제 포인트:**
  1. **행렬 $I$의 크기:** 단위행렬 $I$의 차원은 샘플 수 $m \times m$이 아니라 **파라미터 개수 $(n+1) \times (n+1)$**입니다. ($X^T X$의 크기가 $(n+1) \times (n+1)$이기 때문입니다. 실전에서는 보통 절편 $\theta_0$를 규제하지 않기 위해 $I$의 $(0,0)$ 원소를 $0$으로 두기도 합니다.)
  2. **수치적 안정성:** $X^T X$가 특이행렬(Singular, 역행렬이 존재하지 않음; 예: $m < n+1$이거나 특징 간 다중공선성이 있을 때)이더라도 $\lambda > 0$을 더하면 행렬이 항상 가역(Invertible, Positive Definite)이 됩니다.
  3. **장단점 비교:** 학습률 $\alpha$를 고를 필요가 없고 반복이 불필요하지만, 특징 수 $n$이 매우 크면 역행렬 계산 복잡도 $O(n^3)$ 때문에 매우 느려집니다. 또한 **로지스틱 회귀나 신경망에는 닫힌 해가 존재하지 않아 사용할 수 없습니다.**

### 3. 과소적합(Underfitting) vs 과대적합(Overfitting) 진단 및 해결
* **과소적합 (High Bias):** 모델이 너무 단순하여 훈련 데이터의 패턴조차 학습하지 못한 상태.
  * **증상:** 훈련 손실($J_{\text{train}}$)과 검증/테스트 손실($J_{\text{val}}, J_{\text{test}}$)이 **모두 크고 서로 비슷**합니다.
  * **해결책:** 모델 용량 증가(은닉층/뉴런 수 증가, 다항 특징 추가), 규제($\lambda$) 감소, 더 오래 학습.
* **과대적합 (High Variance):** 모델이 너무 복잡하여 훈련 데이터의 노이즈까지 암기해버린 상태.
  * **증상:** 훈련 손실($J_{\text{train}}$)은 계속 매우 작아지는데, 어느 시점부터 검증 손실($J_{\text{val}}$)이 증가하여 **두 손실 간의 격차(Generalization gap)가 크게 벌어집니다.**
  * **영향 요인 함정:**
    * 훈련 데이터 수($m_{\text{train}}$) 감소 $\rightarrow$ 과대적합 **심화**
    * 파라미터 수 증가 $\rightarrow$ 과대적합 **심화**
    * **테스트 데이터 수($m_{\text{test}}$) 증감 $\rightarrow$ 과대적합 발생 여부나 모델 학습 자체에 아무런 영향을 주지 않음** (단지 평가 지표의 측정 분산만 달라질 뿐입니다).
  * **해결책:** 훈련 데이터 추가 수집, 데이터 증강(Augmentation), L1/L2 정규화($\lambda$ 증가), 드롭아웃(Dropout), 조기 종료(Early Stopping), 모델 크기 축소.

### 4. 조기 종료(Early Stopping)와 하이퍼파라미터
* **조기 종료 (Early Stopping):** 학습 에폭이 진행됨에 따라 **검증 손실($J_{\text{val}}$)**을 모니터링하다가, $J_{\text{val}}$이 더 이상 감소하지 않고 상승하기 시작할 때 학습을 멈추고 **검증 손실이 가장 낮았던 시점의 파라미터를 복원**하는 규제 기법입니다.
  * *주의:* 절대 **테스트 손실($J_{\text{test}}$)**을 보고 멈추면 안 됩니다. 테스트 세트를 모델 선택이나 종료 시점 결정에 사용하면 **데이터 누출(Data Leakage / Cheating)**이 되어 일반화 성능을 과대평가하게 됩니다.
* **파라미터(Parameters) vs 하이퍼파라미터(Hyperparameters):**
  * **파라미터:** 경사하강법(역전파)으로 데이터로부터 직접 학습되는 값 $\rightarrow$ 가중치 $W$, 편향 $b$, 배치 정규화의 $\gamma, \beta$.
  * **하이퍼파라미터:** 학습 전에 사람이 설정하거나 검증 세트로 튜닝하는 값 $\rightarrow$ 학습률 $\alpha$, 은닉층 수, 은닉 유닛 수, 미니배치 크기, 규제 계수 $\lambda$, 에폭 수, 커널 크기 $K$, 스트라이드 $s$, 드롭아웃 비율 $p$.

---

## [그룹 1-C] 다층 퍼셉트론(MLP) 아키텍처와 역전파 미분 (Lecture 5, 6)

### 1. 활성함수(Activation Function)의 역할과 비선형성
* **비선형성(Non-linearity)이 필수적인 이유:** 만약 은닉층에 활성함수가 없거나(항등 함수 $g(z)=z$) 선형 함수($g(z)=cz$)를 사용하면, 층을 100개 쌓더라도 행렬 곱의 결합법칙에 의해 $W_3(W_2(W_1 x)) = (W_3 W_2 W_1) x = W_{\text{eff}} x$가 되어 **단일 선형 회귀 모델과 표현력이 완전히 동일**해집니다. 비선형 활성함수가 있어야 복잡한 비선형 결정 경계를 학습할 수 있습니다.
* **주요 활성함수 특성 비교:**
  * **Sigmoid:** $\sigma(z) = \frac{1}{1+e^{-z}}$, 출력 범위 $(0, 1)$, 도함수 $\sigma'(z) = \sigma(z)(1-\sigma(z))$ (최댓값 $0.25$ at $z=0$). 양 끝에서 포화(Saturation)되어 기울기 소실 유발, 출력이 0 중심(Zero-centered)이 아님.
  * **Tanh:** $\tanh(z) = \frac{e^z - e^{-z}}{e^z + e^{-z}}$, 출력 범위 $(-1, 1)$, 도함수 $1 - \tanh^2(z)$ (최댓값 $1$ at $z=0$). 0 중심이지만 여전히 양 끝에서 포화됨.
  * **ReLU:** $\max(0, z)$, 출력 범위 $[0, \infty)$, 도함수 $z>0$일 때 $1$, $z<0$일 때 $0$. 양수 영역에서 포화되지 않아 기울기 소실을 크게 완화하고 연산이 매우 빠름. (음수 영역에서 뉴런이 죽는 Dying ReLU 현상 가능)

### 2. 완전연결층(Fully Connected / Dense Layer) 차원 및 파라미터 수 공식
입력 차원이 $n_{\text{in}}$, 출력 차원이 $n_{\text{out}}$인 한 개의 Dense 층에서:
* **가중치 행렬 $W$의 차원:** $(n_{\text{out}}, n_{\text{in}})$ (또는 구현에 따라 $(n_{\text{in}}, n_{\text{out}})$)
* **편향 벡터 $b$의 차원:** $(n_{\text{out}},)$
* **층별 학습 파라미터 수:**
  $$\text{Parameters} = (n_{\text{in}} \times n_{\text{out}}) + n_{\text{out}} = (n_{\text{in}} + 1) \times n_{\text{out}}$$
* **핵심 출제 함정:** ReLU, Sigmoid, Softmax 같은 **활성함수 자체는 학습 가능한 파라미터가 0개**입니다. 전체 네트워크 파라미터 수를 구할 때 활성함수 층에 파라미터를 더하면 오답입니다.

### 3. 미니배치 경사하강법 (Mini-batch SGD)의 트레이드오프
전체 데이터($m$개)를 크기 $B$인 미니배치로 나누어 업데이트할 때:
* **배치 크기 $B$를 키울 때 ($B \to m$, Batch GD에 근접):**
  * 그래디언트 추정의 분산(잡음, Noise)이 줄어들어 전체 데이터의 실제 그래디언트 방향에 가까워집니다.
  * GPU 행렬 연산 병렬화 효율이 좋아지지만, **1회 업데이트 스텝당 메모리 사용량과 계산 비용이 증가**하며, 날카로운 최솟값(Sharp minima)에 빠져 일반화 성능이 떨어질 수 있습니다.
* **배치 크기 $B$를 줄일 때 ($B \to 1$, Stochastic GD에 근접):**
  * 1스텝당 계산이 매우 빠르고 메모리를 적게 쓰며, 업데이트가 자주 일어납니다.
  * 그래디언트에 잡음(Variance)이 커서 손실 곡선이 진동하므로, 발산을 막기 위해 **학습률 $\alpha$를 더 작게 설정**해야 할 수 있습니다. (적당한 잡음은 지역 최솟값 탈출에 도움을 주기도 합니다.)

### 4. 계산 그래프 역전파 (Backpropagation & Chain Rule)
순전파로 중간 변수들을 계산해 둔 뒤, 최종 손실 $J$로부터 출력 노드에서 입력 노드 방향으로 연쇄법칙(Chain Rule)을 적용해 국소 그래디언트(Local gradient)를 곱해 나갑니다. 상류에서 내려온 그래디언트를 $\text{grad}_c = \frac{\partial J}{\partial c}$라고 할 때:
* **덧셈 게이트 ($c = a + b$):** 상류 그래디언트를 양쪽으로 그대로 분배합니다.
  $$\text{grad}_a = \text{grad}_c \cdot 1, \quad \text{grad}_b = \text{grad}_c \cdot 1$$
* **곱셈 게이트 ($c = a \times b$):** 상대편 입력 값을 곱해서 전달합니다 (Switcher).
  $$\text{grad}_a = \text{grad}_c \cdot b, \quad \text{grad}_b = \text{grad}_c \cdot a$$
* **제곱 게이트 ($c = b^2$):**
  $$\text{grad}_b = \text{grad}_c \cdot 2b$$
  *(주의: $2c$가 아니라 원래 입력 변수인 $2b$를 곱해야 합니다!)*
* **분기(Branch, 하나의 변수 $x$가 두 갈래 $a, b$로 나뉠 때):** 양쪽 경로에서 역전파되어 돌아온 그래디언트를 **더합니다**.
  $$\text{grad}_x = \text{grad}_{x \to a} + \text{grad}_{x \to b}$$

---

## [그룹 1-D] 텐서 연산 및 브로드캐스팅·메모리 제어 (NumPy, 55문항)

이론 1에서 무려 55문항을 차지하는 핵심 파트입니다. 코드의 출력 결과, `shape`, 메모리 공유 여부를 정확히 머릿속으로 시뮬레이션할 수 있어야 합니다.

### 1. NumPy 배열 핵심 속성 (Attributes)
2차원 배열 `arr = np.zeros((3, 4), dtype=np.float64)` 기준:
* `arr.shape`: 각 축의 길이를 담은 **튜플(tuple)** $\rightarrow$ `(3, 4)`
* `arr.ndim`: 배열의 축(차원) 개수, **정수(int)** $\rightarrow$ `2`
* `arr.size`: 배열의 전체 원소 총개수, **정수(int)** $\rightarrow$ `12` (`3 * 4`)
* `arr.dtype`: 원소의 자료형 $\rightarrow$ `dtype('float64')`
* `arr.itemsize`: 원소 **하나**가 차지하는 바이트 수 $\rightarrow$ `8` (`float64`는 64비트 = 8바이트, `float32`/`int32`는 4바이트)
* `arr.nbytes`: 배열 전체가 차지하는 총 바이트 수 $\rightarrow$ `96` (`size * itemsize`)

### 2. 인덱싱(Indexing)과 차원(Dimension) 변화 규칙
2차원 배열 `A`의 shape이 `(4, 5)`일 때:
* **정수 인덱싱 (Integer Indexing):** 해당 축을 **제거(Rank 감소)**합니다.
  * `A[1]` $\rightarrow$ shape `(5,)` (1차원)
  * `A[:, 2]` $\rightarrow$ shape `(4,)` (1차원)
  * `A[1, 2]` $\rightarrow$ 스칼라 (`ndim = 0`)
* **슬라이싱 (Slicing):** 해당 축의 길이가 1이 되더라도 **차원을 유지**합니다.
  * `A[:, 2:3]` $\rightarrow$ shape `(4, 1)` (2차원 유지!)
  * `A[1:2, :]` $\rightarrow$ shape `(1, 5)` (2차원 유지!)
* **팬시 인덱싱 (Fancy Indexing, 리스트/배열로 인덱스 지정):** 선택된 인덱스 배열의 형태를 따르므로 **차원이 유지**됩니다.
  * `A[:, [2]]` $\rightarrow$ shape `(4, 1)` (2차원 유지!)
  * `A[[0, 2], :]` $\rightarrow$ shape `(2, 5)`
* **차원 추가 및 유지 키워드:**
  * `arr[:, None]` 또는 `arr[:, np.newaxis]`: 지정한 위치에 크기 1인 새 축을 추가합니다. `(4,)` $\rightarrow$ `(4, 1)`.
  * `np.sum(A, axis=1, keepdims=True)`: 합산 후에도 차원을 없애지 않고 크기 1로 남깁니다. `(4, 5)` $\rightarrow$ `(4, 1)`.

### 3. 브로드캐스팅(Broadcasting) 규칙과 치명적 버그 패턴
두 배열의 산술 연산 시 NumPy는 **오른쪽(마지막) 축부터 왼쪽으로** 차원을 비교합니다. 두 축이 호환되려면:
1. 두 축의 크기가 **같거나**,
2. 둘 중 하나의 축 크기가 **1**이어야 합니다 (크기 1인 축은 다른 배열 크기에 맞춰 복제 확장됨).
3. 한 배열의 차원 수가 적으면 왼쪽에 크기 1인 축을 자동으로 채워 비교합니다.

* **브로드캐스팅 가능/불가능 예시:**
  * `(4, 3)` + `(3,)` $\rightarrow$ `(3,)`이 `(1, 3)`이 된 후 `(4, 3)`으로 확장 $\rightarrow$ **가능, 결과 `(4, 3)`**
  * `(4, 1)` + `(1, 3)` $\rightarrow$ 양쪽이 서로 확장 $\rightarrow$ **가능, 결과 `(4, 3)`**
  * `(4, 3)` + `(4,)` $\rightarrow$ 오른쪽 끝 축이 `3`과 `4`로 다르고 둘 다 1이 아님 $\rightarrow$ **`ValueError` 발생 (불가능)**
* **가장 위험한 "조용한 버그 (Silent Bug)" 함정:**
  * 예측값 `y_pred`의 shape이 `(6,)`이고 정답 `y_true`의 shape이 `(6, 1)`일 때, `diff = y_pred - y_true`를 실행하면 에러가 나지 않습니다!
  * `(6,)`이 `(1, 6)`으로 해석되어 `(6, 1)`과 브로드캐스팅되면서 **모든 쌍의 차이를 담은 `(6, 6)` 행렬**이 만들어집니다.
  * 이후 `np.mean((y_pred - y_true)**2)`를 계산하면 36개 원소의 평균인 엉뚱한 스칼라가 반환되어 모델이 전혀 엉터리로 학습됩니다. (반드시 `.reshape(-1)`이나 `.squeeze()`로 shape을 일치시켜야 합니다.)
* **연산 괄호 함정 (MSE 계산):**
  * `np.mean(d**2)`: 원소별 제곱 후 평균 $\rightarrow$ **올바른 MSE**
  * `np.mean(d)**2`: 평균을 먼저 구한 뒤 제곱 $(\frac{1}{m}\sum d_i)^2$ $\rightarrow$ **완전히 틀린 식**

### 4. View (메모리 공유) vs Copy (독립 복사본) 총정리
`b`를 수정했을 때 원본 `a`까지 같이 바뀌는지 여부를 묻는 단골 문제입니다.
* **View를 반환하는 연산 (원본 수정됨, `np.shares_memory(a, b) == True`):**
  * 기본 슬라이싱: `b = a[1:3, :]`
  * `.reshape()` (메모리 연속성이 유지되는 경우 대부분), `.ravel()` (연속 메모리일 때)
  * 전치 연산: `b = a.T` 또는 `np.transpose(a)`
  * `b = a.view()`
* **Copy를 반환하는 연산 (원본 보존됨, `np.shares_memory(a, b) == False`):**
  * 팬시 인덱싱: `b = a[[0, 2]]`
  * 불리언 마스킹: `b = a[a > 0]`
  * 산술 연산: `b = a + 1`, `b = a * 2`
  * `.flatten()` (항상 새로운 복사본 반환!)
  * `np.append()`, `np.concatenate()`, `b = a.copy()`

### 5. 불리언 마스킹 및 축(Axis) 기반 집계 연산
* **불리언 논리 연산자:** NumPy 배열에 파이썬 키워드 `and`, `or`, `not`을 쓰면 `ValueError: The truth value of an array with more than one element is ambiguous` 에러가 발생합니다. 반드시 비트 연산자 **`&` (AND), `|` (OR), `~` (NOT)**를 사용해야 하며, 연산자 우선순위 때문에 **각 조건을 괄호 `()`로 감싸야** 합니다.
  * 예: `arr[(arr > 2) & (arr < 8)]`
* **집계 함수의 `axis` 방향 (2차원 배열 `(rows, cols)` 기준):**
  * `axis=0`: 0번 축(행 방향, 위$\to$아래)을 따라 압축하므로 **각 열(Column)별 통계량**이 나옵니다. 결과 shape: `(cols,)`
  * `axis=1`: 1번 축(열 방향, 왼$\to$오른)을 따라 압축하므로 **각 행(Row)별 통계량**이 나옵니다. 결과 shape: `(rows,)`
  * `axis=None` (지정 안 함): 전체 원소를 압축하여 `ndarray`가 아닌 **NumPy 스칼라(`np.float64` 등)**를 반환합니다.

---

# PART 2. 이론 2 (DND Theory Test 2: Lecture 7~12, 119문항)

## [그룹 2-A] 모델 성능 평가 지표 및 데이터 증강/규제 (Lecture 7, Q1~Q23)

### 1. 회귀(Regression) 평가 지표
정답 $y_i$와 예측값 $\hat{y}_i$에 대해:
* **MAE (Mean Absolute Error):** $\frac{1}{m}\sum_{i=1}^m |y_i - \hat{y}_i|$
  * 오차에 선형적으로 비례하므로 **이상치(Outlier)에 덜 민감**하며, 원래 타겟 변수와 **동일한 단위(Unit)**를 가집니다. ($0$에서 미분 불가능)
* **MSE (Mean Squared Error):** $\frac{1}{m}\sum_{i=1}^m (y_i - \hat{y}_i)^2$
  * 오차를 제곱하므로 **큰 오차(이상치)에 훨씬 강한 패널티**를 부여하며, 단위가 원래 단위의 제곱이 됩니다.
* **RMSE (Root Mean Squared Error):** $\sqrt{\text{MSE}}$
  * 큰 오차에 민감한 MSE의 성질을 유지하면서도 단위를 원래 타겟과 동일하게 복원합니다.

### 2. 분류(Classification) 평가 지표와 불균형 데이터 함정
혼동 행렬(Confusion Matrix)에서 $TP$(진양성), $FP$(위양성), $FN$(위음성), $TN$(진음성) 기준:
* **정확도 (Accuracy):** $\frac{TP + TN}{TP + TN + FP + FN}$
  * **클래스 불균형(Class Imbalance) 함정:** 예를 들어 전체 샘플의 $95\%$가 음성(정상)이고 $5\%$만 양성(암 환자)인 데이터에서, 모든 샘플을 무조건 음성으로 예측하는 바보 모델도 정확도가 $0.95$($95\%$)가 됩니다. 따라서 불균형 데이터에서는 Accuracy만 보면 모델 성능을 심각하게 오판하게 됩니다.
* **정밀도 (Precision):** $\frac{TP}{TP + FP}$ ("모델이 양성이라고 예측한 것 중 실제 양성의 비율" — 오탐지 최소화 중요 시, 예: 스팸 필터)
* **재현율 (Recall / Sensitivity):** $\frac{TP}{TP + FN}$ ("실제 양성인 것 중 모델이 놓치지 않고 찾아낸 비율" — 미탐지 최소화 중요 시, 예: 암 진단, 사기 탐지)
* **F1 점수 (F1-Score):** 정밀도와 재현율의 **조화평균(Harmonic Mean)**
  $$F_1 = 2 \cdot \frac{\text{Precision} \cdot \text{Recall}}{\text{Precision} + \text{Recall}} = \frac{2TP}{2TP + FP + FN}$$
  * Precision과 Recall 중 어느 한쪽이라도 $0$에 가까우면 F1 점수도 급격히 낮아지므로, 불균형 데이터에서 균형 잡힌 성능을 평가할 때 핵심적으로 사용됩니다.
* **다중 클래스 혼동 행렬 ($K \times K$):** 보통 행(Row)이 실제 클래스, 열(Column)이 예측 클래스를 나타내며, 주대각선(Main diagonal) 원소들의 합을 전체 샘플 수로 나눈 값이 Accuracy입니다.

### 3. 데이터 증강 (Data Augmentation)의 원칙과 함정
* **적용 대상 및 타이밍 (가장 빈번한 출제 함정):**
  1. 반드시 **훈련 세트(Training set)에만** 적용합니다. 검증 세트나 테스트 세트에는 절대 적용하지 않습니다.
  2. 반드시 **Train / Validation 분할 이후에** 적용해야 합니다. 분할 전에 증강하면 원본 이미지와 변형된 이미지가 각각 Train과 Validation에 나뉘어 들어가 **데이터 누출(Data Leakage)**이 발생합니다.
* **레이블 보존 (Label-Preserving) 원칙:** 변형을 가한 뒤에도 정답 레이블이 바뀌지 않아야 합니다.
  * 개/고양이 분류: 좌우 반전(Horizontal flip), 미세 회전, 크롭(Crop), 밝기 조절 가능.
  * 손글씨 숫자(MNIST): 좌우 반전이나 $180^\circ$ 회전을 하면 `6`이 `9`가 되거나 숫자가 깨지므로 **레이블이 훼손**됩니다.
  * 표 형식 데이터(Tabular Data): 열(Feature) 값을 무작위로 섞으면(Shuffle) 샘플의 의미가 파괴되므로 금지되며, 연속형 변수에 미세한 가우시안 노이즈 추가, 일부 특성 마스킹, 같은 클래스 샘플 간 보간(SMOTE, Mixup) 등을 제한적으로 사용합니다.

### 4. 입력 노이즈 주입과 드롭아웃 (Dropout)
* **작동 원리:** 훈련 중 입력이나 은닉층 뉴런의 일부를 확률 $p$로 무작위 $0$으로 만들거나 노이즈를 더해, 네트워크가 특정 뉴런이나 특정 입력 특징에 과도하게 의존(Co-adaptation)하는 것을 막는 **규제(Regularization)** 기법입니다.
* **학습 곡선 변화:** 규제가 작동하므로 **훈련 손실(Training loss)은 규제 없을 때보다 다소 높아지고 수렴에 더 많은 에폭이 걸리지만**, 검증 손실과의 격차(Overfitting)가 줄어들어 일반화 성능이 향상됩니다.
* **추론(Evaluation / Test) 시 동작:** 추론 시에는 드롭아웃을 **반드시 비활성화(`model.eval()`)**하여 모든 뉴런을 사용하고, 훈련 시 탈락 비율을 보정하기 위해 출력을 스케일링(Inverted dropout의 경우 훈련 시 $1/(1-p)$를 곱하므로 추론 시 그대로 통과)합니다.

---

## [그룹 2-B] 공간 구조 학습을 위한 합성곱 신경망 (CNN, Lecture 8, Q24~Q45)

### 1. MLP 대비 CNN의 구조적 우위 (Inductive Bias)
고해상도 이미지(예: $256 \times 256 \times 3$)를 1차원 벡터로 펼쳐 MLP에 넣으면 입력 차원이 약 20만 개가 되어 첫 층에서만 수천만 개의 파라미터가 폭발하고, 픽셀 간의 2차원 공간적 인접성(Spatial locality)이 파괴됩니다. CNN은 다음 두 가지 핵심 원리로 이를 해결합니다.
1. **지역 연결성 (Local Connectivity):** 커널(필터)이 이미지의 작은 국소 영역(예: $3 \times 3$)만 훑으며 지역적 특징(엣지, 질감 등)을 추출합니다.
2. **가중치 공유 (Weight Sharing):** 하나의 커널이 이미지 전체 위치를 슬라이딩하며 **동일한 가중치**를 재사용하므로 파라미터 수가 이미지 해상도와 무관하게 극적으로 줄어듭니다.

### 2. 합성곱(Convolution) 출력 크기 및 파라미터 수 공식 (필수 암기)
* **출력 특징 맵(Feature Map) 크기 공식:**
  입력 크기 $N$ (높이 $H$, 너비 $W$), 커널 크기 $K$, 패딩(Padding) $P$, 스트라이드(Stride) $s$일 때:
  $$N_{\text{out}} = \left\lfloor \frac{N + 2P - K}{s} \right\rfloor + 1$$
  * *유용한 특수 케이스:* $s = 1$일 때 입력과 출력의 공간 크기를 똑같이 유지(Same padding)하려면 $P = \frac{K - 1}{2}$ (예: $K=3 \implies P=1$, $K=5 \implies P=2$)를 사용합니다.
* **합성곱 층(`Conv2d(C_in, C_out, K)`) 학습 파라미터 수 공식:**
  $$\text{Parameters} = (C_{\text{in}} \times K \times K + 1) \times C_{\text{out}}$$
  *(편향이 없을 경우 $+1$ 제외. **주의: 입력 이미지의 가로·세로 해상도 $H, W$는 파라미터 수 계산에 전혀 들어가지 않습니다!**)*

### 3. 풀링(Pooling)과 등변성(Equivariance) vs 불변성(Invariance)
* **풀링 층 (Max Pooling / Average Pooling):**
  * 특징 맵의 공간 해상도를 줄여(Downsampling) 계산량을 줄이고, 다음 층의 **수용 영역(Receptive Field)**을 넓혀줍니다.
  * **학습 가능한 파라미터가 0개**입니다. (윈도우 크기와 스트라이드는 하이퍼파라미터입니다.)
* **평행이동 등변성 (Translation Equivariance) vs 불변성 (Translation Invariance):**
  * **합성곱(Conv) 연산 자체**는 입력 이미지에서 객체가 오른쪽으로 2픽셀 이동하면 출력 특징 맵에서도 활성화 위치가 똑같이 2픽셀 이동하는 **평행이동 등변성**을 가집니다.
  * 여기에 **풀링(Pooling)**이 결합되면서, 입력의 작은 위치 변화에도 풀링 출력값이 거의 변하지 않는 **근사적 평행이동 불변성(Approximate Translation Invariance)**을 획득합니다.

### 4. Flatten과 완전연결층(FC) 전환부의 함정
* 전통적인 LeNet/VGG 스타일 CNN에서는 합성곱 블록의 마지막 출력 텐서 `(C, H, W)`를 길이 $C \cdot H \cdot W$의 1차원 벡터로 펼친(`Flatten`) 뒤 완전연결층(FC)에 연결합니다.
* 합성곱 층 자체는 임의 크기의 입력 이미지를 받을 수 있지만, **첫 번째 FC 층의 입력 가중치 차원이 $C \cdot H \cdot W$로 고정**되어 있기 때문에, 이런 구조에서는 테스트 이미지의 해상도도 훈련 이미지와 동일해야 합니다. (이를 해결하려면 Global Average Pooling을 사용합니다.)

---

## [그룹 2-C] 심층 신경망의 학습 안정화와 지식 재사용 (Lecture 9, Q46~Q60)

### 1. 불안정한 기울기 (Unstable Gradients: 소실과 폭발)
* **기울기 소실 (Vanishing Gradient):** 시그모이드($\max \sigma' = 0.25$)나 tanh 같은 포화(Saturating) 활성함수를 깊은 층에 사용하면, 역전파 시 $0.25$보다 작은 값들이 층 수만큼 거듭 곱해지면서 입력층에 가까운 초기 층의 그래디언트가 $0$으로 수렴해 **초기 층이 전혀 학습되지 않는 현상**입니다.
* **기울기 폭발 (Exploding Gradient):** 가중치 초기값이 너무 크거나 순환 신경망에서 특잇값이 $1$보다 크면 그래디언트가 지수적으로 커져 가중치가 `NaN`으로 발산하는 현상입니다. (Gradient Clipping 등으로 완화)

### 2. 배치 정규화 (Batch Normalization, BatchNorm)
* **작동 원리:** 각 미니배치마다 채널/특징별로 평균 $\mu_B$와 분산 $\sigma_B^2$을 구해 정규화($\hat{x} = \frac{x - \mu_B}{\sqrt{\sigma_B^2 + \epsilon}}$)한 뒤, 표현력 유지를 위해 **학습 가능한 스케일 파라미터 $\gamma$와 이동(Shift) 파라미터 $\beta$**를 적용합니다:
  $$y = \gamma \hat{x} + \beta$$
* **학습 대상 vs 통계량 함정:** $\gamma$와 $\beta$는 경사하강법으로 학습되는 **파라미터**이지만, 미니배치의 $\mu_B$와 $\sigma_B^2$는 데이터에서 계산되는 통계량일 뿐 미분 업데이트 대상이 아닙니다.
* **훈련 시 vs 추론 시 동작 차이 (매우 중요):**
  * **훈련 시:** 현재 미니배치의 $\mu_B, \sigma_B^2$를 사용하여 정규화하고, 동시에 전체 데이터의 통계를 추정하기 위해 이동 평균(Running mean / Running variance)을 갱신합니다.
  * **추론(Test) 시:** 배치 크기가 1일 수도 있고 결정론적(Deterministic) 예측이 필요하므로, 미니배치 통계를 계산하지 않고 **훈련 중 누적해 둔 이동 평균(Running averages)**을 사용하여 정규화합니다.

### 3. 잔차 네트워크 (ResNet & Skip Connections)
* **핵심 수식:** 층 블록이 입력 $x$로부터 목표 매핑 $H(x)$를 직접 학습하는 대신, 잔차 함수 $F(x) = H(x) - x$를 학습하도록 **항등 지름길 연결(Identity Skip Connection)**을 추가합니다:
  $$y = F(x; W) + x$$
* **기울기 소실 해결 원리:** 손실 $L$을 입력 $x$로 미분하면 연쇄법칙에 의해:
  $$\frac{\partial L}{\partial x} = \frac{\partial L}{\partial y} \left( \frac{\partial F(x; W)}{\partial x} + I \right)$$
  가중치 층의 미분값 $\frac{\partial F}{\partial x}$가 아무리 작아지더라도, **$+ I$ 항을 통해 상류 그래디언트가 감쇠 없이 하위 층으로 직접 전달되는 고속도로**가 열립니다.
* **구조적 특징:**
  * 입력 $x$와 출력 $F(x)$의 차원이 같다면 Identity skip connection은 **추가 학습 파라미터가 0개**입니다. (채널 수나 해상도가 바뀔 때만 차원을 맞추기 위해 $1 \times 1$ 합성곱 Projection을 사용합니다.)
  * ResNet 패턴은 CNN에만 국한되지 않고, 깊은 MLP나 Transformer 등 모든 심층 신경망에 보편적으로 적용됩니다.

### 4. 전이학습 (Transfer Learning) 전략
대규모 데이터셋(예: ImageNet)에서 사전학습된(Pre-trained) 모델의 가중치를 가져와 새로운 목표 과제(Target task)에 활용하는 기법입니다.
* **적용 조건:** 원천 과제(Source)의 저수준·중수준 특징(엣지, 질감, 형태)이 목표 과제와 유사할 때 효과적입니다. 두 도메인이 완전히 이질적이면 오히려 성능이 떨어지는 **음의 전이(Negative Transfer)**가 발생할 수 있습니다.
* **두 가지 주요 모드:**
  1. **특징 추출기 (Feature Extraction):** 기존 분류기 헤드(마지막 FC 층)를 새 과제의 클래스 수에 맞는 새 헤드로 교체한 뒤, 사전학습된 백본(Backbone) 가중치는 모두 **동결(`requires_grad = False`)**하고 새로 추가한 헤드만 학습합니다. (목표 데이터가 매우 적을 때 유리)
  2. **미세 조정 (Fine-tuning):** 새 헤드를 어느 정도 학습시킨 후, 백본의 상위 일부 층 또는 전체 층의 동결을 해제(`requires_grad = True`)하고 사전학습된 좋은 가중치가 망가지지 않도록 **매우 작은 학습률(Small learning rate)**로 전체를 함께 업데이트합니다.

---

## [그룹 2-D] 순차 데이터·자연어 처리 및 표현 학습 아키텍처 (Lecture 10~12, Q61~Q119)

### 1. 순환 신경망 (RNN, Lecture 10, Q61~Q74)
가변 길이의 시퀀스 데이터 $(x_1, x_2, \dots, x_T)$를 처리하기 위해 이전 시점의 기억인 은닉 상태(Hidden State) $h_{t-1}$를 현재 시점으로 전달합니다.
* **핵심 수식:**
  $$h_t = \tanh(W_{hh} h_{t-1} + W_{xh} x_t + b_h), \quad \hat{y}_t = g(W_{hy} h_t + b_y)$$
* **파라미터 공유와 계산 복잡도 (단골 출제 포인트):**
  * **파라미터 수:** 모든 타임스텝 $t = 1 \dots T$가 동일한 가중치 행렬($W_{hh} \in \mathbb{R}^{d_h \times d_h}$, $W_{xh} \in \mathbb{R}^{d_h \times d_{\text{in}}}$)을 공유하므로, **학습 파라미터 수는 시퀀스 길이 $T$와 완전히 무관**합니다.
  * **계산량 및 병렬화:** 시퀀스 길이 $T$가 길어지면 순전파/역전파 연산량은 $T$에 선형 비례해 증가하며, $h_t$를 계산하려면 반드시 $h_{t-1}$이 먼저 끝나야 하므로 **타임스텝 축을 따른 병렬 처리가 불가능**합니다.
* **입출력 아키텍처 유형:**
  * **Many-to-One ($N \to 1$):** 시퀀스 전체를 읽고 마지막 $h_T$로 단일 결과 예측 (예: 영화 리뷰 감성 분류).
  * **One-to-Many ($1 \to N$):** 단일 입력(예: 이미지 CNN 특징 벡터)으로부터 시퀀스 생성 (예: 이미지 캡셔닝).
  * **Many-to-Many (Synced, $N \to N$):** 매 스텝 입력마다 즉시 출력 (예: 품사 태깅, 비디오 프레임별 분류).
  * **Many-to-Many (Encoder-Decoder / Seq2seq, $M \to N$):** 입력 시퀀스 전체를 인코더가 압축한 뒤 디코더가 다른 길이의 출력 시퀀스를 생성 (예: 기계 번역).
* **장기 의존성 문제와 학습/생성 기법:**
  * **BPTT (Backpropagation Through Time):** 시퀀스를 시간 축으로 펼쳐 역전파합니다. 시퀀스가 너무 길면 메모리 부족과 기울기 소실/폭발이 발생하므로, 일정 구간 $k$ 스텝씩 끊어서 역전파하는 **Truncated BPTT**를 사용합니다.
  * **장기 의존성(Long-term dependency) 한계:** 기본 RNN은 시간 간격이 멀어지면 초기 시점의 정보가 지수적으로 희석되어 기억하지 못하며, 이를 보완하기 위해 게이트(Gate) 메커니즘을 도입한 **LSTM**과 **GRU**가 등장했습니다.
  * **자기회귀 생성 (Autoregressive Generation):** 추론 시에는 `<START>` 토큰으로 시작해 예측한 토큰을 다음 스텝의 입력으로 되먹이며, `<END>`(EOS) 토큰이 나올 때까지 반복합니다. (이때는 추론이므로 가중치 업데이트를 하지 않으며, 무작위성과 다양성을 조절하기 위해 **Temperature scaling**, **Top-$k$**, **Nucleus(Top-$p$) 샘플링**을 사용합니다.)

### 2. 단어 표현과 어텐션 메커니즘 (Lecture 11, Q75~Q103)
* **One-hot 인코딩 vs 단어 임베딩 (Word Embedding):**
  * **One-hot 인코딩:** 어휘 사전 크기 $|V|$ 차원의 벡터에서 해당 단어 위치만 $1$이고 나머지는 $0$인 희소(Sparse) 벡터입니다. 차원이 너무 크고, 모든 서로 다른 단어 벡터 간의 내적이 $0$이므로 **단어 간 의미적 유사도를 전혀 표현하지 못합니다.**
  * **단어 임베딩:** 단어를 저차원의 연속적인 밀집 벡터(Dense vector, 예: $d=128, 300$)로 매핑하는 학습 가능한 룩업 테이블(Embedding layer)입니다. 의미가 유사한 단어들은 임베딩 공간에서 가까운 위치(높은 코사인 유사도)에 모이게 됩니다.
* **어텐션 메커니즘 (Attention Mechanism)의 등장 배경과 원리:**
  * **기존 Seq2seq의 한계:** 인코더가 입력 문장 전체(길이가 5단어든 50단어든)를 **고정 크기의 단일 컨텍스트 벡터(Context vector)** 하나로 압축해야 하므로, 문장이 길어질수록 앞부분 정보가 유실되는 **정보 병목(Information Bottleneck)**이 발생합니다.
  * **어텐션의 해결책:** 디코더가 출력 단어를 생성하는 매 스텝 $t$마다, 인코더의 **모든 시점 은닉 상태($h_1, \dots, h_T$)**를 직접 참조하여 현재 가장 관련성이 높은 입력 위치에 높은 가중치를 부여합니다.
  * **Query, Key, Value (Q, K, V) 연산 과정:**
    1. **유사도 점수 (Attention Score) 계산:** 디코더의 현재 질의(**Query**, $q$)와 인코더 각 위치의 키(**Key**, $k_i$) 간의 유사도를 내적 등으로 계산합니다.
    2. **어텐션 가중치 (Attention Weights) 산출:** 점수 벡터에 **Softmax**를 취해 합이 $1$인 확률 분포 $\alpha_i$를 만듭니다.
    3. **컨텍스트 벡터 생성:** 각 위치의 값(**Value**, $v_i$)에 어텐션 가중치 $\alpha_i$를 곱해 **가중합(Weighted sum)** $\sum_i \alpha_i v_i$를 구합니다.

### 3. 트랜스포머와 비지도 표현 학습 (Lecture 12, Q104~Q119)
* **트랜스포머 (Transformer) 아키텍처 핵심:**
  * **순환(Recurrence) 제거 및 병렬화:** RNN을 완전히 버리고 **Self-Attention**만을 사용하여, 시퀀스 내 모든 토큰 쌍 간의 관계를 한 번의 행렬 곱으로 계산합니다. 이로써 학습 시 **시퀀스 전체의 완전한 병렬 처리**가 가능해졌고, 거리에 상관없이 임의의 두 단어 간 **직접적인 의존성 경로($O(1)$ 거리)**를 확보했습니다.
  * **Scaled Dot-Product Attention:**
    $$\text{Attention}(Q, K, V) = \text{softmax}\left(\frac{QK^T}{\sqrt{d_k}}\right)V$$
    * **$\sqrt{d_k}$로 나누는 이유:** 차원 $d_k$가 커질수록 내적값 $QK^T$의 분산이 커져 Softmax 입력값이 극단적으로 커지고, 이로 인해 Softmax의 기울기가 $0$에 가까워지는 **기울기 소실 현상을 방지**하기 위함입니다.
  * **위치 인코딩 (Positional Encoding):** Self-Attention은 집합(Set) 연산과 같아서 입력 토큰의 순서를 구별하지 못하므로(Permutation equivariant), 토큰 임베딩에 **위치 정보를 담은 벡터(Positional Encoding)**를 더해 순서 정보를 주입합니다.
  * **Multi-Head Attention:** 입력을 여러 개의 헤드(Head)로 투영해 서로 다른 표현 부분공간(Representation subspaces)에서 다양한 문법적·의미적 관계를 동시에 포착한 뒤 결합(Concatenate)합니다.
  * **Causal Masking (Decoder Self-Attention):** 언어 생성 디코더에서는 미래 시점의 토큰을 미리 컨닝하지 못하도록 상삼각 행렬 영역에 $-\infty$를 더해 Softmax 가중치가 $0$이 되게 차단합니다.
* **비지도 표현 학습 — 오토인코더 (Autoencoder):**
  * 정답 레이블 없이 입력 $x$를 저차원의 잠재 벡터(Latent representation) $z$로 압축하는 **인코더(Encoder)**와, $z$로부터 원래 입력 $\hat{x}$를 복원하는 **디코더(Decoder)**로 구성됩니다.
  * 손실함수는 입력과 복원 출력 간의 차이인 **재구성 오차(Reconstruction Loss, 예: $\|x - \hat{x}\|^2$)**를 최소화하며, 차원 축소, 노이즈 제거(Denoising Autoencoder), 이상 탐지(Anomaly Detection) 등에 활용됩니다.

---

# PART 3. 시험 직전 최종 함정 점검 체크리스트

복수 정답(Select all true statements) 문제를 풀 때, 각 보기를 읽으며 아래 5가지 기준과 대조해 보세요.

1. **학습 파라미터 vs 비학습 요소 구분:**
   * **학습됨:** $\theta$, $W$, $b$, BatchNorm의 $\gamma, \beta$, Word Embedding 행렬, Attention의 $W_Q, W_K, W_V$.
   * **학습 안 됨:** 입력 $X$, 정답 $y$, 활성함수 $g$, 커널 크기 $K$, 패딩 $P$, 스트라이드 $s$, 풀링 층, BatchNorm의 미니배치 통계($\mu_B, \sigma_B^2$), Identity skip connection.
2. **스칼라 vs 배열/텐서:**
   * 손실함수 $J(\theta)$의 결과는 무조건 **스칼라**.
   * NumPy에서 `axis` 없이 집계(`np.sum(a)`)하면 **NumPy 스칼라**, `axis` 지정 시 **`ndarray`**, `keepdims=True` 시 **차원 수 유지**.
   * NumPy 정수 인덱싱(`a[:, 0]`)은 **차원 축소**, 슬라이싱(`a[:, 0:1]`)과 팬시 인덱싱(`a[:, [0]]`)은 **차원 유지**.
3. **훈련 시점 vs 추론 시점:**
   * **훈련 시에만 수행:** 데이터 증강, 드롭아웃(뉴런 무작위 비활성화), BatchNorm의 미니배치 $\mu_B, \sigma_B^2$ 계산 및 이동 평균 업데이트, 역전파 가중치 갱신.
   * **추론 시 수행:** 원본 테스트 데이터 사용, 드롭아웃 끄기, BatchNorm 이동 평균 사용, 자기회귀 생성 시 가중치 업데이트 없이 토큰 순차 예측.
4. **시퀀스 길이 $T$에 대한 의존성:**
   * **RNN:** 파라미터 수는 $T$와 **무관**, 연산량과 메모리는 $T$에 **선형 비례**, 병렬화 **불가능**.
   * **Transformer Self-Attention:** 파라미터 수는 $T$와 **무관**, Attention 행렬($QK^T$) 계산량 및 메모리는 $T^2$에 **제곱 비례**, 학습 시 병렬화 **가능**.
5. **입력 이미지 해상도 $(H, W)$에 대한 의존성:**
   * **Conv2d 및 Pooling 층:** 파라미터 수와 작동 여부가 이미지 해상도와 **무관**.
   * **Flatten 뒤의 첫 번째 FC 층:** 입력 뉴런 수($C \cdot H \cdot W$)가 해상도에 **직접 의존**.