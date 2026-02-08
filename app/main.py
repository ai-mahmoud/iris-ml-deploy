from fastapi import FastAPI
from pydantic import BaseModel
import joblib
import numpy as np
import pandas as pd
from fastapi.staticfiles import StaticFiles

# FastAPI app
app = FastAPI(title="Iris Classifier API")

# Load model
model = joblib.load("model/iris_rf.pkl")

# Request schema
class IrisFeatures(BaseModel):
    sepal_length: float
    sepal_width: float
    petal_length: float
    petal_width: float

# API endpoint
@app.post("/predict")
def predict_iris(features: IrisFeatures):
    X_input = pd.DataFrame([{
    "SepalLengthCm": features.sepal_length,
    "SepalWidthCm": features.sepal_width,
    "PetalLengthCm": features.petal_length,
    "PetalWidthCm": features.petal_width
}])
    prediction = model.predict(X_input)[0]
    return {"species": prediction}

app.mount("/", StaticFiles(directory="frontend", html=True), name="frontend")

