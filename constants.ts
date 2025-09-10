
import type { Promotion } from './types';

const detailContent = `
<p>
<img src="/placeholder/1" alt="모바일티머니 전기차멤버십 OPEN 기념 월 최대 1만원 쏜다. 이제 전기차 충전도 모바일티머니로! 모바일티머니로 5,000원 이상 전기차 충전 결제 시, 결제금액의 20%를 T마일리지로 돌려드려요. *1회 적립 한도: 1,000 T마일리지 / 월 최대 10회 적립">
<a href="#" target="_blank"><span class="txt-hidden">(새 창 열림)</span><img src="/placeholder/2" alt="전기차멤버십 가입하기"></a>
<img src="/placeholder/3" alt="EVENT 모바일티머니로 전기차 충전하고 월 최대 1만원 받자  기간: 2025.07.03(목) ~ 12.31(수) 대상: 모바일티머니 전기차멤버십 가입 후 5,000원 이상 전기차 충전 결제한 회원 혜택: 결제금액의 20% T마일리지 적립 * 1회 적립 한도 1,000 T마일리지 / 월 최대 10회 혜택 지급일: 사용월 기준 익월 15일 적립 예정 * 적립된 T마일리지는 적립일 기준 30일 이내 사용 가능 모바일티머니 전기차멤버십 이벤트 참여방법 1. 모바일티머니(AOS) 앱 → [페이/라이프] 탭에서 페이머니 충전하기 클릭 * T마일리지 / 계좌연동 / 카드연동 등 다양한 수단으로 충전 가능 2. ‘三’ 메뉴에서 [전기차멤버십 → 멤버십 회원가입] 클릭 3. 전기차멤버십 회원 인증용 카드 선택 및 전기차 충전 결제수단으로 [페이머니] 등록 4. 전기차 충전소에서 충전 시, 휴대폰을 태그하여 5,000원 이상 결제 5. 결제금액의 20%를 T마일리지로 적립 * 사용월 기준 익월 15일 자동 지급 모바일티머니 10,000M MILEAGE (월 최대) * 1회 적립 한도: 1,000 T마일리지 / 월 최대 10회 적립 유의사항 - 본 이벤트는 안드로이드 운영체제를 이용하는 고객에 한하여 참여 가능합니다. - 모바일티머니 페이머니로 5,000원/1회 이상 전기차 충전 결제 시, 결제 횟수당 1,000 T마일리지가 지급됩니다. ex) 4,999원 → 지급 대상 아님 5,900원 → 1,000 T마일리지 지급 대상 13,000원 → 1,000 T마일리지 지급 대상 - 혜택은 회원당 월 최대 10회, 10,000T마일리지까지 지급됩니다. - T마일리지는 사용월 기준 익월 15일에 일괄로 지급됩니다. - 이벤트 기간 및 T마일리지 적립일까지 앱 이용 상태가 유지되어야 합니다. - T마일리지 유효기간은 적립일로부터 30일이며, 소멸 이후 재적립은 불가합니다. - 결제 취소 건은 이벤트 혜택 대상에서 제외됩니다. - 본 이벤트에서 '페이머니’ 결제란, [모바일티머니앱의 페이/라이프 &gt; 페이머니]를 통해 발생한 결제 건을 의미합니다. - 본 이벤트는 서울시 소유 충전기 및 일부 충전기의 사정에 따라 사용 및 혜택 적용이 제한될 수 있습니다. - 본 이벤트는 당사의 사정에 따라 사전 예고 없이 변경 또는 조기 종료될 수 있습니다. - 이벤트 문의: 1644-0088 (티머니)">
</p>
`;


export const PROMOTIONS: Promotion[] = [
  {
    id: 1,
    title: '[이벤트] 티머니GO 가을맞이 대국민 이동 혜택',
    imageUrl: 'https://i.imgur.com/k2Gflm1.png',
    tags: ['#티머니GO', '#가을맞이', '#이동혜택'],
    endDate: '2025-09-01',
    status: 'ongoing',
    contentHtml: detailContent,
  },
  {
    id: 2,
    title: '[이벤트] 티머니GO 온다택시 빠른호출 무한지원! 스피드 배차 0원',
    imageUrl: 'https://i.imgur.com/8QG3Y3a.png',
    tags: ['#온다택시', '#빠른호출', '#무한0원'],
    endDate: '2025-09-01',
    status: 'ongoing',
    contentHtml: detailContent,
  },
  {
    id: 3,
    title: '당·첨·명·당 만배복권 워치, 패드, 무선이어폰 시원하게 쏜다! 단돈 100원으로 응모하자!',
    imageUrl: 'https://i.imgur.com/qLw3fJ1.png',
    tags: ['#모바일티머니', '#만배복권', '#교통비'],
    endDate: '2025-09-01',
    status: 'ongoing',
    contentHtml: detailContent,
  },
  {
    id: 4,
    title: '[이벤트] 관광택시 50% 할인',
    imageUrl: 'https://i.imgur.com/3Zc8d6g.png',
    tags: ['#티머니GO', '#여행상품 관광택시', '#할인'],
    endDate: '2025-07-22',
    status: 'ongoing',
    contentHtml: detailContent,
  },
  {
    id: 5,
    title: '[종료] 여름맞이 특별 할인 이벤트',
    imageUrl: 'https://picsum.photos/seed/promo5/400/300',
    tags: ['#여름', '#할인'],
    endDate: '2024-08-31',
    status: 'ended',
    contentHtml: detailContent,
  },
  {
    id: 6,
    title: '[종료] 신학기 맞이 교통카드 증정',
    imageUrl: 'https://picsum.photos/seed/promo6/400/300',
    tags: ['#신학기', '#교통카드'],
    endDate: '2024-03-31',
    status: 'ended',
    contentHtml: detailContent,
  },
    {
    id: 7,
    title: '[종료] 겨울방학 스키장 리프트권 이벤트',
    imageUrl: 'https://picsum.photos/seed/promo7/400/300',
    tags: ['#겨울방학', '#스키장', '#리프트권'],
    endDate: '2024-02-28',
    status: 'ended',
    contentHtml: detailContent,
  },
  {
    id: 8,
    title: '[종료] 봄나들이 지원금 이벤트',
    imageUrl: 'https://picsum.photos/seed/promo8/400/300',
    tags: ['#봄', '#나들이', '#지원금'],
    endDate: '2024-05-30',
    status: 'ended',
    contentHtml: detailContent,
  }
];
