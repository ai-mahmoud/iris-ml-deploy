import joblib
import numpy as np

model = joblib.load("model/iris_rf.pkl")

sample = np.array([[5.1, 3.5, 1.4, 0.2]])
prediction = model.predict(sample)

print("Prediction:", prediction)
