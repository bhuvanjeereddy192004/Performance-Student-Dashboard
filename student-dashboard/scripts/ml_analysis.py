import pandas as pd
import numpy as np
import matplotlib.pyplot as plt
import seaborn as sns
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestRegressor
from sklearn.linear_model import LinearRegression
from sklearn.metrics import mean_squared_error, r2_score
from sklearn.cluster import KMeans
from sklearn.preprocessing import StandardScaler
import json

# Load the dataset
print("Loading student dataset...")
df = pd.read_csv('scripts/student_data.csv')

print(f"Dataset shape: {df.shape}")
print("\nDataset info:")
print(df.info())

# 1. CORRELATION ANALYSIS
print("\n" + "="*50)
print("CORRELATION ANALYSIS")
print("="*50)

numeric_cols = ['comprehension', 'attention', 'focus', 'retention', 'assessment_score', 'engagement_time']
correlation_matrix = df[numeric_cols].corr()

print("\nCorrelation with Assessment Score:")
assessment_corr = correlation_matrix['assessment_score'].sort_values(ascending=False)
print(assessment_corr)

# 2. MACHINE LEARNING MODEL
print("\n" + "="*50)
print("MACHINE LEARNING MODEL - ASSESSMENT SCORE PREDICTION")
print("="*50)

# Prepare features and target
feature_cols = ['comprehension', 'attention', 'focus', 'retention', 'engagement_time']
X = df[feature_cols]
y = df['assessment_score']

# Split the data
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

# Train Random Forest model
rf_model = RandomForestRegressor(n_estimators=100, random_state=42)
rf_model.fit(X_train, y_train)

# Make predictions
y_pred_rf = rf_model.predict(X_test)

# Evaluate Random Forest
rf_mse = mean_squared_error(y_test, y_pred_rf)
rf_r2 = r2_score(y_test, y_pred_rf)

print(f"Random Forest Results:")
print(f"MSE: {rf_mse:.2f}")
print(f"R² Score: {rf_r2:.3f}")

# Feature importance
feature_importance = pd.DataFrame({
    'feature': feature_cols,
    'importance': rf_model.feature_importances_
}).sort_values('importance', ascending=False)

print(f"\nFeature Importance:")
print(feature_importance)

# Train Linear Regression for comparison
lr_model = LinearRegression()
lr_model.fit(X_train, y_train)
y_pred_lr = lr_model.predict(X_test)

lr_mse = mean_squared_error(y_test, y_pred_lr)
lr_r2 = r2_score(y_test, y_pred_lr)

print(f"\nLinear Regression Results:")
print(f"MSE: {lr_mse:.2f}")
print(f"R² Score: {lr_r2:.3f}")

# 3. STUDENT CLUSTERING
print("\n" + "="*50)
print("STUDENT CLUSTERING - LEARNING PERSONAS")
print("="*50)

# Prepare data for clustering
cluster_features = ['comprehension', 'attention', 'focus', 'retention', 'engagement_time']
X_cluster = df[cluster_features]

# Standardize features
scaler = StandardScaler()
X_cluster_scaled = scaler.fit_transform(X_cluster)

# Perform K-means clustering
n_clusters = 4
kmeans = KMeans(n_clusters=n_clusters, random_state=42)
cluster_labels = kmeans.fit_predict(X_cluster_scaled)

# Add cluster labels to dataframe
df['learning_persona'] = cluster_labels

# Analyze clusters
print(f"Number of students in each cluster:")
cluster_counts = df['learning_persona'].value_counts().sort_index()
print(cluster_counts)

print(f"\nCluster characteristics:")
cluster_analysis = df.groupby('learning_persona')[cluster_features + ['assessment_score']].mean()
print(cluster_analysis)

# Define persona names based on characteristics
persona_names = {
    0: "Balanced Learners",
    1: "High Performers", 
    2: "Attention Seekers",
    3: "Developing Learners"
}

# Assign persona names based on actual cluster characteristics
cluster_means = df.groupby('learning_persona')[['comprehension', 'attention', 'focus', 'retention', 'assessment_score']].mean()

