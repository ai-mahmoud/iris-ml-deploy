# Iris Species Classification — End-to-End Machine Learning Project

## Overview
This project demonstrates an end-to-end machine learning workflow using the classic Iris dataset.
It covers data analysis, model comparison, proper evaluation, and deployment of a trained model
behind a REST API with a simple web interface.

The focus is not on achieving perfect accuracy, but on **sound methodology, generalization, and clean system design**.

---

## Dataset
The Iris dataset contains 150 samples from three species:
- Iris-setosa
- Iris-versicolor
- Iris-virginica

Each sample includes four numerical features:
- Sepal length (cm)
- Sepal width (cm)
- Petal length (cm)
- Petal width (cm)

The dataset was sourced from Kaggle and preprocessed to remove non-informative identifiers.

---

## Machine Learning Workflow
1. Exploratory Data Analysis (EDA)
2. Feature-target separation
3. Baseline model training
4. Evaluation using accuracy, confusion matrix, and classification report
5. Cross-validation to assess generalization
6. Comparison of multiple classification algorithms
7. Hyperparameter tuning with GridSearchCV
8. Feature importance analysis
9. Dimensionality analysis using PCA
10. Robustness testing via noise injection

---

## Models Evaluated
- Logistic Regression
- Support Vector Machine (SVM)
- k-Nearest Neighbors (KNN)
- Random Forest Classifier

Cross-validation accuracy across models was approximately **96–97%**, highlighting the importance of proper evaluation even on clean datasets.

---

## Deployment
The best-performing model is serialized and deployed via a **FastAPI** backend.

### API Endpoint
`POST /predict`

#### Request Body
```json
{
  "sepal_length": 5.1,
  "sepal_width": 3.5,
  "petal_length": 1.4,
  "petal_width": 0.2
}
````

#### Response

```json
{
  "species": "Iris-setosa"
}
```

---

## Project Structure

```
iris-classifier/
├── app/
│   ├── main.py
│   ├── schemas.py
│   └── inference.py
│
├── model/
│   └── iris_model.pkl
│
├── notebooks/
│   └── iris_analysis.ipynb
│
├── tests/
│   └── test_api.py
│
├── frontend/
│   ├── index.html
│   ├── styles.css
│   └── script.js
│
├── requirements.txt
├── README.md
└── .gitignore
```

---

## How to Run

### Install dependencies

```bash
pip install -r requirements.txt
```

### Start the API

```bash
uvicorn app.main:app --reload
```

### Run tests

```bash
pytest
```

---

## Limitations

* The Iris dataset is small and highly separable
* Results do not reflect real-world data complexity
* The project is intended as a **methodological and deployment demonstration**

---

## Author

Mahmoud Hesham
