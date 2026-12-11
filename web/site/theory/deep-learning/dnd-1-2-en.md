# Complete Integrated Study Notes for Deep Network Development (DND) Theory 1 & Theory 2

This document is a final exam-preparation reference that comprehensively covers, without omission, all core theory, mathematical formulas, tensor shape calculations, NumPy code traps, and common **incorrect-answer trap patterns** in multiple-choice questions (select all true statements) appearing in **DND Theory Test 1 (Lectures 1~6 + NumPy, 149 questions)** and **DND Theory Test 2 (Lectures 7~12, 119 questions)**.

---

# PART 1. Theory 1 (DND Theory Test 1: Lectures 1~6 + NumPy)

## [Group 1-A] Supervised Learning Pipeline Design and Model–Loss Matching (Lecture 1, 3)

### 1. Three Major Machine Learning Paradigms
* **Supervised Learning:** Learns the mapping $x \mapsto y$ from a dataset composed of pairs $(x, y)$ containing inputs $x$ and ground-truth labels $y$.
  * **Regression:** Problems whose output is a continuous real value (a scalar or vector), such as house-price or stock-price prediction.
  * **Classification:** Problems whose output is a discrete category (class), such as binary or multi-class classification.
* **Unsupervised Learning:** No ground-truth labels $y$ are provided; the model learns the statistical structure or patterns of the input data $X$ itself.
  * **Major tasks:** Clustering, dimensionality reduction (for example, PCA/Autoencoder), denoising, estimating a data distribution, and generating new samples.
* **Reinforcement Learning:** An agent interacts with an environment, takes actions according to its state, and learns a policy that maximizes the cumulative sum of **sparse and delayed rewards**.
  * **Credit Assignment Problem:** A problem unique to reinforcement learning in which it is difficult to determine which past action made the decisive contribution to a reward received dozens or hundreds of steps later.

### 2. Strict Distinctions Among Data, Hypothesis Function, Parameters, and Loss Function
* **Data point:** One data sample is the pair $(x^{(i)}, y^{(i)})$.
* **Subject and target of learning (optimization):** The only values updated to minimize the loss function $J(\theta)$ during training are the **model parameters $\theta$ (or weights $W$ and biases $b$)**.
  * *Trap pattern:* Statements such as "modify the input $X$ during training," "change the ground truth $y$ to reduce the error," and "differentiate and change the formula of the activation function $g$" are all false.
* **Output form of the loss function $J(\theta)$:** Regardless of whether there are $m$ samples or the label $y$ is a multidimensional vector, the final loss $J(\theta)$ over the entire dataset must be a **single scalar (Scalar, a $1 \times 1$ real number)** because operations such as norms or averaging reduce it to a scalar.

### 3. Standard Matching of Hypothesis Function ($h_\theta$), Activation Function ($g$), and Loss Function ($J$) by Task
| Task Type | Output-Layer Activation $g(z)$ | Hypothesis $h_\theta(x)$ and Output Range | Standard Loss $J(\theta)$ | Notes and Trap Points |
| :--- | :--- | :--- | :--- | :--- |
| **Linear Regression**<br>(Regression) | Identity function<br>$g(z) = z$ | $\hat{y} = X\theta$<br>Range: $(-\infty, +\infty)$ | **Mean Squared Error (MSE)**<br>$\frac{1}{2m}\sum_{i=1}^m (\hat{y}^{(i)} - y^{(i)})^2$ | Geometrically represents a **hyperplane** in the input space |
| **Binary Classification**<br>(Binary Class.) | Sigmoid<br>$\sigma(z) = \frac{1}{1+e^{-z}}$ | $\hat{y} = \sigma(X\theta)$<br>Range: $(0, 1)$ (probability interpretation) | **Binary Cross-Entropy (BCE)**<br>$-\frac{1}{m}\sum [y\log\hat{y} + (1-y)\log(1-\hat{y})]$ | The decision boundary is the hyperplane $\theta^T x = 0$ (based on $\hat{y}=0.5$) |
| **Multi-class Classification**<br>(Multi-class) | Softmax<br>$\frac{e^{z_k}}{\sum_{j=1}^K e^{z_j}}$ | $\hat{y}_k \in (0, 1)$, $\sum_{k=1}^K \hat{y}_k = 1$ | **Categorical Cross-Entropy (CE)**<br>$-\frac{1}{m}\sum_{i=1}^m \sum_{k=1}^K y_{k}^{(i)} \log \hat{y}_{k}^{(i)}$ | The ground truth $y$ is usually a **one-hot encoded** vector |

* **Why should MSE not be used for classification problems?**
  * Combining MSE after sigmoid or softmax outputs makes the loss $J(\theta)$ **non-convex**, creating many local minima and flat regions (saddles/plateaus). Moreover, when a prediction is completely wrong (for example, $y=1, \hat{y} \to 0$), the sigmoid derivative $\hat{y}(1-\hat{y}) \to 0$ causes the gradient to vanish. In contrast, the logarithm in BCE/CE cancels the exponential, preserves convexity, and provides a large gradient when the error is large.

