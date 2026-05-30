const categories = {

    life: {
        name: "🏠 생활 지원",
        desc: "생활비 부담 완화를 위한 지원",

        preview: [
            "에너지바우처",
            "통신비 감면",
            "전기요금 복지할인"
        ],

        items: [
            "energy",
            "telecom",
            "electric"
        ]
    },

    education: {
        name: "📚 교육 지원",
        desc: "배움과 역량 향상을 위한 지원",

        preview: [
            "평생교육바우처",
            "디지털배움터",
            "배움나라"
        ],

        items: [
            "lifelong",
            "digital",
            "learning"
        ]
    },

    health: {
        name: "💙 건강 지원",
        desc: "건강관리 및 상담 지원",

        preview: [
            "금연지원",
            "정신건강상담",
            "국가건강검진"
        ],

        items: [
            "nosmoking",
            "mental",
            "checkup"
        ]
    },

    emergency: {
        name: "🚨 긴급 지원",
        desc: "갑작스러운 위기 상황 지원",

        preview: [
            "긴급복지지원",
            "푸드뱅크",
            "위기청소년 지원"
        ],

        items: [
            "emergencylife",
            "foodbank",
            "youthhelp"
        ]
    }
};

const services = {

    energy: {
        title: "에너지바우처",

        intro:
        "에너지 취약계층의 냉난방 비용 부담을 줄여주는 제도",

        target:
        "기초생활수급자 및 에너지 취약 가구",

        content:
        "전기, 도시가스, 지역난방 비용 지원",

        recommend:
        "여름·겨울 공과금 부담이 큰 가구",

        method:
        "주민센터 또는 온라인 신청",

        caution:
        "신청기간 확인 필요",

        keywords:
        ["전기", "난방비", "냉방비", "공과금"],

        url:
        "https://www.energyv.or.kr"
    },

    telecom: {
        title: "통신비 감면",

        intro:
        "취약계층 대상 휴대폰 요금 할인",

        target:
        "기초생활수급자, 차상위계층 등",

        content:
        "이동통신 요금 감면",

        recommend:
        "휴대폰 요금 부담이 큰 사람",

        method:
        "통신사 또는 복지로 확인",

        caution:
        "대상 여부 확인 필요",

        keywords:
        ["휴대폰", "통신비"],

        url:
        "https://www.bokjiro.go.kr"
    },

    electric: {
        title: "전기요금 복지할인",

        intro:
        "복지 대상자의 전기요금 감면",

        target:
        "다자녀, 장애인, 국가유공자 등",

        content:
        "전기요금 할인",

        recommend:
        "월 전기요금 부담이 있는 가구",

        method:
        "한국전력 신청",

        caution:
        "자격요건 확인",

        keywords:
        ["전기", "전기세"],

        url:
        "https://home.kepco.co.kr"
    },

    lifelong: {
        title: "평생교육바우처",

        intro:
        "성인의 자기계발 및 학습 지원",

        target:
        "성인 학습자",

        content:
        "교육비 지원",

        recommend:
        "새로운 기술을 배우고 싶은 사람",

        method:
        "평생교육바우처 홈페이지 신청",

        caution:
        "예산 소진 가능",

        keywords:
        ["교육", "공부"],

        url:
        "https://www.lllcard.kr"
    },

    digital: {
        title: "디지털배움터",

        intro:
        "디지털 역량 향상 교육",

        target:
        "전 국민",

        content:
        "컴퓨터·스마트폰 교육",

        recommend:
        "디지털 활용이 어려운 사람",

        method:
        "온라인 신청",

        caution:
        "지역별 일정 상이",

        keywords:
        ["컴퓨터", "스마트폰"],

        url:
        "https://www.디지털배움터.kr"
    },

    learning: {
        title: "배움나라",

        intro:
        "무료 온라인 학습 서비스",

        target:
        "전 국민",

        content:
        "IT, 자격증, 직무 교육",

        recommend:
        "무료 강의를 찾는 사람",

        method:
        "사이트 회원가입",

        caution:
        "과정별 신청 확인",

        keywords:
        ["무료강의", "자격증"],

        url:
        "https://www.estudy.or.kr"
    },

    nosmoking: {
        title: "금연지원서비스",

        intro:
        "금연 상담 및 보조제 지원",

        target:
        "흡연자",

        content:
        "상담, 보조제 제공",

        recommend:
        "금연을 시작하려는 사람",

        method:
        "금연두드림 이용",

        caution:
        "센터별 운영 확인",

        keywords:
        ["담배", "금연"],

        url:
        "https://nosmk.khepi.or.kr"
    },

    mental: {
        title: "정신건강 상담",

        intro:
        "우울·불안 등 심리 상담",

        target:
        "상담이 필요한 사람",

        content:
        "무료 심리 상담",

        recommend:
        "정서적 어려움을 겪는 사람",

        method:
        "정신건강복지센터 이용",

        caution:
        "지역 센터 확인",

        keywords:
        ["우울", "불안"],

        url:
        "https://www.mentalhealth.go.kr"
    },

    checkup: {
        title: "국가건강검진",

        intro:
        "건강 이상을 조기 발견하기 위한 검진",

        target:
        "검진 대상자",

        content:
        "무료 건강검진",

        recommend:
        "정기검진을 받지 않은 사람",

        method:
        "건강보험공단 확인",

        caution:
        "검진 대상 여부 확인",

        keywords:
        ["건강", "검진"],

        url:
        "https://www.nhis.or.kr"
    },

    emergencylife: {
        title: "긴급복지지원",

        intro:
        "갑작스러운 위기 상황 지원",

        target:
        "위기가구",

        content:
        "생계·주거 지원",

        recommend:
        "실직, 질병 등 위기 상황",

        method:
        "복지로 또는 주민센터",

        caution:
        "심사 필요",

        keywords:
        ["생계", "실직"],

        url:
        "https://www.bokjiro.go.kr"
    },

    foodbank: {
        title: "푸드뱅크",

        intro:
        "식품 지원 서비스",

        target:
        "취약계층",

        content:
        "식품 제공",

        recommend:
        "식비 부담이 큰 가구",

        method:
        "푸드뱅크 문의",

        caution:
        "지역별 운영",

        keywords:
        ["식품", "식비"],

        url:
        "https://www.foodbank1377.org"
    },

    youthhelp: {
        title: "위기청소년 특별지원",

        intro:
        "위기 상황 청소년 지원",

        target:
        "위기 청소년",

        content:
        "생활·교육·상담 지원",

        recommend:
        "경제적 어려움을 겪는 청소년",

        method:
        "청소년상담복지센터 문의",

        caution:
        "대상 조건 확인",

        keywords:
        ["청소년", "위기"],

        url:
        "https://www.1388.go.kr"
    }
};