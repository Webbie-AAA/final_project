import numpy as np
import os
import json
import pandas as pd
from openai import OpenAI
from dotenv import load_dotenv
#import streamlit as st
from sentence_transformers import SentenceTransformer

load_dotenv('../.env')
api_key = os.getenv("api_key")

df = pd.read_csv('app_data.csv')

df['duration_minutes'] = (pd.to_timedelta(df['duration']).dt.total_seconds() / 60)
task_info = df.groupby(['tasks_name', 'category_name', 'subcategory_name', 'user_id', 'task_id'])['duration_minutes'].last().reset_index()
top_task = df['tasks_name'].value_counts().head(1).index[0]
top_category = df['category_name'].value_counts().head(1).index[0]
top_subcategory = df['subcategory_name'].value_counts().head(5).index[0]

documents = []

for index, row in task_info.iterrows():
    documents.append(
        f"Task: {row['tasks_name']} ({row['category_name']}) - "
        f"{row['subcategory_name']}, "
        f"Last duration: {row['duration_minutes']} minutes "
        f"Task_id: {row['task_id']}"
    )

easy_tasks = task_info[task_info["duration_minutes"] <= 10]["tasks_name"].unique()
easy_tasks_str = ", ".join(easy_tasks)

mood_documents = [
    ("Easy, low-energy tasks to do while tired, exhausted, or sad are:"
    f" {easy_tasks_str}."),
    ("Quick wins when feeling overwhelmed or low on energy are:"
    f" {easy_tasks_str}.")]
documents.extend(mood_documents)

documents.append('Other categories you could consider: Work, Finance, Organising, Storage')
documents.append('Other subcategories to consider: '
                 'Work: Emails, Bookings, Paperwork and Admin'
                 'Finance: Budgeting, Bills and Payments and Banking'
                 'Organising: Decluttering, Scheduling and paperwork'
                 'Storage: Cupboards, Boxing and Labeling')
documents.append('Tasks within Work could include: '
                 'Tasks: Responding to emails, Reviewing project brief, Prepearing for upcoming meeting and Complete online training')

documents.append(f'Your most completed task is {top_task}')
documents.append(f'Your most completed category is {top_category} '
                 f'Your most completed subcategory is {top_subcategory}')

model = SentenceTransformer('all-MiniLM-L6-v2')
doc_embeddings = model.encode(documents)
client = OpenAI(api_key=api_key)

#st.title('Practise')
#user_question = st.chat_input('Ask a question...')

def cosine_similarity(a, b):
    return np.dot(a,b) / (np.linalg.norm(a) * np.linalg.norm(b))

def ask_chatbot(user_question):
    if user_question:
        question_emb = model.encode([user_question])[0]
        scores = [cosine_similarity(question_emb, e) for e in doc_embeddings]
        top_k = min(12, len(documents))
        top_indices = np.argsort(scores)[::-1][:top_k]
        retrieved_context = '\n' .join(documents[i] for i in top_indices)

        prompt = f'''
        Question:
        {user_question}
        Context:
        {retrieved_context}

        RESPONSE FORMAT: 

        Always use valid JSON following this exact structure:
        {{
            "answer": "Your conversation response to the user's question",
            "tasks": []
        }}

        You are a helpful household task assistant. Respond warmly and concisely

        The answer field:
        - Must contain the complete conversational response
        - Answer any questions the user asks including questions about
        most categories and subcategories complete, other categories 
        and subcategories to include.
        - ONlY if the user mentions a mood or energy level (like tired or sad), 
        prioritise easy tasks.
        - Use ONLY the context in retrieved_context and the documentation to answer the question
        - If the answer is not in the context, say 'I do not know.'.
        
        The task field:
        - Must contain a list of reccommended household tasks that the user 
        can complete when asked for task reccommendations
        - Each task must include it's task_id, task_name, last duration,
        category_name and subcategory_name
        - Only use tasks that are in the documentation
        - Check each task's last duration and add them together so that the 
        total time does not exceed the user's available minutes
        - For questions that don't require task reccomendations, return an empty list.

        Do not put task recommendations in the tasks field
        unless they are relevant to the user's question.
        '''

        response = client.chat.completions.create(
            model='gpt-4.1-mini',
            messages=[{'role': 'user', 'content': prompt}],
            response_format={"type": "json_object"}
        )

        answer = response.choices[0].message.content
        print(answer)
        result = json.loads(answer)
        return result
        #st.markdown(f'**Question:** {user_question}')
        #st.markdown(f'**Answer:**  {answer}')