interface AirgapTrafficBadgeProps {
  className?: string;
  compact?: boolean;
}

// 대부분의 도구가 서버에서 파일을 처리하므로, 로컬 전용 보안 배지는 렌더링하지 않습니다.
export function AirgapTrafficBadge(_props: AirgapTrafficBadgeProps) {
  return null;
}
