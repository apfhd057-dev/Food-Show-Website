// async/await를 사용하면 서버 응답을 기다린 뒤 다음 줄을 실행할 수 있습니다.
export async function getHome(signal) {
  // fetch는 브라우저에 기본 제공되는 HTTP 요청 함수입니다.
  const response = await fetch('/api/home', { signal });

  // 응답 상태 코드가 200번대가 아니면 오류로 처리합니다.
  if (!response.ok) throw new Error('홈페이지 정보를 불러오지 못했습니다.');

  // 서버의 JSON 문자열을 JavaScript 객체로 변환합니다.
  return response.json();
}