### 4. Matrix Shape Rules (Vectorized Notation)
Assume $m$ samples and $n$ input features. For bias handling, a constant $x_0 = 1$ is added as the first column of the design matrix.
* **Input matrix $X$:** $\mathbb{R}^{m \times (n+1)}$ (each row is one sample $x^{(i)T}$)
* **Parameter vector $\theta$:** $\mathbb{R}^{(n+1) \times 1}$ ($n$ weights + one bias $\theta_0$)
* **Prediction vector $\hat{y}$ and ground-truth vector $y$:** $\mathbb{R}^{m \times 1}$
* **Matrix multiplication check:** $X \theta \implies (m \times (n+1)) \cdot ((n+1) \times 1) = (m \times 1)$

### 5. Feature Scaling
* **Purpose:** Align features with different units (for example, age $0\sim 100$ and annual salary $10^7 \sim 10^8$) to prevent the loss contours from becoming severely elongated ellipses. This **reduces oscillation in gradient descent and greatly accelerates convergence**. (Scaling does not affect convergence speed when the closed-form normal equation is used.)
* **Standardization / Z-score Normalization:**
  $$x' = \frac{x - \mu}{\sigma}$$
  * Transforms the data to have mean $0$ and standard deviation $1$.
  * The value range is unbounded ($(-\infty, \infty)$), and because it does not directly depend on the minimum and maximum, it is **much more robust to outliers** than Min-Max scaling.
* **Min-Max Scaling:**
  $$x' = \frac{x - x_{\min}}{x_{\max} - x_{\min}}$$
  * Compresses all values strictly into $[0, 1]$. If even one extreme outlier ($x_{\max}$) exists, the rest of the normal data become clustered in a very narrow interval near $0$.
* **Beware of Data Leakage:** The mean $\mu$, standard deviation $\sigma$, $x_{\min}$, and $x_{\max}$ must be calculated **only from the training set**, then the same statistics must be used to transform the validation and test sets.

---

## [Group 1-B] Optimization Convergence Conditions and Generalization Control (Lecture 2, 4)

### 1. Conditions for Guaranteeing the Global Optimum
For gradient descent to converge to a unique global minimum regardless of its initial value, both of the following conditions must hold.
1. The loss function $J(\theta)$ must be **convex**.
2. The learning rate $\alpha$ must be **sufficiently small** to avoid divergence.

* **Convexity by model:**
  * **Convex (global optimum guaranteed):** Linear regression + MSE, logistic regression + BCE, and linear/logistic regression with L2 regularization (Ridge).
  * **Non-convex (global optimum not guaranteed):** Multilayer perceptrons (MLPs) with at least one hidden layer, sigmoid + MSE, and all ReLU neural networks.

### 2. Normal Equation and the Closed-Form Solution with L2 Regularization (Ridge)
For linear regression, this closed-form solution obtains the optimal $\theta$ directly with a single matrix operation, without iterative gradient descent.
* **Basic normal equation:** $\theta = (X^T X)^{-1} X^T y$
* **Normal equation with L2 regularization:**
  $$\theta = (X^T X + \lambda I)^{-1} X^T y$$
* **Key exam points:**
  1. **Size of matrix $I$:** The dimension of the identity matrix $I$ is not $m \times m$; it is the **number of parameters, $(n+1) \times (n+1)$** because $X^T X$ is $(n+1) \times (n+1)$. (In practice, the $(0,0)$ element of $I$ is sometimes set to $0$ to avoid regularizing the intercept $\theta_0$.)
  2. **Numerical stability:** Adding $\lambda > 0$ makes the matrix always invertible (positive definite), even if $X^T X$ is singular, meaning it has no inverse, as when $m < n+1$ or features have multicollinearity.
  3. **Advantages and disadvantages:** No learning-rate selection or iteration is needed, but if the feature count $n$ is very large, matrix inversion is very slow due to $O(n^3)$ complexity. It also **cannot be used for logistic regression or neural networks because no closed-form solution exists**.

### 3. Diagnosing and Solving Underfitting vs. Overfitting
* **Underfitting (High Bias):** The model is too simple to learn even the patterns in the training data.
  * **Symptoms:** Both training loss ($J_{\text{train}}$) and validation/test loss ($J_{\text{val}}, J_{\text{test}}$) are **large and similar to each other**.
  * **Solutions:** Increase model capacity (more hidden layers/neurons or polynomial features), decrease regularization ($\lambda$), and train longer.
* **Overfitting (High Variance):** The model is too complex and memorizes noise in the training data.
  * **Symptoms:** Training loss ($J_{\text{train}}$) keeps becoming very small, but validation loss ($J_{\text{val}}$) begins increasing at some point, so the **gap between the two losses (generalization gap) widens greatly**.
  * **Traps concerning influencing factors:**
    * Fewer training samples ($m_{\text{train}}$) $\rightarrow$ overfitting **worsens**
    * More parameters $\rightarrow$ overfitting **worsens**
    * Increasing or decreasing the **test-data count ($m_{\text{test}}$) has no effect on whether overfitting occurs or on model training itself** (it only changes the measurement variance of the evaluation metric).
  * **Solutions:** Collect more training data, data augmentation, stronger L1/L2 regularization (increase $\lambda$), dropout, early stopping, and smaller model size.

