import numpy as np
import pandas as pd
from openai import OpenAI
from sentence_transformers import SentenceTransformer

df = pd.read_csv('./data/data-analysis/app_data.csv')
print(df.head())