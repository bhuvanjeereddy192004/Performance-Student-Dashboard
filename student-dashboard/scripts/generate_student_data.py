import pandas as pd
import numpy as np
import json
from datetime import datetime, timedelta
import random

# Set random seed for reproducibility
np.random.seed(42)
random.seed(42)

# Generate synthetic student data
def generate_student_data(n_students=150):
    """Generate synthetic student dataset with cognitive skills and performance metrics"""
    
    # Student basic info
    student_ids = [f"STU{str(i).zfill(4)}" for i in range(1, n_students + 1)]
    
    # Generate realistic names
    first_names = ["Emma", "Liam", "Olivia", "Noah", "Ava", "Ethan", "Sophia", "Mason", "Isabella", "William",
                   "Mia", "James", "Charlotte", "Benjamin", "Amelia", "Lucas", "Harper", "Henry", "Evelyn", "Alexander",
                   "Abigail", "Michael", "Emily", "Daniel", "Elizabeth", "Matthew", "Sofia", "Jackson", "Avery", "Sebastian",
                   "Ella", "David", "Madison", "Carter", "Scarlett", "Wyatt", "Victoria", "Jayden", "Aria", "John",
                   "Grace", "Owen", "Chloe", "Dylan", "Camila", "Luke", "Penelope", "Gabriel", "Riley", "Anthony"]
    
    last_names = ["Smith", "Johnson", "Williams", "Brown", "Jones", "Garcia", "Miller", "Davis", "Rodriguez", "Martinez",
                  "Hernandez", "Lopez", "Gonzalez", "Wilson", "Anderson", "Thomas", "Taylor", "Moore", "Jackson", "Martin",
                  "Lee", "Perez", "Thompson", "White", "Harris", "Sanchez", "Clark", "Ramirez", "Lewis", "Robinson",
                  "Walker", "Young", "Allen", "King", "Wright", "Scott", "Torres", "Nguyen", "Hill", "Flores"]
    
    names = [f"{random.choice(first_names)} {random.choice(last_names)}" for _ in range(n_students)]
    
    # Classes
    classes = ["Math A", "Math B", "Science A", "Science B", "English A", "English B", "History A", "History B"]
    student_classes = np.random.choice(classes, n_students)
    
    # Generate correlated cognitive skills (0-100 scale)
    # Base cognitive abilities with some correlation
    base_ability = np.random.normal(70, 15, n_students)
    base_ability = np.clip(base_ability, 30, 95)
    
    # Comprehension (strongly correlated with base ability)
    comprehension = base_ability + np.random.normal(0, 8, n_students)
    comprehension = np.clip(comprehension, 20, 100)
    
    # Attention (moderately correlated with comprehension)
    attention = 0.6 * comprehension + 0.4 * np.random.normal(65, 12, n_students)
    attention = np.clip(attention, 25, 100)
    
    # Focus (correlated with attention)
    focus = 0.7 * attention + 0.3 * np.random.normal(60, 10, n_students)
    focus = np.clip(focus, 20, 100)
    
    # Retention (correlated with comprehension and focus)
    retention = 0.5 * comprehension + 0.3 * focus + 0.2 * np.random.normal(65, 8, n_students)
    retention = np.clip(retention, 25, 100)
    
    # Assessment score (strongly correlated with all cognitive skills)
    assessment_score = (0.3 * comprehension + 0.25 * attention + 0.2 * focus + 0.25 * retention + 
                       np.random.normal(0, 5, n_students))
    assessment_score = np.clip(assessment_score, 30, 100)
    
    # Engagement time (correlated with attention and focus, in minutes)
    engagement_time = (0.4 * attention + 0.6 * focus) * 1.2 + np.random.normal(0, 10, n_students)
    engagement_time = np.clip(engagement_time, 30, 180)
    
    # Create DataFrame
    df = pd.DataFrame({
        'student_id': student_ids,
        'name': names,
        'class': student_classes,
        'comprehension': np.round(comprehension, 1),
        'attention': np.round(attention, 1),
        'focus': np.round(focus, 1),
        'retention': np.round(retention, 1),
        'assessment_score': np.round(assessment_score, 1),
        'engagement_time': np.round(engagement_time, 1)
    })
    
    return df

# Generate the dataset
print("Generating synthetic student dataset...")
student_data = generate_student_data(150)

# Save to CSV
student_data.to_csv('scripts/student_data.csv', index=False)

# Save to JSON for web app
student_data_json = student_data.to_dict('records')
with open('public/student_data.json', 'w') as f:
    json.dump(student_data_json, f, indent=2)

print(f"Generated dataset with {len(student_data)} students")
print("\nDataset preview:")
print(student_data.head())

print("\nDataset statistics:")
print(student_data.describe())

print("\nCorrelation matrix:")
numeric_cols = ['comprehension', 'attention', 'focus', 'retention', 'assessment_score', 'engagement_time']
correlation_matrix = student_data[numeric_cols].corr()
print(correlation_matrix)

print("\nDataset saved to:")
print("- scripts/student_data.csv")
print("- public/student_data.json")