### 4. Early Stopping and Hyperparameters
* **Early Stopping:** As training epochs progress, monitor **validation loss ($J_{\text{val}}$)**. When $J_{\text{val}}$ stops decreasing and starts increasing, stop training and **restore the parameters from the point with the lowest validation loss**.
  * *Caution:* Never stop based on **test loss ($J_{\text{test}}$)**. Using the test set to select a model or stopping point causes **data leakage / cheating** and overestimates generalization performance.
* **Parameters vs. Hyperparameters:**
  * **Parameters:** Values learned directly from data by gradient descent (backpropagation), such as weights $W$, biases $b$, and batch-normalization parameters $\gamma, \beta$.
  * **Hyperparameters:** Values set by a human before training or tuned with a validation set, such as learning rate $\alpha$, number of hidden layers/units, mini-batch size, regularization coefficient $\lambda$, epoch count, kernel size $K$, stride $s$, and dropout rate $p$.

---

## [Group 1-C] Multilayer Perceptron (MLP) Architecture and Backpropagation Derivatives (Lecture 5, 6)

### 1. Roles and Non-linearity of Activation Functions
* **Why non-linearity is essential:** If no activation function is used in hidden layers (identity $g(z)=z$), or if a linear function ($g(z)=cz$) is used, then associativity of matrix multiplication means that even 100 stacked layers become $W_3(W_2(W_1 x)) = (W_3 W_2 W_1) x = W_{\text{eff}} x$, giving **exactly the same expressive power as a single linear-regression model**. Non-linear activations are required to learn complex non-linear decision boundaries.
* **Comparison of major activation functions:**
  * **Sigmoid:** $\sigma(z) = \frac{1}{1+e^{-z}}$, range $(0, 1)$, derivative $\sigma'(z) = \sigma(z)(1-\sigma(z))$ (maximum $0.25$ at $z=0$). It saturates at both extremes, causing vanishing gradients, and its output is not zero-centered.
  * **Tanh:** $\tanh(z) = \frac{e^z - e^{-z}}{e^z + e^{-z}}$, range $(-1, 1)$, derivative $1 - \tanh^2(z)$ (maximum $1$ at $z=0$). It is zero-centered but still saturates at both extremes.
  * **ReLU:** $\max(0, z)$, range $[0, \infty)$, derivative $1$ for $z>0$ and $0$ for $z<0$. It does not saturate in the positive region, greatly mitigates vanishing gradients, and is computationally fast. (The Dying ReLU phenomenon may occur in the negative region.)

### 2. Fully Connected / Dense Layer Dimensions and Parameter-Count Formula
For one Dense layer with input dimension $n_{\text{in}}$ and output dimension $n_{\text{out}}$:
* **Weight matrix $W$ dimension:** $(n_{\text{out}}, n_{\text{in}})$ (or $(n_{\text{in}}, n_{\text{out}})$, depending on implementation)
* **Bias vector $b$ dimension:** $(n_{\text{out}},)$
* **Trainable parameters per layer:**
  $$\text{Parameters} = (n_{\text{in}} \times n_{\text{out}}) + n_{\text{out}} = (n_{\text{in}} + 1) \times n_{\text{out}}$$
* **Key exam trap:** Activation functions such as ReLU, Sigmoid, and Softmax have **zero trainable parameters themselves**. It is incorrect to add parameters for activation layers when computing the network's total parameter count.

### 3. Trade-offs of Mini-batch Gradient Descent (Mini-batch SGD)
When the full dataset ($m$ samples) is divided into mini-batches of size $B$:
* **Increasing batch size $B$ ($B \to m$, approaching Batch GD):**
  * The variance (noise) of the gradient estimate decreases, bringing its direction closer to the true gradient over the full dataset.
  * GPU matrix-operation parallelism improves, but **memory use and computation cost per update step increase**, and convergence into a sharp minimum can reduce generalization.
* **Decreasing batch size $B$ ($B \to 1$, approaching Stochastic GD):**
  * Each step is very fast, uses little memory, and updates frequently.
  * Gradient variance is greater, causing loss-curve oscillation, so a **smaller learning rate $\alpha$** may be necessary to prevent divergence. (Moderate noise can help escape local minima.)

### 4. Computational-Graph Backpropagation and the Chain Rule
After calculating intermediate variables in the forward pass, apply the chain rule backward from the final loss $J$, from output nodes toward input nodes, multiplying local gradients. Let the upstream gradient be $\text{grad}_c = \frac{\partial J}{\partial c}$:
* **Addition gate ($c = a + b$):** Distribute the upstream gradient unchanged to both inputs.
  $$\text{grad}_a = \text{grad}_c \cdot 1, \quad \text{grad}_b = \text{grad}_c \cdot 1$$
* **Multiplication gate ($c = a \times b$):** Multiply the upstream gradient by the opposite input (switcher).
  $$\text{grad}_a = \text{grad}_c \cdot b, \quad \text{grad}_b = \text{grad}_c \cdot a$$
* **Squaring gate ($c = b^2$):**
  $$\text{grad}_b = \text{grad}_c \cdot 2b$$
  *(Caution: multiply by $2b$, the original input variable, not $2c$!)*