# Sort clusters by assessment score to assign meaningful names
sorted_clusters = cluster_means.sort_values('assessment_score')
persona_mapping = {}
cluster_indices = sorted_clusters.index.tolist()

if len(cluster_indices) >= 4:
    persona_mapping[cluster_indices[0]] = "Developing Learners"
    persona_mapping[cluster_indices[1]] = "Attention Seekers" 
    persona_mapping[cluster_indices[2]] = "Balanced Learners"
    persona_mapping[cluster_indices[3]] = "High Performers"
else:
    # Fallback for different number of clusters
    for i, cluster_id in enumerate(cluster_indices):
        persona_mapping[cluster_id] = f"Persona {cluster_id + 1}"

df['persona_name'] = df['learning_persona'].map(persona_mapping)

print(f"\nPersona Analysis:")
for persona_id, persona_name in persona_mapping.items():
    persona_data = df[df['learning_persona'] == persona_id]
    print(f"\n{persona_name} (n={len(persona_data)}):")
    print(f"  Avg Assessment Score: {persona_data['assessment_score'].mean():.1f}")
    print(f"  Avg Comprehension: {persona_data['comprehension'].mean():.1f}")
    print(f"  Avg Attention: {persona_data['attention'].mean():.1f}")
    print(f"  Avg Focus: {persona_data['focus'].mean():.1f}")
    print(f"  Avg Retention: {persona_data['retention'].mean():.1f}")

# 4. GENERATE INSIGHTS
print("\n" + "="*50)
print("KEY INSIGHTS")
print("="*50)

insights = []

# Correlation insights
strongest_predictor = assessment_corr.drop('assessment_score').idxmax()
strongest_correlation = assessment_corr.drop('assessment_score').max()
insights.append(f"Strongest predictor of assessment scores: {strongest_predictor.title()} (r={strongest_correlation:.3f})")

# Model performance insight
insights.append(f"Random Forest model explains {rf_r2:.1%} of variance in assessment scores")

# Feature importance insight
top_feature = feature_importance.iloc[0]['feature']
top_importance = feature_importance.iloc[0]['importance']
insights.append(f"Most important feature for prediction: {top_feature.title()} ({top_importance:.1%} importance)")

# Clustering insight
best_persona = df.groupby('persona_name')['assessment_score'].mean().idxmax()
best_score = df.groupby('persona_name')['assessment_score'].mean().max()
insights.append(f"Highest performing group: {best_persona} (avg score: {best_score:.1f})")

# Class performance insight
class_performance = df.groupby('class')['assessment_score'].mean().sort_values(ascending=False)
best_class = class_performance.index[0]
best_class_score = class_performance.iloc[0]
insights.append(f"Best performing class: {best_class} (avg score: {best_class_score:.1f})")

for i, insight in enumerate(insights, 1):
    print(f"{i}. {insight}")

# 5. SAVE RESULTS
print("\n" + "="*50)
print("SAVING RESULTS")
print("="*50)

# Save enhanced dataset with clusters
df.to_csv('scripts/student_data_with_clusters.csv', index=False)

# Save analysis results for dashboard
analysis_results = {
    'correlation_matrix': correlation_matrix.to_dict(),
    'feature_importance': feature_importance.to_dict('records'),
    'model_performance': {
        'random_forest': {'mse': rf_mse, 'r2': rf_r2},
        'linear_regression': {'mse': lr_mse, 'r2': lr_r2}
    },
    'cluster_analysis': cluster_analysis.to_dict(),
    'persona_mapping': persona_mapping,
    'insights': insights,
    'class_performance': class_performance.to_dict()
}

with open('public/analysis_results.json', 'w') as f:
    json.dump(analysis_results, f, indent=2)

# Save enhanced student data with personas for dashboard
enhanced_student_data = df.to_dict('records')
with open('public/student_data_enhanced.json', 'w') as f:
    json.dump(enhanced_student_data, f, indent=2)

print("Analysis complete! Files saved:")
print("- scripts/student_data_with_clusters.csv")
print("- public/analysis_results.json") 
print("- public/student_data_enhanced.json")
