import re
import google.generativeai as genai
from openai import AsyncOpenAI

GOOGLE_API_KEY = "AIzaSyCcqKerC2iq8rueIvBb3u8h1NNPUWy9BHA" # 나중에 실제 Gemini API 키를 여기에 넣으셔야 합니다.
OPENAI_API_KEY = "" # OpenAI를 계속 사용하신다면 이 키도 필요합니다.

# Gemini 설정
genai.configure(api_key=GOOGLE_API_KEY)

# OpenAI 비동기 클라이언트 (남겨둠)
client = AsyncOpenAI(
    api_key=OPENAI_API_KEY,  
)

def llm_call(prompt: str,  model: str = "gemini-1.5-pro-latest") -> str:
    """
    Gemini 모델을 호출하는 동기 함수입니다.
    """
    try:
        model = genai.GenerativeModel(model)
        response = model.generate_content(prompt)
        return response.text
    except Exception as e:
        print(f"Gemini 호출 중 오류가 발생했습니다: {e}")
        return "오류가 발생했습니다."


async def llm_call_async(prompt: str,  model: str = "gpt-4o-mini") -> str:
    messages = []
    messages.append({"role": "user", "content": prompt})
    chat_completion = await client.chat.completions.create(
        model=model,
        messages=messages,
    )
    print(model,"완료")
    
    return chat_completion.choices[0].message.content


if __name__ == "__main__":
    test = llm_call("안녕")
    print(test)

