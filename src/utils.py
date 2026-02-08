    import pandas as pd

def load_data(path):
    df = pd.read_csv(path)
    df = df.drop(columns=["Id"])
    X = df.drop("Species", axis=1)
    y = df["Species"]
    return X, y
