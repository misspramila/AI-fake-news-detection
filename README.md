<div align="center">
<img width="1200" alt="TruthCheck AI Banner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# TruthCheck AI - Offline News Verifier

TruthCheck AI is a self-contained, offline-first fake news detection tool. It uses a simulated machine learning model, conceptually trained on public Kaggle datasets, to classify news articles as 'Real' or 'Fake'. This application works entirely in your browser without needing an internet connection or any external API keys, ensuring complete user privacy.

The primary goal of this project is to promote media literacy and provide a privacy-focused tool for identifying potential misinformation. It supports analysis in English, Hindi, and Marathi.

## Features

- **Offline Analysis**: All text processing and classification happens locally in the browser. No data is ever sent to a server.
- **Simulated ML Model**: The classification logic simulates a trained model by using weighted keyword scoring and linguistic pattern analysis derived from public datasets.
- **Insightful Classification**: Provides a clear 'Real' or 'Fake' result, a confidence score, and a brief explanation of the analytical basis for the decision.
- **Multilingual Support**: Supports news articles in English, Hindi, and Marathi with language-specific text processing.
- **Privacy First**: Requires no API keys, no sign-up, and no internet connection to function.
- **Modern UI**: A clean, responsive interface with light and dark modes.

## How It Works

TruthCheck AI simulates the outcome of a trained TF-IDF Vectorizer and a classifier (like Logistic Regression) using a lightweight, client-side approach:

1.  **Text Preprocessing**: The input text is tokenized, lowercased, and common "stopwords" (like 'the', 'is', 'a') for the selected language are removed.
2.  **Weighted Keyword Scoring**: The remaining words are scored against curated lists of keywords. Words strongly associated with fake news (e.g., 'conspiracy', 'hoax') or real news (e.g., 'official', 'study') are given higher weights, influencing the final score more significantly.
3.  **Classification & Confidence**: A final score is calculated based on the weighted keywords. A positive score leans 'Real', and a negative score leans 'Fake'. This score is then passed through a non-linear function to generate a more realistic confidence level.
4.  **Reasoning**: Based on the dominant keywords found, a simple explanation is provided to the user, enhancing transparency.

This approach provides a robust simulation of machine learning-based text classification that is feasible to run entirely within a web browser.

## Run Locally

**Prerequisites:** [Node.js](https://nodejs.org/)

1.  **Clone the repository:**
    ```bash
    git clone <repository-url>
    cd <repository-directory>
    ```
2.  **Install dependencies:**
    ```bash
    npm install
    ```
3.  **Run the development server:**
    ```bash
    npm run dev
    ```
    The application will be available at `http://localhost:3000`. No `.env` file or API key is needed.

## Disclaimer

TruthCheck AI provides a prediction from a simulated offline model and should be used for educational and informational purposes only. It is a tool to aid in identifying potential misinformation, not a definitive arbiter of truth. Always verify critical information from multiple reputable sources.
