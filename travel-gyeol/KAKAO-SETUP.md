# 여행결 Kakao Local API 프록시

이 Worker는 Kakao REST API 키를 브라우저에 노출하지 않고 장소 검색을 중계합니다.

## 1. Cloudflare Worker 만들기
1. Cloudflare 대시보드 → Workers & Pages → Create → Worker.
2. Worker 이름 예: \`travel-gyeol-kakao\`.
3. 이 폴더의 \`worker.js\` 내용을 붙여넣고 Deploy.
4. Worker Settings → Variables and Secrets → Add → Secret.
   - 이름: \`KAKAO_REST_API_KEY\`
   - 값: Kakao Developers의 REST API 키
5. 저장 후 재배포합니다.

## 2. Kakao Developers 설정
- 앱 생성 후 Kakao Map / Local API 사용 설정을 확인합니다.
- REST API 키는 Worker Secret에만 저장합니다.
- REST API 키를 HTML, GitHub, 브라우저 코드에 넣지 마세요.

## 3. 여행결에 연결
여행결 → 일정 입력 → 여행 기본 정보 → '카카오 장소 검색 프록시 주소'에 Worker 주소 입력.
예: \`https://travel-gyeol-kakao.<계정>.workers.dev\`
저장 후 '지역·기간만으로 일정 자동 추천'을 누릅니다.

## 4. API가 제공하는 데이터의 범위
Kakao Local 키워드 검색은 장소명, 카테고리, 전화번호, 지번/도로명 주소, 좌표, Kakao 장소 상세 URL, 검색 거리 등을 제공합니다.
Kakao Local 검색 응답 자체에는 별점/리뷰 수가 포함되지 않습니다. 인기 순위나 영업 중 여부를 추정해 표시하지 않습니다.
이 Worker는 장소 검색 프록시이며 도로 경로·소요시간 계산 기능은 아닙니다.

## 5. 배포 및 보안 주의
- Worker는 공개 URL입니다. Cloudflare 대시보드에서 Rate Limiting 규칙을 설정해 호출량을 제한하세요.
- 필요하면 허용 Origin을 실제 배포 도메인에 맞게 수정합니다.
- 이 샘플은 GitHub Pages의 \`bjkim4-cpu.github.io\` 출처를 허용합니다.
