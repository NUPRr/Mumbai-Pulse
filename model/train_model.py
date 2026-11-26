import os
import json
import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestRegressor
from sklearn.metrics import mean_absolute_error, r2_score

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

DATA_PATH = os.path.join(
    BASE_DIR,
    "data",
    "mumbai_transit_data.csv"
)

MODEL_DIR = os.path.join(BASE_DIR, "model")

df = pd.read_csv(DATA_PATH)

df = pd.get_dummies(
    df,
    columns=["station", "line", "day_type", "weather"]
)

X = df.drop("crowd_level", axis=1)
y = df["crowd_level"]

X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.2,
    random_state=42
)

model = RandomForestRegressor(
    n_estimators=150,
    random_state=42
)

model.fit(X_train, y_train)

predictions = model.predict(X_test)

mae = mean_absolute_error(y_test, predictions)
r2 = r2_score(y_test, predictions)

metrics = {
    "model": "Random Forest Regressor",
    "target": "crowd_level",
    "features": list(X.columns),
    "mae": round(float(mae), 2),
    "r2_score": round(float(r2), 3),
    "training_rows": len(X_train),
    "testing_rows": len(X_test)
}

metrics_path = os.path.join(
    MODEL_DIR,
    "model_metrics.json"
)

with open(metrics_path, "w") as file:
    json.dump(metrics, file, indent=2)

print("\nMumbaiPulse ML Model")
print("-------------------")
print(f"Training rows : {len(X_train)}")
print(f"Testing rows  : {len(X_test)}")
print(f"MAE           : {mae:.2f}")
print(f"R2 Score      : {r2:.3f}")
print("\nMetrics saved to:")
print(metrics_path)