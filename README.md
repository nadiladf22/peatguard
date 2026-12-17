# PeatGuard – Peatland Fire Risk Monitoring System

**UAS Sistem Informasi Kehutanan**  
Program Studi Teknologi Rekayasa Perangkat Lunak (TRPL)  
Politeknik Pertanian Negeri Samarinda

PeatGuard is a web-based academic prototype designed to monitor and classify peatland fire risk using daily environmental observation data from Sabangau, Central Kalimantan.

## 🌐 Live Demo

[https://peatguard-mwba.vercel.app/](https://peatguard-mwba.vercel.app/)

## 📌 Project Overview

PeatGuard provides an interactive dashboard for analyzing peatland environmental conditions and visualizing fire risk levels through a daily risk calendar.

The application uses 192 daily observations and supports missing-data imputation, sensor data visualization, and short-term groundwater level projection.

## ✨ Features

- **Summary Dashboard** – Displays observation statistics and fire risk summaries.
- **Risk Calendar** – Interactive heatmap for daily peatland fire risk classification.
- **Sensor Data** – Displays daily temperature, groundwater level, soil moisture, rainfall, and risk labels.
- **Missing Data Imputation** – Compares Linear Interpolation and Moving Average methods.
- **Method Evaluation** – Evaluates imputation accuracy using RMSE, MAPE, and MAE.
- **Time Series Chart** – Visualizes original and imputed sensor data.
- **CSV Export** – Exports analyzed sensor data.
- **Methodology** – Explains methods, assumptions, and application limitations.

## 🖥️ Application Screenshots

### 1. Summary Dashboard
Displays the main dashboard, observation statistics, and risk heatmap.

### 2. Risk Calendar
Displays the complete daily risk calendar and sensor details for selected days.

### 3. Sensor Data
Displays the daily sensor observation table and imputation evaluation results.

### 4. Methodology
Describes the dataset, imputation methods, evaluation metrics, and risk classification assumptions.

## 🛠️ Technologies Used

- React
- Vite
- JavaScript
- Recharts
- Lucide React
- CSV Dataset
- GitHub
- Vercel

## 📊 Dataset

- **Location:** Sabangau, Central Kalimantan, Indonesia
- **Total observations:** 192 daily observations
- **Environmental variables:** Temperature, groundwater level, soil moisture, and rainfall
- **Data source:** Sabangau sample dataset used for academic purposes

## 🔬 Methods

- Linear Interpolation
- Moving Average
- Linear Regression for short-term groundwater level projection
- RMSE, MAPE, and MAE for imputation evaluation

## ⚠️ Disclaimer

PeatGuard is an academic prototype developed for educational purposes. It is not an official early warning system and does not replace field measurements, expert validation, or authorized agency procedures.

## 👩‍💻 Developer

Program Studi Teknologi Rekayasa Perangkat Lunak (TRPL)  
Politeknik Pertanian Negeri Samarinda
