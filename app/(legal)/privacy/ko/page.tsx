import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: '개인정보 처리방침',
  description: 'Shuuk가 농구팀 및 리그 관리 서비스에서 개인정보를 수집하고 이용하며 보호하는 방법을 안내합니다.',
  alternates: { canonical: '/privacy/ko', languages: { en: '/privacy', ko: '/privacy/ko' } },
  openGraph: { url: 'https://shuuk.ca/privacy/ko', title: '개인정보 처리방침 | Shuuk', locale: 'ko_KR' },
  twitter: { title: '개인정보 처리방침 | Shuuk' },
};

export default function KoreanPrivacyPage() {
  return (
    <article lang="ko" className="break-keep [overflow-wrap:anywhere] bg-bg-body px-6 py-16 md:py-24">
      <div className="max-w-3xl mx-auto">
        <a href="/privacy" lang="en" hrefLang="en" className="inline-block mb-6 font-body text-sm text-ink underline underline-offset-4">English</a>
        <h1 className="font-display font-black text-4xl md:text-6xl leading-tight text-ink mb-4">
          개인정보 처리방침
        </h1>
        <p className="font-body text-sm text-ink/60 mb-12">
          최종 업데이트 2025년 1월 24일
        </p>

        <p className="font-body text-base text-ink/80 leading-relaxed mb-5">
          Shuuk는 농구팀 운영에 필요한 기능을 간편하게 사용할 수 있는 소프트웨어를 개발합니다. 이 개인정보 처리방침은 이용자가 당사의 앱과 서비스를 이용할 때 당사가 개인정보를 수집하고 이용하며 보호하는 방법을 설명합니다.
        </p>

        <h2 className="font-display font-black text-2xl md:text-3xl text-ink mt-12 mb-4">회사 소개</h2>
        <p className="font-body text-base text-ink/80 leading-relaxed mb-5">
          Shuuk는 유소년 농구 단체를 위한 팀 소통 및 리그 관리 소프트웨어를 만듭니다. 코치, 팀 매니저, 리그 운영자가 기존 스포츠 관리 플랫폼의 복잡한 기능 없이도 팀과 리그를 운영할 수 있도록 돕습니다.
        </p>

        <h2 className="font-display font-black text-2xl md:text-3xl text-ink mt-12 mb-4">수집하는 정보</h2>

        <h3 className="font-display font-bold text-lg md:text-xl text-ink mt-8 mb-3">앱 이용 시</h3>
        <p className="font-body text-base text-ink/80 leading-relaxed mb-5">이용하는 Shuuk 앱에 따라 다음 정보를 수집할 수 있습니다.</p>
        <ul className="font-body text-base text-ink/80 list-disc pl-6 mb-6 space-y-2">
          <li>이름과 이메일 주소(계정 생성 및 인증용)</li>
          <li>팀 이름과 팀 기본 정보</li>
          <li>선수 명단에 사용할 선수 이름과 등번호</li>
          <li>경기 일정 및 점수</li>
          <li>앱 내 메시지 및 소통 내용</li>
        </ul>

        <h3 className="font-display font-bold text-lg md:text-xl text-ink mt-8 mb-3">기술 정보</h3>
        <p className="font-body text-base text-ink/80 leading-relaxed mb-5">앱을 안정적으로 운영하기 위해 다음 정보를 수집합니다.</p>
        <ul className="font-body text-base text-ink/80 list-disc pl-6 mb-6 space-y-2">
          <li>기기 정보(기기 유형, 운영체제 버전)</li>
          <li>앱 이용 분석 정보(사용한 기능, 앱 비정상 종료 보고서)</li>
          <li>인증 토큰(로그인 상태를 안전하게 유지하기 위한 정보)</li>
        </ul>

        <h3 className="font-display font-bold text-lg md:text-xl text-ink mt-8 mb-3">구매 시</h3>
        <p className="font-body text-base text-ink/80 leading-relaxed mb-5">구독권이나 상품을 구매할 경우 다음과 같이 처리합니다.</p>
        <ul className="font-body text-base text-ink/80 list-disc pl-6 mb-6 space-y-2">
          <li>Apple, Google 또는 Stripe가 결제 정보를 처리합니다.</li>
          <li>당사는 신용카드 정보 전체를 열람하거나 저장하지 않습니다.</li>
          <li>당사는 구독을 활성화하기 위해 구매 확인 정보를 받습니다.</li>
        </ul>

        <h2 className="font-display font-black text-2xl md:text-3xl text-ink mt-12 mb-4">정보 이용 목적</h2>
        <p className="font-body text-base text-ink/80 leading-relaxed mb-5">당사는 다음과 같이 서비스를 제공하기 위한 목적으로만 이용자의 정보를 사용합니다.</p>
        <ul className="font-body text-base text-ink/80 list-disc pl-6 mb-6 space-y-2">
          <li>계정 생성 및 관리</li>
          <li>팀 내 소통과 활동 조율 지원</li>
          <li>선수 명단, 일정 및 순위표 표시</li>
          <li>결제 처리 및 구독 관리</li>
          <li>중요한 서비스 알림 발송(일정 변경, 앱 업데이트 등)</li>
          <li>앱 성능 개선 및 오류 수정</li>
          <li>고객 지원</li>
        </ul>

        <div className="border-l-4 border-brand-pink bg-bg-paper px-6 py-5 my-8">
          <h3 className="font-display font-bold text-lg md:text-xl text-ink mt-8 mb-3">당사가 하지 않는 일</h3>
          <p className="font-body text-base text-ink/80 leading-relaxed mb-5"><strong className="font-bold text-ink">다음 사항을 분명히 밝힙니다.</strong></p>
          <ul className="font-body text-base text-ink/80 list-disc pl-6 mb-6 space-y-2">
            <li><strong className="font-bold text-ink">당사는 이용자의 데이터를 판매하지 않습니다.</strong> 어떤 경우에도 누구에게도 판매하지 않습니다.</li>
            <li><strong className="font-bold text-ink">광고 네트워크를 이용하지 않습니다.</strong> 제3자의 광고 추적 도구도 사용하지 않습니다.</li>
            <li><strong className="font-bold text-ink">인터넷에서 이용자의 활동을 추적하지 않습니다.</strong> 제품 개선을 위해 앱 내 이용 현황만 측정합니다.</li>
            <li><strong className="font-bold text-ink">마케팅 이메일을 보내지 않습니다.</strong> 서비스 이용에 꼭 필요한 안내만 보냅니다.</li>
            <li><strong className="font-bold text-ink">당사는 이용자의 정보를 공유하지 않습니다.</strong> 다만 이 방침에 명시된 경우는 예외입니다.</li>
          </ul>
        </div>

        <h2 className="font-display font-black text-2xl md:text-3xl text-ink mt-12 mb-4">정보 공유</h2>
        <p className="font-body text-base text-ink/80 leading-relaxed mb-5">당사는 다음의 경우에만 정보를 공유합니다.</p>
        <ul className="font-body text-base text-ink/80 list-disc pl-6 mb-6 space-y-2">
          <li><strong className="font-bold text-ink">팀 또는 리그 내 공유</strong> 팀 활동 조율에 필요한 범위에서 소속 팀의 다른 구성원과 리그 참가자가 팀 정보와 선수 명단을 볼 수 있습니다.</li>
          <li><strong className="font-bold text-ink">서비스 제공업체</strong> 앱 운영을 위해 아래에 설명된 신뢰할 수 있는 제3자 서비스를 이용합니다.</li>
          <li><strong className="font-bold text-ink">법적 요구</strong> 법률상 의무를 이행하거나 당사의 권리를 보호하기 위해 정보를 공개할 수 있습니다.</li>
          <li><strong className="font-bold text-ink">이용자 동의</strong> 그 밖의 목적으로 정보를 공유할 때는 사전에 이용자의 동의를 구합니다.</li>
        </ul>

        <h2 className="font-display font-black text-2xl md:text-3xl text-ink mt-12 mb-4">이용하는 제3자 서비스</h2>

        <div className="border-l-4 border-brand-pink bg-bg-paper px-6 py-5 my-8">
          <h3 className="font-display font-bold text-lg md:text-xl text-ink mt-8 mb-3">Supabase(데이터 저장 및 인증)</h3>
          <p className="font-body text-base text-ink/80 leading-relaxed mb-5">
            당사는 Supabase를 이용하여 팀과 선수 정보를 안전하게 저장하고 이용자 인증을 처리합니다. 데이터는 암호화되어 보안이 유지되는 데이터 센터에 저장됩니다.
          </p>
        </div>

        <div className="border-l-4 border-brand-pink bg-bg-paper px-6 py-5 my-8">
          <h3 className="font-display font-bold text-lg md:text-xl text-ink mt-8 mb-3">Stripe(결제 처리)</h3>
          <p className="font-body text-base text-ink/80 leading-relaxed mb-5">
            결제는 PCI 보안 표준을 준수하는 결제 처리업체인 Stripe가 처리합니다. 당사는 신용카드 정보 전체를 열람하거나 저장하지 않습니다.
          </p>
        </div>

        <div className="border-l-4 border-brand-pink bg-bg-paper px-6 py-5 my-8">
          <h3 className="font-display font-bold text-lg md:text-xl text-ink mt-8 mb-3">Apple 및 Google(앱 배포 및 앱 내 구매)</h3>
          <p className="font-body text-base text-ink/80 leading-relaxed mb-5">
            당사의 모바일 앱은 Apple App Store와 Google Play 스토어를 통해 배포됩니다. 앱 내 구매는 Apple과 Google이 각사의 개인정보 처리방침에 따라 처리합니다.
          </p>
        </div>

        <div className="border-l-4 border-brand-pink bg-bg-paper px-6 py-5 my-8">
          <h3 className="font-display font-bold text-lg md:text-xl text-ink mt-8 mb-3">Vercel(웹 호스팅 및 분석)</h3>
          <p className="font-body text-base text-ink/80 leading-relaxed mb-5">
            당사 웹사이트는 Vercel에서 호스팅합니다. Vercel은 페이지 조회 수와 성능에 관한 기본 분석 정보를 제공하며, 당사는 이를 활용하여 웹사이트를 안정적으로 운영합니다.
          </p>
        </div>

        <h2 className="font-display font-black text-2xl md:text-3xl text-ink mt-12 mb-4">이용자의 권리와 선택</h2>
        <p className="font-body text-base text-ink/80 leading-relaxed mb-5">이용자는 다음과 같은 권리가 있습니다.</p>
        <ul className="font-body text-base text-ink/80 list-disc pl-6 mb-6 space-y-2">
          <li><strong className="font-bold text-ink">정보 열람</strong> 당사가 보유한 본인의 정보를 확인할 수 있습니다.</li>
          <li><strong className="font-bold text-ink">정보 정정</strong> 언제든지 프로필, 팀 또는 선수 정보를 수정할 수 있습니다.</li>
          <li><strong className="font-bold text-ink">정보 삭제</strong> 계정과 관련 데이터의 삭제를 요청할 수 있습니다.</li>
          <li><strong className="font-bold text-ink">데이터 내보내기</strong> 다른 곳으로 옮길 수 있는 형식으로 본인 정보의 사본을 요청할 수 있습니다.</li>
          <li><strong className="font-bold text-ink">수신 거부</strong> 필수 안내 외의 이메일 수신을 거부할 수 있습니다.</li>
        </ul>
        <p className="font-body text-base text-ink/80 leading-relaxed mb-5">
          이러한 권리를 행사하려면 앱 내 설정을 이용하거나 <a className="text-brand-pink underline hover:no-underline" href="mailto:privacy@shuuk.ca">privacy@shuuk.ca</a>로 문의해 주세요.
        </p>

        <h2 className="font-display font-black text-2xl md:text-3xl text-ink mt-12 mb-4">미성년자 정보</h2>
        <p className="font-body text-base text-ink/80 leading-relaxed mb-5">
          농구팀 앱을 사용하는 이용자 중 상당수가 미성년자라는 점을 잘 알고 있습니다. 부모님과 보호자께서는 다음 사항을 확인해 주세요.
        </p>
        <ul className="font-body text-base text-ink/80 list-disc pl-6 mb-6 space-y-2">
          <li>선수 이름과 등번호만 수집하며 미성년자의 직접 연락처는 수집하지 않습니다.</li>
          <li>부모 또는 보호자는 팀 코치나 관리자를 통해 자녀의 참여를 승인해야 합니다.</li>
          <li>선수 정보는 팀 활동 조율(선수 명단, 일정, 순위표)에만 사용됩니다.</li>
          <li>부모님은 팀 관리자 또는 당사에 직접 연락하여 자녀의 정보 삭제를 요청할 수 있습니다.</li>
          <li>당사는 미국 아동 온라인 개인정보 보호법(COPPA)의 요건을 준수합니다.</li>
        </ul>

        <h2 className="font-display font-black text-2xl md:text-3xl text-ink mt-12 mb-4">데이터 보안</h2>
        <p className="font-body text-base text-ink/80 leading-relaxed mb-5">당사는 보안을 중요하게 여기며 업계 표준에 따른 다음 보호 조치를 시행합니다.</p>
        <ul className="font-body text-base text-ink/80 list-disc pl-6 mb-6 space-y-2">
          <li>전송 중인 모든 데이터를 암호화합니다(HTTPS/TLS).</li>
          <li>저장 데이터는 암호화하여 안전한 데이터베이스에 보관합니다.</li>
          <li>비밀번호는 해시 처리하며 평문으로 저장하지 않습니다.</li>
          <li>개인정보 접근 권한은 업무상 꼭 필요한 담당자에게만 부여합니다.</li>
          <li>보안 절차를 정기적으로 검토하고 개선합니다.</li>
        </ul>
        <p className="font-body text-base text-ink/80 leading-relaxed mb-5">
          다만 인터넷을 통한 전송 방식 중 100% 안전한 방법은 없습니다. 당사는 이용자의 정보를 보호하기 위해 노력하지만 절대적인 보안을 보장할 수는 없습니다.
        </p>

        <h2 className="font-display font-black text-2xl md:text-3xl text-ink mt-12 mb-4">정보 보유 기간</h2>
        <p className="font-body text-base text-ink/80 leading-relaxed mb-5">
          계정이 활성 상태인 동안 또는 서비스 제공에 필요한 기간 동안 이용자의 정보를 보유합니다. 계정을 삭제하면 법률상 보관 의무가 있는 경우를 제외하고 30일 이내에 이용자의 개인정보를 삭제합니다.
        </p>

        <h2 className="font-display font-black text-2xl md:text-3xl text-ink mt-12 mb-4">미국 외 지역의 이용자</h2>
        <p className="font-body text-base text-ink/80 leading-relaxed mb-5">
          Shuuk는 미국에 기반을 두고 있습니다. 미국 외 지역에서 당사 서비스를 이용하는 경우 이용자의 정보는 미국으로 이전되어 미국에서 처리됩니다. 당사 서비스를 이용하면 이러한 이전에 동의하는 것으로 간주됩니다.
        </p>

        <h2 className="font-display font-black text-2xl md:text-3xl text-ink mt-12 mb-4">처리방침 변경</h2>
        <p className="font-body text-base text-ink/80 leading-relaxed mb-5">
          당사는 업무 방식의 변경을 반영하거나 법적인 사유로 이 처리방침을 수시로 개정할 수 있습니다. 중요한 변경 사항은 이메일 또는 앱 내 공지를 통해 알려 드립니다. 상단의 ‘최종 업데이트’ 날짜는 이 처리방침이 마지막으로 수정된 날짜입니다.
        </p>

        <h2 className="font-display font-black text-2xl md:text-3xl text-ink mt-12 mb-4">문의</h2>
        <div className="border-l-4 border-brand-pink bg-bg-paper px-6 py-5 my-8">
          <p className="font-body text-base text-ink/80 leading-relaxed mb-5">
            이 개인정보 처리방침이나 당사의 개인정보 처리 방식에 대해 궁금한 점이 있으면 아래로 문의해 주세요.
          </p>
          <p className="font-body text-base text-ink/80 leading-relaxed mb-5">
            <strong className="font-bold text-ink">이메일</strong> <a className="text-brand-pink underline hover:no-underline" href="mailto:privacy@shuuk.ca">privacy@shuuk.ca</a><br />
            <strong className="font-bold text-ink">고객 지원</strong> <a className="text-brand-pink underline hover:no-underline" href="/support">고객 지원 페이지 방문</a>
          </p>
        </div>

        <div className="border-l-4 border-brand-pink bg-bg-paper px-6 py-5 my-8">
          <h2 className="font-display font-black text-2xl md:text-3xl text-ink mt-12 mb-4">쉽게 읽는 요약</h2>
          <p className="font-body text-base text-ink/80 leading-relaxed mb-5">
            농구팀 앱을 운영하는 데 필요한 최소한의 정보만 수집합니다. 여기에는 연락처, 팀 이름, 선수 명단에 기재할 선수 이름, 기본적인 이용 데이터가 포함됩니다. 이 정보는 당사의 서비스 제공과 개선에만 사용합니다. 당사는 이용자의 데이터를 판매하거나 인터넷에서 이용자의 활동을 추적하거나 스팸을 보내지 않습니다. Supabase, Stripe 등 신뢰할 수 있는 서비스를 이용해 정보를 안전하게 보호합니다. 이용자는 언제든지 본인의 정보를 열람하거나 정정하거나 삭제할 수 있습니다.
          </p>
        </div>
      </div>
    </article>
  );
}
