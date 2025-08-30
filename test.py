import seaborn as sns
import matplotlib.pyplot as plt
import pandas as pd
import numpy as np
plt.rc('font', family='Malgun Gothic')


# 1. 데이터 준비: 샘플 데이터 생성
# 날짜 데이터 생성
dates = pd.to_datetime(pd.date_range(start='2023-01-01', periods=12, freq='M'))

# 제품 A의 판매량 (랜덤 데이터)
sales_a = np.random.randint(50, 150, size=12)
# 제품 B의 판매량 (랜덤 데이터, 제품 A와 다른 경향)
sales_b = np.random.randint(70, 170, size=12)

# DataFrame 생성
df = pd.DataFrame({
    '날짜': np.tile(dates, 2), # 날짜를 두 번 반복하여 두 제품에 매핑
    '제품': ['제품 A'] * 12 + ['제품 B'] * 12, # 제품 이름 컬럼
    '판매량': np.concatenate([sales_a, sales_b]) # 두 제품의 판매량 합치기
})

# 2. 선 그래프 그리기
plt.figure(figsize=(12, 7)) # 그래프 크기 설정
sns.lineplot(x='날짜', y='판매량', hue='제품', data=df, marker='o',
             palette='viridis', linewidth=2.5) # 'hue'로 제품별 다른 선, 'palette'로 색상 지정

# 3. 그래프 꾸미기
plt.title('월별 제품 판매량 추이', fontsize=18, fontweight='bold') # 그래프 제목
plt.xlabel('날짜', fontsize=14) # x축 레이블
plt.ylabel('판매량', fontsize=14) # y축 레이블
plt.grid(True, linestyle='--', alpha=0.6) # 그리드 추가
plt.xticks(rotation=45, ha='right') # x축 날짜 레이블 회전 및 정렬
plt.legend(title='제품 종류', fontsize=12, title_fontsize=14) # 범례 추가 및 설정
plt.tight_layout() # 그래프 요소들이 겹치지 않도록 자동 조정

# 4. 그래프 출력
plt.show()