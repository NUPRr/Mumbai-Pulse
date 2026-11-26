import os
import json
import pandas as pd
from sklearn.ensemble import IsolationForest

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

DATA_PATH = os.path.join(
    BASE_DIR,
    "data",
    "mumbai_transit_data.csv"
)

OUTPUT_PATH = os.path.join(
    BASE_DIR,
    "model",
    "anomaly_results.json"
)

df = pd.read_csv(DATA_PATH)

features = [
    "hour",
    "temperature",
    "rainfall",
    "traffic_level",
    "crowd_level"
]

X = df[features]

model = IsolationForest(
    contamination=0.12,
    random_state=42
)

df["anomaly_prediction"] = model.fit_predict(X)

df["anomaly_score"] = model.decision_function(X)

df["is_anomaly"] = df["anomaly_prediction"].apply(
    lambda value: bool(value == -1)
)

results = []

for _, row in df.iterrows():
    results.append({
        "station": row["station"],
        "line": row["line"],
        "hour": int(row["hour"]),
        "weather": row["weather"],
        "traffic_level": int(row["traffic_level"]),
        "crowd_level": int(row["crowd_level"]),
        "anomaly": row["is_anomaly"],
        "anomaly_score": round(float(row["anomaly_score"]), 4)
    })

with open(OUTPUT_PATH, "w") as file:
    json.dump(results, file, indent=2)

print("\nMumbaiPulse Anomaly Detection")
print("-----------------------------")
print(f"Total records : {len(df)}")
print(f"Anomalies     : {df['is_anomaly'].sum()}")
print(f"Normal records: {(~df['is_anomaly']).sum()}")

print("\nResults saved to:")
print(OUTPUT_PATH)