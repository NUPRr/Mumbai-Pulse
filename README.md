# MumbaiPulse

## Transit Risk & Congestion Intelligence

MumbaiPulse is a machine-learning based transit intelligence dashboard designed to analyze and forecast congestion risk across Mumbai's suburban railway network.

The application combines transit, weather, traffic and time-based signals to generate crowd forecasts, risk scores, travel recommendations and anomaly monitoring.

## Features

- Station-level crowd and congestion forecasting
- Interactive transit risk scoring
- Weather impact analysis
- Hourly crowd intensity visualization
- Anomaly detection for unusual mobility patterns
- Security-oriented mobility monitoring
- Smart travel recommendations
- Responsive web dashboard
- Model performance monitoring

## Machine Learning

MumbaiPulse uses two machine-learning approaches.

### Random Forest Regression

Used to estimate crowd levels from features including:

- Station
- Railway line
- Hour
- Weather
- Temperature
- Rainfall
- Traffic level

Model evaluation:

- MAE: 1.79
- R² Score: 0.987

### Isolation Forest

Used for unsupervised anomaly detection to identify mobility records that differ significantly from expected patterns.

Current modeled dataset:

- Total records: 58
- Normal records: 51
- Anomalies: 7

## Data Analytics

The dashboard provides:

- Hourly crowd intensity analysis
- Transit and traffic risk indicators
- Weather impact analysis
- Station-level comparisons
- Anomaly statistics
- Model performance metrics
- Risk-based travel recommendations

## Technology Stack

- HTML5
- CSS3
- JavaScript
- Chart.js
- Python
- Pandas
- Scikit-learn
- Random Forest
- Isolation Forest

## Project Structure

```text
Mumbai-Pulse/
├── assets/
├── data/
├── model/
├── index.html
├── style.css
├── script.js
├── README.md
└── .gitignore