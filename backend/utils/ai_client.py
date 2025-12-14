import os
import requests
from dotenv import load_dotenv

load_dotenv()
GROQ_API_KEY = os.getenv("GROQ_API_KEY")


def generate_content(text, mode):
    if not GROQ_API_KEY:
        raise ValueError("GROQ_API_KEY is not set. Please check your .env file.")
    
    prompt_map = {
        "notes": f"Summarize this text into structured study notes:\n{text}",
        "quiz": f"Generate 5 multiple-choice quiz questions with answers from this text:\n{text}",
        "flashcards": f"Create 10 Q&A flashcards for studying from this text:\n{text}",
        "chat": f"Answer this question or provide help:\n{text}",
        "solve": f"Help solve this problem or write this essay/report. Provide a detailed solution:\n{text}"
    }
    
    if mode not in prompt_map:
        raise ValueError(f"Invalid mode: {mode}. Supported modes: {list(prompt_map.keys())}")

    try:
        response = requests.post(
            "https://api.groq.com/v1/chat/completions",
            headers={"Authorization": f"Bearer {GROQ_API_KEY}"},
            json={
                "model": "llama-3.1-70b-versatile",
                "messages": [{"role": "user", "content": prompt_map[mode]}],
                "temperature": 0.7
            },
            timeout=60
        )
        response.raise_for_status()  # Raise an exception for bad status codes
        data = response.json()
        
        if "choices" not in data or len(data["choices"]) == 0:
            raise ValueError("No response from AI service")
        
        return data["choices"][0]["message"]["content"]
    except requests.exceptions.RequestException as e:
        raise Exception(f"Failed to connect to AI service: {str(e)}")
    except KeyError as e:
        raise Exception(f"Unexpected response format from AI service: {str(e)}")
    except Exception as e:
        raise Exception(f"Error generating content: {str(e)}")
