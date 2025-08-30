import matplotlib.pyplot as plt
plt.rc('font', family='Malgun Gothic')

# 1. 데이터 준비
# 각 카테고리의 지출 금액 (크기)
sizes = [30, 25, 15, 10, 20]
# 각 카테고리의 이름 (레이블)
labels = ['식비', '교통비', '주거비', '문화생활', '기타']
# 각 조각의 색상 (선택 사항)
colors = ['gold', 'yellowgreen', 'lightcoral', 'lightskyblue', 'lightgrey']
# 특정 조각을 강조하기 위한 explode (선택 사항)
# '식비' 조각을 약간 떨어뜨려 강조
explode = (0.1, 0, 0, 0, 0) # 첫 번째 조각만 0.1만큼 떨어뜨림

# 2. 파이 차트 그리기
plt.figure(figsize=(8, 8)) # 그래프 크기 설정 (정사각형으로 설정하여 원형 유지)
plt.pie(sizes,
        explode=explode, # explode 설정 적용
        labels=labels, # 레이블 설정
        colors=colors, # 색상 설정
        autopct='%1.1f%%', # 각 조각의 비율을 소수점 첫째 자리까지 표시
        shadow=True, # 그림자 효과 추가
        startangle=90) # 첫 번째 조각이 90도(위쪽)에서 시작하도록 설정

# 3. 그래프 꾸미기
plt.axis('equal') # 파이 차트가 원형으로 보이도록 종횡비 설정
plt.title('월별 지출 카테고리 비율', fontsize=16, fontweight='bold') # 차트 제목 설정

# 4. 그래프 출력
plt.show()