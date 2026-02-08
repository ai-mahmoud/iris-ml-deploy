from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import cross_val_score
from utils import load_data

X, y = load_data("data/Iris.csv")

model = RandomForestClassifier(random_state=42)
scores = cross_val_score(model, X, y, cv=5)

print("CV mean accuracy:", scores.mean())
print("CV std:", scores.std())