* **Branch (when one variable $x$ splits into two paths $a$ and $b$):** **Add** the gradients returned by both paths.
  $$\text{grad}_x = \text{grad}_{x \to a} + \text{grad}_{x \to b}$$

---

## [Group 1-D] Tensor Operations, Broadcasting, and Memory Control (NumPy, 55 Questions)

This is a core section accounting for as many as 55 questions in Theory 1. You must be able to mentally simulate code outputs, `shape`, and memory sharing accurately.

### 1. Core NumPy Array Attributes
For the two-dimensional array `arr = np.zeros((3, 4), dtype=np.float64)`:
* `arr.shape`: A **tuple** containing the length of each axis $\rightarrow$ `(3, 4)`
* `arr.ndim`: The number of axes (dimensions), an **integer** $\rightarrow$ `2`
* `arr.size`: The total number of elements, an **integer** $\rightarrow$ `12` (`3 * 4`)
* `arr.dtype`: The element data type $\rightarrow$ `dtype('float64')`
* `arr.itemsize`: Bytes occupied by **one** element $\rightarrow$ `8` (`float64` is 64 bits = 8 bytes; `float32`/`int32` are 4 bytes)
* `arr.nbytes`: Total bytes occupied by the array $\rightarrow$ `96` (`size * itemsize`)

### 2. Rules for Indexing and Dimension Changes
When the two-dimensional array `A` has shape `(4, 5)`:
* **Integer Indexing:** **Removes** that axis (rank decreases).
  * `A[1]` $\rightarrow$ shape `(5,)` (one-dimensional)
  * `A[:, 2]` $\rightarrow$ shape `(4,)` (one-dimensional)
  * `A[1, 2]` $\rightarrow$ scalar (`ndim = 0`)
* **Slicing:** **Preserves dimensions** even if the axis length becomes 1.
  * `A[:, 2:3]` $\rightarrow$ shape `(4, 1)` (remains two-dimensional!)
  * `A[1:2, :]` $\rightarrow$ shape `(1, 5)` (remains two-dimensional!)
* **Fancy Indexing (using lists/arrays as indices):** Follows the shape of the selected index array and therefore **preserves dimensions**.
  * `A[:, [2]]` $\rightarrow$ shape `(4, 1)` (remains two-dimensional!)
  * `A[[0, 2], :]` $\rightarrow$ shape `(2, 5)`
* **Keywords for adding and preserving dimensions:**
  * `arr[:, None]` or `arr[:, np.newaxis]`: Adds a new size-1 axis at the specified position. `(4,)` $\rightarrow$ `(4, 1)`.
  * `np.sum(A, axis=1, keepdims=True)`: Retains the reduced dimension at size 1 rather than removing it. `(4, 5)` $\rightarrow$ `(4, 1)`.

