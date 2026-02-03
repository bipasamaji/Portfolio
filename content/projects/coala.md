# Coala

**Gradio · Scikit-learn · NumPy · Pandas · Plotly · Folium**  
**Mar 2025 – Oct 2025**

---

## Summary

Coala is a **coal mine lifetime prediction** web application that uses machine learning to estimate how long a mine can operate under given conditions.  
It exposes an interactive interface that lets users adjust parameters and immediately see updated predictions and visualizations.

---

## What It Does

- Trains and serves an ML model that predicts **mine lifetime** from input features (geological, operational, and environmental).  
- Provides a **Gradio-based UI** where users can:
  - Input mine characteristics  
  - Visualize predictions and confidence  
  - Explore how changes in parameters affect lifetime  
- Uses **Plotly** and **Folium** to add rich visual feedback (charts and map-based context where applicable).

---

## Tech Stack

- **ML & Data**: Scikit-learn, NumPy, Pandas, joblib  
- **Interface**: Gradio for the web front-end  
- **Visualization**: Plotly, Folium  
- **Environment**: Deployed and tested on **Hugging Face Spaces**

---

## Results & Impact

- Achieved **94% prediction accuracy** on held-out evaluation data.  
- Tested by **200+ users** on Hugging Face, validating both usability and model behavior.  
- Helped non-technical users experiment with “what-if” scenarios around coal mine operations.

---

## Resume-Style Highlights

- Designed the end-to-end ML pipeline: data preprocessing, feature engineering, model training, and evaluation.  
- Wrapped the model in a **user-friendly Gradio app**, making complex predictions accessible to domain users.  
- Added interactive plots and map visualizations for clearer storytelling around predictions.