### 3. Broadcasting Rules and Critical Bug Patterns
For arithmetic between two arrays, NumPy compares dimensions from the **rightmost (last) axis toward the left**. Two axes are compatible if:
1. Their sizes are **equal**, or
2. One of their sizes is **1** (the size-1 axis is copied and expanded to the other array's size).
3. If one array has fewer dimensions, axes of size 1 are automatically prepended for comparison.

* **Broadcastable/non-broadcastable examples:**
  * `(4, 3)` + `(3,)` $\rightarrow$ `(3,)` becomes `(1, 3)` and expands to `(4, 3)` $\rightarrow$ **valid, result `(4, 3)`**
  * `(4, 1)` + `(1, 3)` $\rightarrow$ both sides expand toward each other $\rightarrow$ **valid, result `(4, 3)`**
  * `(4, 3)` + `(4,)` $\rightarrow$ the trailing axes are `3` and `4`, and neither is 1 $\rightarrow$ **`ValueError` (invalid)**
* **The most dangerous "Silent Bug" trap:**
  * If `y_pred` has shape `(6,)` and `y_true` has shape `(6, 1)`, executing `diff = y_pred - y_true` does not raise an error!
  * `(6,)` is interpreted as `(1, 6)` and broadcast against `(6, 1)`, creating a **`(6, 6)` matrix containing every pairwise difference**.
  * Then `np.mean((y_pred - y_true)**2)` returns an incorrect scalar—the mean of 36 elements—and the model learns complete nonsense. (Shapes must be matched with `.reshape(-1)` or `.squeeze()`.)
* **Parentheses trap (MSE calculation):**
  * `np.mean(d**2)`: Square each element, then average $\rightarrow$ **correct MSE**
  * `np.mean(d)**2`: Average first, then square $(\frac{1}{m}\sum d_i)^2$ $\rightarrow$ **completely incorrect formula**

### 4. Complete Summary of View (Shared Memory) vs. Copy (Independent Copy)
A common question asks whether modifying `b` also changes the original `a`.
* **Operations returning a View (the original is modified, `np.shares_memory(a, b) == True`):**
  * Basic slicing: `b = a[1:3, :]`
  * `.reshape()` (in most cases when memory contiguity is preserved), `.ravel()` (for contiguous memory)
  * Transpose: `b = a.T` or `np.transpose(a)`
  * `b = a.view()`
* **Operations returning a Copy (the original is preserved, `np.shares_memory(a, b) == False`):**
  * Fancy indexing: `b = a[[0, 2]]`
  * Boolean masking: `b = a[a > 0]`
  * Arithmetic: `b = a + 1`, `b = a * 2`
  * `.flatten()` (always returns a new copy!)
  * `np.append()`, `np.concatenate()`, `b = a.copy()`

### 5. Boolean Masking and Axis-Based Aggregation
* **Boolean logical operators:** Using the Python keywords `and`, `or`, or `not` on NumPy arrays raises `ValueError: The truth value of an array with more than one element is ambiguous`. The bitwise operators **`&` (AND), `|` (OR), and `~` (NOT)** must be used, and **each condition must be enclosed in parentheses `()`** because of operator precedence.
  * Example: `arr[(arr > 2) & (arr < 8)]`
* **Direction of the `axis` aggregation argument (for a two-dimensional `(rows, cols)` array):**
  * `axis=0`: Reduces along axis 0 (row direction, top$\to$bottom), producing a statistic for **each column**. Result shape: `(cols,)`
  * `axis=1`: Reduces along axis 1 (column direction, left$\to$right), producing a statistic for **each row**. Result shape: `(rows,)`
  * `axis=None` (unspecified): Reduces all elements and returns a **NumPy scalar (`np.float64`, etc.)**, not an `ndarray`.

---

# PART 2. Theory 2 (DND Theory Test 2: Lectures 7~12, 119 Questions)

## [Group 2-A] Model Performance Metrics and Data Augmentation/Regularization (Lecture 7, Q1~Q23)

### 1. Regression Metrics
For ground truths $y_i$ and predictions $\hat{y}_i$:
* **MAE (Mean Absolute Error):** $\frac{1}{m}\sum_{i=1}^m |y_i - \hat{y}_i|$
  * It is proportional to the error linearly, is **less sensitive to outliers**, and uses the **same unit as the original target variable**. (Non-differentiable at $0$.)
* **MSE (Mean Squared Error):** $\frac{1}{m}\sum_{i=1}^m (y_i - \hat{y}_i)^2$
  * Squaring the error imposes a **much stronger penalty on large errors (outliers)**, and the unit is the square of the original unit.
* **RMSE (Root Mean Squared Error):** $\sqrt{\text{MSE}}$
  * Retains MSE's sensitivity to large errors while restoring the unit to that of the original target.

### 2. Classification Metrics and Imbalanced-Data Traps
Based on $TP$ (true positives), $FP$ (false positives), $FN$ (false negatives), and $TN$ (true negatives) in the confusion matrix:
* **Accuracy:** $\frac{TP + TN}{TP + TN + FP + FN}$
  * **Class-imbalance trap:** For example, if $95\%$ of all samples are negative (normal) and only $5\%$ are positive (cancer patients), a dummy model that always predicts negative achieves $0.95$ ($95\%$) accuracy. Thus, accuracy alone can severely misjudge performance on imbalanced data.
* **Precision:** $\frac{TP}{TP + FP}$ ("the proportion of actual positives among samples predicted as positive"—important for minimizing false alarms, for example, spam filtering)
* **Recall / Sensitivity:** $\frac{TP}{TP + FN}$ ("the proportion of actual positives detected without being missed"—important for minimizing missed detections, for example, cancer or fraud detection)
* **F1-Score:** The **harmonic mean** of precision and recall
  $$F_1 = 2 \cdot \frac{\text{Precision} \cdot \text{Recall}}{\text{Precision} + \text{Recall}} = \frac{2TP}{2TP + FP + FN}$$
  * If either Precision or Recall approaches $0$, the F1 score drops sharply, making it essential for evaluating balanced performance on imbalanced data.
* **Multi-class Confusion Matrix ($K \times K$):** Usually, rows represent actual classes and columns represent predicted classes. Accuracy is the sum of the main-diagonal elements divided by the total sample count.

### 3. Principles and Traps of Data Augmentation
* **Target and timing (the most frequently tested trap):**
  1. Apply it **only to the training set**. Never apply it to the validation or test set.
  2. Apply it **after the Train / Validation split**. If augmentation occurs before splitting, the original and transformed images may enter Train and Validation separately, causing **data leakage**.
* **Label-Preserving Principle:** The ground-truth label must remain unchanged after transformation.
  * Dog/cat classification: Horizontal flip, slight rotation, crop, and brightness adjustment are valid.
  * Handwritten digits (MNIST): A horizontal flip or $180^\circ$ rotation can turn `6` into `9` or destroy the numeral, thereby **corrupting the label**.
  * Tabular Data: Randomly shuffling feature columns destroys a sample's meaning and is prohibited. Limited options include adding slight Gaussian noise to continuous variables, masking some features, and interpolating between samples of the same class (SMOTE, Mixup).

### 4. Input Noise Injection and Dropout
* **Mechanism:** A **regularization** technique that randomly sets some input or hidden-layer neurons to $0$ with probability $p$, or adds noise, during training so that the network does not excessively depend on particular neurons or input features (co-adaptation).
* **Learning-curve change:** Because regularization is active, **training loss becomes somewhat higher than without regularization and requires more epochs to converge**, but the gap from validation loss (overfitting) decreases and generalization improves.
* **Behavior during Evaluation / Test:** Dropout must be **disabled (`model.eval()`)** during inference to use all neurons. To compensate for the fraction dropped during training, outputs are scaled (with inverted dropout, $1/(1-p)$ is multiplied during training, so inference passes outputs through unchanged).

---

## [Group 2-B] Convolutional Neural Networks (CNNs) for Learning Spatial Structure (Lecture 8, Q24~Q45)

### 1. Structural Advantages of CNNs over MLPs (Inductive Bias)
Flattening a high-resolution image (for example, $256 \times 256 \times 3$) into a one-dimensional vector and feeding it to an MLP creates about 200,000 input dimensions, causing parameters in the first layer alone to explode into tens of millions and destroying the two-dimensional spatial locality among pixels. CNNs solve this through two core principles.
1. **Local Connectivity:** A kernel (filter) scans only a small local region (for example, $3 \times 3$) of the image and extracts local features such as edges and textures.
2. **Weight Sharing:** A single kernel slides across all image positions and reuses the **same weights**, drastically reducing the parameter count independently of image resolution.

### 2. Convolution Output-Size and Parameter-Count Formulas (Must Memorize)
* **Feature-map output-size formula:**
  For input size $N$ (height $H$, width $W$), kernel size $K$, padding $P$, and stride $s$:
  $$N_{\text{out}} = \left\lfloor \frac{N + 2P - K}{s} \right\rfloor + 1$$
  * *Useful special case:* With $s = 1$, use $P = \frac{K - 1}{2}$ to preserve the input spatial size at the output (same padding), for example, $K=3 \implies P=1$ and $K=5 \implies P=2$.
* **Trainable-parameter formula for a convolution layer (`Conv2d(C_in, C_out, K)`):**
  $$\text{Parameters} = (C_{\text{in}} \times K \times K + 1) \times C_{\text{out}}$$
  *(Omit $+1$ if there is no bias. **Caution: the input image's height and width, $H$ and $W$, are not involved in the parameter count at all!**)*

### 3. Pooling and Equivariance vs. Invariance
* **Pooling Layers (Max Pooling / Average Pooling):**
  * Reduce the spatial resolution of feature maps through downsampling, lowering computation and enlarging the **receptive field** of subsequent layers.
  * They have **zero trainable parameters**. (Window size and stride are hyperparameters.)
* **Translation Equivariance vs. Translation Invariance:**
  * **Convolution itself** is translation equivariant: if an object in the input image shifts two pixels right, the activation position in the output feature map shifts two pixels right as well.
  * With **pooling**, the output changes little under small shifts of the input, yielding **approximate translation invariance**.

### 4. Trap at the Flatten-to-Fully-Connected (FC) Transition
* In traditional LeNet/VGG-style CNNs, the final convolutional-block tensor `(C, H, W)` is flattened into a one-dimensional vector of length $C \cdot H \cdot W$ and connected to an FC layer.
* Although convolutional layers themselves can accept arbitrarily sized input images, the first FC layer's input-weight dimension is fixed at $C \cdot H \cdot W$, so test images in this architecture must have the same resolution as the training images. (Global Average Pooling solves this.)

---

## [Group 2-C] Training Stabilization and Knowledge Reuse in Deep Neural Networks (Lecture 9, Q46~Q60)

### 1. Unstable Gradients: Vanishing and Exploding
* **Vanishing Gradient:** When saturating activations such as sigmoid ($\max \sigma' = 0.25$) or tanh are used in deep layers, values below $0.25$ are multiplied repeatedly for the number of layers during backpropagation. Gradients near the initial layers therefore converge to $0$, so **the initial layers learn nothing**.
* **Exploding Gradient:** If weight initialization is too large or recurrent-network singular values exceed $1$, gradients grow exponentially and weights diverge to `NaN`. (Mitigated by techniques such as Gradient Clipping.)

### 2. Batch Normalization (BatchNorm)
* **Mechanism:** For each mini-batch, calculate the mean $\mu_B$ and variance $\sigma_B^2$ per channel/feature, normalize with $\hat{x} = \frac{x - \mu_B}{\sqrt{\sigma_B^2 + \epsilon}}$, and then apply the **trainable scale parameter $\gamma$ and shift parameter $\beta$** to preserve expressive power:
  $$y = \gamma \hat{x} + \beta$$
* **Trainable elements vs. statistics trap:** $\gamma$ and $\beta$ are **parameters** learned by gradient descent, whereas the mini-batch $\mu_B$ and $\sigma_B^2$ are merely statistics computed from data and are not differentiated or updated.
* **Training vs. inference behavior (very important):**
  * **During training:** Normalize using the current mini-batch's $\mu_B, \sigma_B^2$, while updating running mean/running variance estimates for the full data.
  * **During inference (test):** Since the batch size may be 1 and deterministic predictions are required, do not compute mini-batch statistics. Instead, normalize using the **running averages accumulated during training**.

### 3. Residual Networks (ResNet & Skip Connections)
* **Core formula:** Instead of having a layer block learn the target mapping $H(x)$ directly from input $x$, add an **identity skip connection** so the residual function $F(x) = H(x) - x$ is learned:
  $$y = F(x; W) + x$$
* **How vanishing gradients are solved:** Differentiating loss $L$ with respect to input $x$ and applying the chain rule gives:
  $$\frac{\partial L}{\partial x} = \frac{\partial L}{\partial y} \left( \frac{\partial F(x; W)}{\partial x} + I \right)$$
  No matter how small the derivative $\frac{\partial F}{\partial x}$ of the weighted layers becomes, the **$+ I$ term opens a highway that directly passes the upstream gradient to lower layers without attenuation**.
* **Structural characteristics:**
  * If input $x$ and output $F(x)$ have the same dimensions, the identity skip connection has **zero additional trainable parameters**. (When channel count or resolution changes, a $1 \times 1$ convolution projection aligns dimensions.)
  * The ResNet pattern is not limited to CNNs; it applies broadly to all deep neural networks, including deep MLPs and Transformers.

### 4. Transfer Learning Strategies
This technique uses weights from a model pre-trained on a large dataset (for example, ImageNet) for a new target task.
* **Application condition:** It is effective when low- and mid-level source-task features (edges, textures, shapes) resemble those of the target task. If the domains are entirely different, **negative transfer** may instead reduce performance.
* **Two main modes:**
  1. **Feature Extraction:** Replace the existing classifier head (last FC layer) with a new head matching the new task's class count, then **freeze all pre-trained backbone weights (`requires_grad = False`)** and train only the newly added head. (Advantageous when target data are very limited.)
  2. **Fine-tuning:** After training the new head to some extent, unfreeze some upper backbone layers or all layers (`requires_grad = True`) and update everything together with a **very small learning rate** so that the useful pre-trained weights are not damaged.

---

## [Group 2-D] Architectures for Sequential Data, Natural Language Processing, and Representation Learning (Lecture 10~12, Q61~Q119)

### 1. Recurrent Neural Networks (RNNs, Lecture 10, Q61~Q74)
To process variable-length sequence data $(x_1, x_2, \dots, x_T)$, the previous time step's memory, hidden state $h_{t-1}$, is passed to the current time step.
* **Core formulas:**
  $$h_t = \tanh(W_{hh} h_{t-1} + W_{xh} x_t + b_h), \quad \hat{y}_t = g(W_{hy} h_t + b_y)$$
* **Parameter sharing and computational complexity (common exam point):**
  * **Parameter count:** Because every time step $t = 1 \dots T$ shares the same weight matrices ($W_{hh} \in \mathbb{R}^{d_h \times d_h}$, $W_{xh} \in \mathbb{R}^{d_h \times d_{\text{in}}}$), the **trainable parameter count is completely independent of sequence length $T$**.
  * **Computation and parallelization:** As sequence length $T$ grows, forward/backward computation grows linearly with $T$. Because $h_{t-1}$ must finish before $h_t$ can be computed, **parallelization across the time-step axis is impossible**.
* **Input/output architecture types:**
  * **Many-to-One ($N \to 1$):** Read the entire sequence and predict a single result from the final $h_T$ (for example, movie-review sentiment classification).
  * **One-to-Many ($1 \to N$):** Generate a sequence from one input (for example, an image's CNN feature vector), as in image captioning.
  * **Many-to-Many (Synced, $N \to N$):** Produce an immediate output for every input step (for example, part-of-speech tagging or per-frame video classification).
  * **Many-to-Many (Encoder-Decoder / Seq2seq, $M \to N$):** The encoder compresses the full input sequence, then the decoder generates an output sequence of a different length (for example, machine translation).
* **Long-term dependency problems and training/generation techniques:**
  * **BPTT (Backpropagation Through Time):** Unroll the sequence across time and backpropagate. Because very long sequences cause memory exhaustion and vanishing/exploding gradients, **Truncated BPTT** backpropagates only across fixed segments of $k$ steps.
  * **Long-term dependency limitation:** In a basic RNN, information from early steps is diluted exponentially as the temporal gap grows. **LSTM** and **GRU** were introduced with gate mechanisms to compensate for this.
  * **Autoregressive Generation:** At inference, begin with a `<START>` token and feed each predicted token as the next step's input until an `<END>` (EOS) token appears. (No weights are updated because this is inference. **Temperature scaling**, **Top-$k$**, and **Nucleus (Top-$p$) sampling** control randomness and diversity.)

### 2. Word Representations and Attention Mechanisms (Lecture 11, Q75~Q103)
* **One-hot Encoding vs. Word Embeddings:**
  * **One-hot Encoding:** A sparse vector with dimension equal to vocabulary size $|V|$, where only the corresponding word position is $1$ and all others are $0$. Its dimension is too large, and because the dot product of every pair of distinct word vectors is $0$, it **cannot represent semantic similarity between words at all**.
  * **Word Embedding:** A trainable lookup table (embedding layer) that maps words to low-dimensional, continuous dense vectors (for example, $d=128, 300$). Semantically similar words are placed close together in embedding space (high cosine similarity).
* **Motivation and Mechanism of Attention:**
  * **Limitation of conventional Seq2seq:** The encoder must compress the entire input sentence (whether 5 or 50 words) into **one fixed-size context vector**, causing an **information bottleneck** in which early information is lost as sentences become longer.
  * **Attention's solution:** At every decoder step $t$, while generating an output word, the decoder directly references **all encoder hidden states ($h_1, \dots, h_T$)** and assigns greater weight to the currently most relevant input positions.
  * **Query, Key, Value (Q, K, V) process:**
    1. **Calculate attention scores:** Compute the similarity, such as a dot product, between the decoder's current **Query** $q$ and each encoder position's **Key** $k_i$.
    2. **Calculate attention weights:** Apply **Softmax** to the score vector to obtain a probability distribution $\alpha_i$ summing to $1$.
    3. **Create the context vector:** Multiply each position's **Value** $v_i$ by its attention weight $\alpha_i$ and take the **weighted sum** $\sum_i \alpha_i v_i$.

### 3. Transformers and Unsupervised Representation Learning (Lecture 12, Q104~Q119)
* **Core of the Transformer Architecture:**
  * **Removing recurrence and enabling parallelization:** Completely replaces RNNs with **Self-Attention**, computing relationships among all token pairs in a sequence with one matrix multiplication. This enables **full parallel processing of the sequence during training** and provides a **direct dependency path of distance $O(1)$** between any two words regardless of separation.
  * **Scaled Dot-Product Attention:**
    $$\text{Attention}(Q, K, V) = \text{softmax}\left(\frac{QK^T}{\sqrt{d_k}}\right)V$$
    * **Why divide by $\sqrt{d_k}$:** As dimension $d_k$ grows, the variance of the dot products $QK^T$ increases, making Softmax inputs extreme and Softmax gradients approach $0$. Scaling prevents **vanishing gradients**.
  * **Positional Encoding:** Because Self-Attention behaves like an operation on a set and cannot distinguish token order (it is permutation equivariant), a vector containing **position information (Positional Encoding)** is added to token embeddings to inject ordering.
  * **Multi-Head Attention:** Project the input into multiple heads, simultaneously capture diverse syntactic and semantic relationships in different representation subspaces, and concatenate the results.
  * **Causal Masking (Decoder Self-Attention):** To prevent the language-generating decoder from seeing future tokens, add $-\infty$ to the upper-triangular region of a mask so that the corresponding Softmax weights become $0$.
* **Unsupervised Representation Learning — Autoencoder:**
  * Consists of an **encoder** that compresses input $x$ into a low-dimensional latent representation $z$ without ground-truth labels, and a **decoder** that reconstructs the original input $\hat{x}$ from $z$.
  * The loss minimizes the **reconstruction loss**, the difference between input and reconstructed output (for example, $\|x - \hat{x}\|^2$), and is used for dimensionality reduction, denoising (Denoising Autoencoder), anomaly detection, and similar tasks.

---

# PART 3. Final Trap-Checking Checklist Before the Exam

For multiple-answer (select all true statements) questions, compare each option with the following five criteria.

1. **Distinguish trainable parameters from non-trainable elements:**
   * **Trainable:** $\theta$, $W$, $b$, BatchNorm's $\gamma, \beta$, the Word Embedding matrix, and Attention's $W_Q, W_K, W_V$.
   * **Not trainable:** input $X$, ground truth $y$, activation function $g$, kernel size $K$, padding $P$, stride $s$, pooling layer, BatchNorm mini-batch statistics ($\mu_B, \sigma_B^2$), and identity skip connection.
2. **Scalar vs. array/tensor:**
   * The result of the loss function $J(\theta)$ is always a **scalar**.
   * In NumPy, aggregation without `axis` (`np.sum(a)`) returns a **NumPy scalar**; with `axis`, an **`ndarray`**; and with `keepdims=True`, the **number of dimensions is preserved**.
   * NumPy integer indexing (`a[:, 0]`) **reduces dimensions**; slicing (`a[:, 0:1]`) and fancy indexing (`a[:, [0]]`) **preserve dimensions**.
3. **Training time vs. inference time:**
   * **Performed only during training:** Data augmentation, dropout (randomly disabling neurons), calculating BatchNorm's mini-batch $\mu_B, \sigma_B^2$ and updating running averages, and backpropagation weight updates.
   * **Performed during inference:** Use of original test data, disabling dropout, using BatchNorm running averages, and sequential token prediction without weight updates during autoregressive generation.
4. **Dependence on sequence length $T$:**
   * **RNN:** Parameter count is **independent of** $T$; computation and memory are **linear in** $T$; parallelization is **impossible**.
   * **Transformer Self-Attention:** Parameter count is **independent of** $T$; computation and memory for the attention matrix ($QK^T$) are **quadratic in** $T^2$; training-time parallelization is **possible**.
5. **Dependence on input image resolution $(H, W)$:**
   * **Conv2d and Pooling layers:** Parameter count and operation are **independent of** image resolution.
   * **First FC layer after Flatten:** Its number of input neurons ($C \cdot H \cdot W$) **directly depends on** resolution.
