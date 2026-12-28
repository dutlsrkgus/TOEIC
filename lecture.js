// 문법 총정리 8강 — 강의 내용을 간추려 새로 정리한 자료. 예문과 문제는 모두 자체 제작
// notes: [소제목, [내용…]] / mem: {t 제목, tip 외우는 법, c: [앞면, 정답, 덧붙임]}
// q: [문장, 보기 4개(첫 번째가 정답, 화면에는 섞여서 나옴), 해설, 해석]
const LECTURE = (() => {
const CN = "셀 수 있음", UN = "셀 수 없음", SV = "단수 동사", PV = "복수 동사";
const AJ = "형용사", AV = "부사", P = "전치사 (뒤에 명사)", C = "접속사 (뒤에 주어+동사)", PC = "전치사·접속사 둘 다", CA = "접속부사 (마침표 뒤, 콤마 앞)", CO = "등위접속사";
const TO = "to부정사", ING = "동명사 (-ing)", OTO = "목적어 + to부정사", OAJ = "목적어 + 형용사", VR = "동사원형", VI = "-ing";
const all = [
{
id:"lec1", title:"명사 · 대명사", sum:"끝 모양으로 명사를 알아보고, 앞뒤 자리로 정답을 고른다",
notes:[
["명사 알아보기", ["사물: <b>-tion, -sion, -ment, -ness, -ty, -ance, -ence</b>", "사람: <b>-er, -or, -ee, -ant, -ent, -ist</b>", "예외로 꼭 외울 명사: propos<b>al</b>, approv<b>al</b>, arriv<b>al</b>, initiat<b>ive</b>, alternat<b>ive</b>, object<b>ive</b>, representat<b>ive</b>"]],
["명사가 들어가는 자리", ["관사 + ___ + 전치사: the <b>expansion</b> of", "전치사 + ___ + 전치사: in <b>cooperation</b> with", "관사/소유격 + (부사) + (형용사) + <b>명사</b>", "주어, 타동사의 목적어, 전치사의 목적어, 보어 자리", "명사 + 명사(복합명사)는 정해진 짝만 쓴다. 동사의 수는 <b>뒤 명사</b>에 맞춘다: Office supplies <b>are</b> ~"]],
["셀 수 있나, 없나", ["a/an은 <b>단수 가산명사</b> 앞에만. the는 모두 가능", "사람 명사는 항상 가산 → 앞에 a/an이 있거나 뒤에 -s가 있어야 한다. 둘 다 없으면 사람 명사는 오답!", "회사도 되는 사람 명사: supplier(공급업자·업체), distributor, manufacturer"]],
["인칭대명사", ["소유격 + 명사: <b>her</b> report / 소유대명사는 뒤에 명사 없음: This is <b>hers</b>.", "his는 소유격(그의)도, 소유대명사(그의 것)도 된다", "재귀 용법: 주어 = 목적어일 때 (생략 불가) He introduced <b>himself</b>.", "강조 용법: 완전한 문장 뒤에 부사처럼 (생략 가능) She fixed it <b>herself</b>."]],
["지시·부정대명사", ["<b>those who + 복수 동사</b> / <b>anyone who + 단수 동사</b>", "it = 바로 그것 / one = 같은 종류의 하나 / another = 또 다른 하나", "from one 명사 to <b>another</b>: 하나에서 또 다른 하나로", "some: 긍정문, 권유·제안 의문문 / any: 부정문, 의문문, 조건문. 긍정문의 any는 '어떤 ~라도'"]]],
trap:"빈칸 앞에 관사가 없는데 보기가 단수 사람 명사라면 버리세요. participation(참여) / participant(참가자)처럼 짝으로 나옵니다.",
mem:[
{t:"셀 수 있는 명사 · 없는 명사", tip:"불가산이 훨씬 적으니 불가산만 외우면 나머지는 가산!", c:[["information",UN,"정보"],["advice",UN,"조언"],["merchandise",UN,"상품 (product는 가산)"],["access",UN,"접근, 이용"],["assistance",UN,"도움 (assistant 조수는 가산)"],["equipment",UN,"장비"],["luggage / baggage",UN,"수하물"],["stationery",UN,"문구류"],["furniture",UN,"가구"],["produce (명사)",UN,"농산물"],["news",UN,"소식. -s가 있어도 불가산"],["work (일)",UN,"job은 가산"],["permission",UN,"허락 (permit 허가증은 가산)"],["certification",UN,"증명, 인증 (certificate 증명서는 가산)"],["seating",UN,"좌석 배치 (seat는 가산)"],["advertising",UN,"광고업 (advertisement는 가산)"],["job",CN,"일자리"],["permit (명사)",CN,"허가증"],["certificate",CN,"증명서"],["seat",CN,"좌석"],["product",CN,"제품"],["advertisement",CN,"광고 한 편"],["supplier",CN,"공급업자·업체. 사람 명사는 항상 가산"]]},
{t:"사람 명사 · 사물 명사", tip:"architect는 '키텍트'로 끊겨도 사람!", c:[["applicant","지원자"],["application","신청(서)"],["architect","건축가"],["architecture","건축, 건축 양식"],["correspondent","통신원, 특파원"],["correspondence","서신"],["participant","참가자"],["participation","참가"],["occupant","입주자, 점유자"],["occupation","직업"],["founder","설립자"],["foundation","재단, 기초"],["investor","투자자"],["investment","투자"],["accountant","회계사"],["accounting","회계"],["manufacturer","제조업자, 제조업체"],["manufacturing","제조(업)"]]},
{t:"생김새가 특이한 명사", tip:"-al, -ive로 끝나 형용사처럼 보이지만 명사로 잘 나온다", c:[["initiative","계획, 진취성"],["alternative","대안 (형용사: 대체 가능한)"],["objective","목표 (형용사: 객관적인)"],["representative","대표자, 직원 (형용사: 대표하는)"],["proposal","제안(서)"],["approval","승인"],["arrival","도착"]]},
{t:"토익 단골 복합명사", tip:"-s의 위치까지 통째로", c:[["사무용품","office supplies"],["고객 만족","customer satisfaction"],["일자리 공석","job opening"],["만료일","expiration date"],["이자율","interest rate"],["안전 규정","safety regulations"],["조립 라인","assembly line"],["매출액","sales figures"],["판매 사원","sales representative"],["시상식","awards ceremony"],["사진이 있는 신분증","photo identification"],["마케팅 전략","marketing strategy"]]}],
q:[
["The ____ of the downtown branch has been delayed until May.",["expansion","expand","expansive","expansively"],"관사 The와 전치사 of 사이 → 명사 expansion.","시내 지점의 확장이 5월까지 미뤄졌다."],
["The board praised Ms. Lin for her ____ to the merger talks.",["contribution","contribute","contributed","contributory"],"소유격 her 뒤, 전치사 to 앞 → 명사.","이사회는 합병 회담에 기여한 린 씨를 칭찬했다."],
["All visitors must follow the posted safety ____.",["regulations","regulate","regulated","regulatory"],"safety regulations(안전 규정)는 복합명사.","모든 방문객은 게시된 안전 규정을 따라야 한다."],
["The company hired an ____ to redesign its headquarters.",["architect","architecture","architectural","architecturally"],"고용하는 대상은 사람. 앞에 an이 있으니 단수 사람 명사 architect.","그 회사는 본사를 다시 설계할 건축가를 고용했다."],
["____ in the survey is entirely voluntary.",["Participation","Participants","Participate","Participant"],"단수 동사 is → Participants ✕. 사람 명사 Participant는 관사 없이 단수로 쓸 수 없다 → Participation.","설문 참여는 전적으로 자발적이다."],
["Mr. Cole's latest ____ aims to reduce paper waste in every office.",["initiative","initiate","initiated","initially"],"소유격 + 형용사 + 명사. initiative는 -ive로 끝나지만 '계획'이라는 명사.","콜 씨의 최근 계획은 모든 사무실의 종이 낭비를 줄이는 것이 목표다."],
["Passengers may bring two pieces of ____ on board.",["luggage","luggages","suitcase","bag"],"luggage는 불가산이라 -s가 붙지 않는다. suitcase, bag은 가산이라 단수로 쓰면 ✕.","승객은 수하물 두 개를 기내에 가져올 수 있다."],
["Visitors need a ____ to park in the north lot.",["permit","permission","permissions","permitting"],"a 뒤에는 단수 가산명사. permit(허가증)은 가산, permission(허락)은 불가산.","방문객이 북쪽 주차장에 주차하려면 허가증이 필요하다."],
["The store offers a wide range of ____, from clothing to kitchen tools.",["merchandise","merchandises","merchant","merchandiser"],"merchandise(상품)는 불가산. 사람 명사 merchant, merchandiser는 관사나 -s가 필요하다.","그 가게는 의류부터 주방 도구까지 다양한 상품을 판다."],
["Ms. Ortega presented ____ findings to the investors.",["her","hers","she","herself"],"뒤에 명사 findings → 소유격 her.","오르테가 씨는 자신의 조사 결과를 투자자들에게 발표했다."],
["My laptop is being repaired, so Daniel let me borrow ____.",["his","him","he","himself"],"'그의 것(= his laptop)'을 뜻하는 소유대명사 his.","내 노트북이 수리 중이라 대니얼이 자기 것을 빌려주었다."],
["The director handled the customer's complaint ____.",["herself","her","hers","she"],"이미 완전한 문장 뒤 → 강조 용법의 재귀대명사.","이사가 직접 고객 불만을 처리했다."],
["____ who arrive after 7 P.M. should use the side entrance.",["Those","Anyone","Them","Someone"],"who 뒤가 복수 동사 arrive → those who.","오후 7시 이후에 도착하는 사람들은 옆문을 이용해야 한다."],
["____ who wishes to attend must register by Monday.",["Anyone","Those","They","Few"],"who 뒤가 단수 동사 wishes → anyone who.","참석을 원하는 사람은 누구든 월요일까지 등록해야 한다."],
["Files are automatically copied from one server to ____.",["another","other","one another","each other"],"from one ~ to another: 하나에서 또 다른 하나로. other는 혼자 쓸 수 없다.","파일은 한 서버에서 다른 서버로 자동 복사된다."],
["The printer is out of ink, and there isn't ____ left in the supply room.",["any","some","none","no"],"not이 있는 부정문 → any. none, no는 not과 겹쳐 쓰지 않는다.","프린터 잉크가 떨어졌고 비품실에도 남은 것이 없다."],
["We have prepared several free samples, so please take ____ you like.",["any","every","much","anyone"],"긍정문의 any는 '어떤 것이라도'. every는 혼자 못 쓰고 much는 불가산을 받는다.","무료 샘플을 여러 개 준비했으니 마음에 드는 것은 무엇이든 가져가세요."],
["The tablet I ordered arrived damaged, so I would like to return ____.",["it","one","another","them"],"내가 주문한 바로 그 태블릿 → it. one은 같은 종류의 아무거나 하나.","주문한 태블릿이 파손되어 도착해서 그것을 반품하고 싶습니다."]
]},
{
id:"lec2", title:"수 일치 · 능동/수동 · 시제", sum:"동사 문제는 자리 → 가짜 동사 → 수 → 태 → 시제 순서로 푼다",
notes:[
["동사 문제 푸는 순서", ["① 빈칸이 <b>동사 자리</b>인지 확인 (접속사 수 + 1 = 동사 수)", "② to부정사, -ing 같은 <b>가짜 동사</b> 버리기", "③ <b>수</b> → ④ <b>태</b> → ⑤ <b>시제</b> 순서로 지운다"]],
["수 일치: S는 한 번만", ["현재 시제에서 주어에 -s가 있으면 동사에는 없고, 주어에 없으면 동사에 있다: The boy play<b>s</b> / The boy<b>s</b> play", "주어와 동사 사이의 거품을 걷어낸다: 부사, 전치사구, 분사구, 관계절", "대문자 회사명은 -s로 끝나도 <b>단수</b>", "불가산명사, to부정사구, 동명사구, 명사절 주어 → <b>단수 동사</b>", "조동사 뒤, please 뒤 → <b>동사원형</b>"]],
["능동과 수동", ["동사의 <b>끝에서부터</b> 본다. p.p. 앞에 be동사가 있으면 수동", "3형식: 뒤에 목적어가 없으면 대체로 수동. 마지막에 꼭 해석으로 확인('~하다 / ~되다')", "4·5형식(offer, give, show, name, appoint)은 <b>수동태 뒤에도 명사</b>가 올 수 있다", "자동사(arrive, occur, remain)는 수동태가 없다"]],
["시제는 단서 싸움", ["과거완료: 과거보다 더 먼저 일어난 일. Before + 과거, 주어 + <b>had p.p.</b>", "미래완료: by + 미래 시점 + 기간 → <b>will have p.p.</b>", "by the time + 현재 → 주절은 미래완료 / by the time + 과거 → 주절은 과거완료", "시간·조건 부사절에서는 미래 대신 <b>현재 시제</b>"]]],
trap:"뒤에 명사가 있다고 무조건 능동은 아니에요. Guests are offered <b>a free drink</b>.처럼 4형식 수동태는 뒤에 명사가 남습니다.",
mem:[
{t:"주어에 맞는 동사의 수", tip:"단수 불가산 · to부정사 · 동명사 · 절 → 전부 단수", c:[["those who ___",PV,"~하는 사람들"],["anyone who ___",SV,"~하는 사람은 누구든"],["The number of + 복수명사 ___",SV,"~의 수. 주어는 number"],["A number of + 복수명사 ___",PV,"많은 ~. 주어는 뒤의 복수명사"],["동명사구 (Sharing updates) ___",SV,"행위 하나로 본다"],["to부정사구 ___",SV,"행위 하나로 본다"],["명사절 (That the sales rose) ___",SV,"절 하나로 본다"],["불가산명사 (information) ___",SV,"셀 수 없으면 단수 취급"],["대문자 회사명 (Dalton Foods) ___",SV,"-s가 있어도 회사 하나"],["both A and B ___",PV,"둘 다"],["Each + 단수명사 ___",SV,"각각의"]]},
{t:"시제를 알려 주는 단서", tip:"단서는 주로 문장 끝에 있다", c:[["every month, usually, always","현재","반복·습관"],["since 2015","현재완료","그때부터 지금까지 쭉"],["for/over the last three years","현재완료","지난 3년 동안"],["lately","현재완료","최근에"],["recently","과거·현재완료 둘 다","최근에"],["yesterday, two weeks ago, last week","과거","끝난 일"],["tomorrow, next week, shortly, soon","미래","앞으로 일어날 일"],["by next month + for ten years","미래완료","미래 시점 + 기간"],["Before + 과거 시제, 주어 ___","과거완료","더 먼저 일어난 일"]]},
{t:"by가 아닌 전치사를 쓰는 수동태", tip:"at · with · in · for · as · on 순서로 소리 내어", c:[["be surprised ___ (~에 놀라다)","at"],["be satisfied ___ (~에 만족하다)","with"],["be filled ___ (~으로 가득 차다)","with"],["be equipped ___ (~을 갖추다)","with"],["be involved ___ (~에 관여하다)","in"],["be interested ___ (~에 관심이 있다)","in"],["be known ___ (~ 때문에 유명하다)","for"],["be known ___ (~라는 신분으로 유명하다)","as"],["be based ___ (~에 근거하다)","on"],["be based ___ (~에 본사를 두다)","in"]]}],
q:[
["The manuals on the shelf ____ to the training center.",["belong","belongs","belonging","to belong"],"on the shelf는 거품. 주어 manuals(복수) → belong.","선반 위의 설명서들은 교육 센터의 것이다."],
["Harper Industries ____ its employee handbook every January.",["updates","update","updating","have updated"],"회사명은 -s로 끝나도 단수 + every January(반복) → 현재 단수 updates.","하퍼 인더스트리는 매년 1월 직원 안내서를 개정한다."],
["The workshop held last month ____ more than fifty managers.",["attracted","attract","attracting","is attracted"],"held last month는 분사구 거품이고 빈칸이 진짜 동사. 뒤에 목적어가 있으니 능동.","지난달 열린 워크숍은 50명이 넘는 관리자를 끌어모았다."],
["The technician who repairs our copiers ____ here every Tuesday.",["comes","come","coming","have come"],"관계절을 걷어내면 주어는 technician(단수) → comes.","우리 복사기를 수리하는 기사는 매주 화요일에 온다."],
["Please ____ your badge at the front desk before leaving.",["return","returns","returning","returned"],"please 뒤는 동사원형.","나가기 전에 안내 데스크에 출입증을 반납해 주세요."],
["Installing solar panels ____ energy costs considerably.",["reduces","reduce","reducing","have reduced"],"동명사구 주어는 단수. 바로 앞 panels에 속지 않기.","태양광 패널 설치는 에너지 비용을 크게 줄여 준다."],
["All expense reports must ____ by the end of the week.",["be submitted","submit","submitting","have submitted"],"조동사 뒤 원형 + 보고서는 '제출되는' 것 → be submitted.","모든 경비 보고서는 이번 주말까지 제출되어야 한다."],
["Hotel guests ____ a complimentary breakfast every morning.",["are offered","offer","offering","has offered"],"4형식 offer의 수동태는 뒤에 명사가 남는다. 투숙객은 조식을 '제공받는다'.","호텔 투숙객은 매일 아침 무료 조식을 제공받는다."],
["Ms. Reyes ____ chief financial officer by the board last week.",["was appointed","appointed","appoints","has appointed"],"5형식 appoint의 수동태. by the board(이사회에 의해)가 힌트.","레예스 씨는 지난주 이사회에 의해 최고재무책임자로 임명되었다."],
["Employees are ____ to change their passwords every 90 days.",["required","requiring","require","requirement"],"be required to do: ~하도록 요구되다.","직원들은 90일마다 비밀번호를 바꿔야 한다."],
["The bakery ____ its prices since last spring.",["has not changed","did not change","does not change","will not change"],"since + 과거 시점 → 현재완료.","그 빵집은 지난봄 이후로 가격을 바꾸지 않았다."],
["Next month, the museum ____ a new exhibit on modern design.",["will open","opened","has opened","opening"],"next month → 미래.","다음 달에 박물관은 현대 디자인에 관한 새 전시를 연다."],
["By the time the auditors arrived, the accounting team ____ all the files.",["had organized","organizes","has organized","will organize"],"도착한 과거 시점보다 먼저 끝낸 일 → 과거완료.","감사관들이 도착했을 때 회계팀은 모든 파일을 정리해 두었다."],
["By next June, Mr. Tanaka ____ for the firm for twenty years.",["will have worked","has worked","worked","works"],"by + 미래 시점 + 기간(for twenty years) → 미래완료.","내년 6월이면 다나카 씨는 그 회사에서 20년을 일한 것이 된다."],
["The city council approved the plan three weeks ____.",["ago","since","yet","lately"],"과거 동사 approved + 기간 + ago.","시의회는 3주 전에 그 계획을 승인했다."],
["Renovation of the lobby ____ since early March because of material shortages.",["has been delayed","was delayed","has delayed","is delaying"],"since → 현재완료, 공사는 '미뤄지는' 것 → 수동. 둘 다 만족하는 것은 하나.","자재 부족으로 로비 보수가 3월 초부터 지연되고 있다."],
["The stadium is ____ with the latest lighting system.",["equipped","equipping","equip","equipment"],"be equipped with: ~을 갖추고 있다.","그 경기장은 최신 조명 시스템을 갖추고 있다."],
["The shipment ____ at the warehouse yesterday afternoon.",["arrived","was arrived","arrives","has arrived"],"arrive는 자동사라 수동태 ✕. yesterday → 과거.","배송품은 어제 오후 창고에 도착했다."]
]},
{
id:"lec3", title:"형용사 · 부사", sum:"명사를 꾸미면 형용사, 나머지를 꾸미면 부사. 남은 것은 어휘 싸움",
notes:[
["형용사 자리", ["끝 모양: <b>-ful, -able, -ible, -al, -ive, -ous, -ic, -y</b>", "관사/소유격 + <b>형용사</b> + 명사 (가장 많이 나온다)", "2형식 동사 be, become, remain, seem + <b>형용사</b>", "5형식 <b>K·F·C·M</b>(keep, find, consider, make) + 목적어 + <b>형용사</b>", "possible, available은 명사 뒤에서도 꾸밀 수 있다"]],
["수량 형용사", ["a few / a little: 조금 <b>있는</b>, few / little: 거의 <b>없는</b>", "every, another 뒤에도 숫자가 끼면 복수: <b>every four years</b>(4년마다), <b>another three weeks</b>(3주 더)", "a number of + 복수명사 + 복수 동사 / the number of + 복수명사 + <b>단수</b> 동사"]],
["부사 자리", ["완전한 문장 앞뒤, 주어와 동사 사이, be + ___ + p.p./-ing, have + ___ + p.p., 조동사 + ___ + 동사원형, 관사 + ___ + 형용사 + 명사", "타동사와 목적어 사이에는 못 들어간다", "빈도부사는 be동사·조동사 뒤, 일반동사 앞"]],
["부사 출제 포인트", ["숫자 앞: approximately, nearly, almost, about, over, up to", "명사구(관사 + 명사) 앞: <b>formerly, originally, mainly, primarily, clearly</b>", "hardly, seldom, rarely, scarcely는 이미 부정이라 not과 함께 쓰지 않는다", "단골 짝: highly recommended / closely monitor / shortly + 미래 / lately + 현재완료"]]],
trap:"friendly, costly, timely, orderly는 -ly로 끝나지만 형용사예요. in a <b>timely</b> manner로 자주 나옵니다.",
mem:[
{t:"수량 형용사 뒤에 오는 명사", tip:"all · some · most · a lot of는 '복불'(복수·불가산)", c:[["every","단수명사","모든"],["each","단수명사","각각의"],["another","단수명사","또 다른"],["many","복수명사","많은"],["a few","복수명사","조금 있는"],["few","복수명사","거의 없는"],["several","복수명사","몇몇의"],["a number of","복수명사","많은 (동사도 복수)"],["the number of","복수명사","~의 수 (동사는 단수!)"],["much","불가산명사","많은"],["a little","불가산명사","조금 있는"],["little","불가산명사","거의 없는"],["less","불가산명사","더 적은"],["all","복수·불가산 둘 다","모든"],["some","복수·불가산 둘 다","몇몇의, 약간의"],["most","복수·불가산 둘 다","대부분의"],["a lot of","복수·불가산 둘 다","많은"]]},
{t:"헷갈리는 형용사", tip:"뒤 전치사도 같이: be responsible for, be responsive to, be reliant on", c:[["considerable","상당한"],["considerate","사려 깊은"],["favorable","호의적인"],["favorite","가장 좋아하는"],["responsible","책임이 있는"],["responsive","바로 반응하는"],["successful","성공적인"],["successive","연속적인","= consecutive"],["consecutive","연속적인","three consecutive days"],["comparable","비슷한, 견줄 만한"],["comparative","비교의, 상대적인"],["reliable","믿을 만한"],["reliant","의존하는"],["expensive","비싼"],["expansive","광범위한"],["amicable","우호적인, 원만한"],["ambiguous","모호한"],["anonymous","익명의"]]},
{t:"뜻이 달라지는 부사", tip:"-ly가 붙으면 뜻이 바뀌는 짝", c:[["hard","열심히"],["hardly","거의 ~않다","= scarcely"],["scarcely","거의 ~않다"],["seldom","드물게, 좀처럼 ~않다","= rarely"],["high","높이"],["highly","매우","highly recommended"],["close","가까이"],["closely","면밀히","closely examine"],["late","늦게"],["lately","최근에","현재완료와 함께"],["nearly","거의 (숫자 앞)","= almost"],["approximately","대략","= roughly"],["shortly","곧","미래 시제와 함께"],["originally","원래","명사구도 꾸민다"],["formerly","이전에","명사구도 꾸민다"],["primarily","주로","= mainly"]]},
{t:"-ly로 끝나는 형용사 골라내기", tip:"명사 + ly = 형용사, 형용사 + ly = 부사", c:[["friendly",AJ,"친절한"],["costly",AJ,"비싼"],["timely",AJ,"시기적절한"],["orderly",AJ,"질서 있는"],["recently",AV,"최근에"],["highly",AV,"매우"],["carefully",AV,"신중하게"],["promptly",AV,"즉시"],["successfully",AV,"성공적으로"]]}],
q:[
["The city plans to build a ____ community center near the river.",["spacious","space","spaciously","spaciousness"],"관사 + ___ + 명사 → 형용사.","시는 강 근처에 넓은 주민 센터를 지을 계획이다."],
["The new accounting software has become ____ among small businesses.",["popular","popularly","popularity","popularize"],"become은 2형식 → 형용사 보어.","새 회계 소프트웨어는 소기업 사이에서 인기를 얻었다."],
["The committee considers the location ____ for the annual picnic.",["suitable","suitably","suit","suitability"],"consider + 목적어 + 형용사 (5형식).","위원회는 그 장소가 연례 야유회에 알맞다고 생각한다."],
["____ applicant must provide two letters of reference.",["Each","All","Several","Most"],"applicant가 단수 → each. 나머지는 복수명사가 필요하다.","각 지원자는 추천서 두 통을 제출해야 한다."],
["There is ____ information about the merger on the Web site.",["little","few","many","several"],"information은 불가산 → little(거의 없는).","웹사이트에는 합병에 관한 정보가 거의 없다."],
["The airport shuttle runs ____ thirty minutes.",["every","each","all","another"],"every + 숫자 + 복수명사: ~마다.","공항 셔틀은 30분마다 운행한다."],
["We need another two ____ to finish the audit.",["weeks","week","weekly","week's"],"another 뒤에 숫자 two가 끼면 복수명사.","감사를 끝내려면 2주가 더 필요하다."],
["Ms. Dalton has ____ experience in international trade.",["considerable","considerate","consider","considering"],"'상당한' 경험 → considerable. considerate는 사람이 '사려 깊은'.","달튼 씨는 국제 무역에 상당한 경험이 있다."],
["The supervisor is ____ for training new staff.",["responsible","responsive","response","responsibly"],"be responsible for: ~을 책임지다. responsive는 to와 함께 쓴다.","감독관은 신입 직원 교육을 책임진다."],
["Sales increased for three ____ quarters.",["consecutive","considerate","consecutively","comparative"],"three consecutive quarters: 세 분기 연속.","매출이 세 분기 연속 증가했다."],
["The research team has ____ completed the first phase of testing.",["successfully","successful","success","succeed"],"have + ___ + p.p. 사이 → 부사.","연구팀은 시험의 첫 단계를 성공적으로 마쳤다."],
["The inspector ____ examined every machine on the production floor.",["closely","close","closeness","closest"],"동사 examined를 꾸미는 부사 closely(면밀히). close는 '가까이'.","검사관은 생산 현장의 모든 기계를 면밀히 점검했다."],
["After the thorough cleaning, the stains on the carpet are ____ visible.",["hardly","hard","harden","hardest"],"꼼꼼히 청소했으니 '거의 안 보인다' → hardly.","꼼꼼한 청소 뒤에 카펫의 얼룩은 거의 보이지 않는다."],
["This guidebook is ____ recommended for first-time visitors.",["highly","high","higher","height"],"highly recommended: 매우 추천되는.","이 안내서는 처음 방문하는 사람에게 매우 추천된다."],
["____ 300 people attended the opening ceremony.",["Approximately","Approximate","Approximation","Approximated"],"숫자 300을 꾸미는 부사.","약 300명이 개회식에 참석했다."],
["The building, which was ____ a train station, is now a shopping mall.",["originally","original","origin","originate"],"명사구 a train station을 꾸미는 부사 originally. '원래 ~였는데 지금은 ~' 문맥.","원래 기차역이었던 그 건물은 이제 쇼핑몰이다."],
["Repairs to the elevator must be made in a ____ manner.",["timely","time","times","timing"],"관사 + ___ + 명사 → 형용사 timely(시기적절한).","엘리베이터 수리는 제때 이루어져야 한다."],
["The new manager will ____ announce changes to the schedule.",["shortly","short","shorten","shortage"],"조동사와 동사원형 사이 → 부사. shortly(곧)는 미래와 함께.","새 관리자는 곧 일정 변경을 발표할 것이다."],
["A number of employees ____ asked for flexible hours.",["have","has","is","having"],"a number of + 복수명사 → 복수 동사.","많은 직원이 유연 근무를 요청했다."]
]},
{
id:"lec4", title:"전치사 · 등위접속사 · 부사절 접속사", sum:"뒤에 명사가 오면 전치사, 주어+동사가 오면 접속사",
notes:[
["시간 전치사 짝", ["<b>by</b>: 한 번으로 끝나는 일의 기한(submit, complete) / <b>until</b>: 그때까지 계속(remain open, be delayed)", "<b>for</b> + 숫자 기간 / <b>during</b> + 특정 기간 명사", "<b>within</b> + 기간: ~ 이내에. within walking distance, within the budget", "at + 시각·지점, on + 날짜·요일, in + 월·계절·연도. <b>at the end of</b> this month"]],
["헷갈리는 전치사", ["between + 둘 / among + 셋 이상. 둘 다 <b>복수명사</b>. among은 '~ 중 하나'로도 쓴다", "through 통과·수단(through e-mail) / throughout 전역·내내(throughout the world)", "by -ing: ~함으로써 / account for: 설명하다, 차지하다", "despite = in spite of (despite of ✕)"]],
["등위접속사 · 상관접속사", ["and, but, or, so, yet, rather than. 앞뒤 모양이 같아야 한다", "<b>so는 절과 절만</b> 연결하고 문장 맨 앞에 못 온다", "both A and B는 복수 동사, 나머지 짝은 <b>B에 수 일치</b>"]],
["부사절 접속사", ["접속사 + 주어 + 동사, 주어 + 동사 (순서를 바꿔도 된다)", "시간 when, while, once, as soon as / 조건 if, unless, provided that, as long as", "이유 because, since, as, now that / 양보 although, though, even though, while", "목적 so that + can/may / 결과 so + 형용사·부사 + that", "시간·조건 부사절은 미래 일도 <b>현재 시제</b>"]]],
trap:"뜻이 같으면 해석으로 못 풀어요. despite / although / nevertheless는 모두 '그래도'라서 뒤의 구조로만 구별됩니다.",
mem:[
{t:"전치사일까, 접속사일까", tip:"of로 끝나면 전치사, that으로 끝나면 접속사", c:[["because of",P,"~ 때문에"],["because",C,"~ 때문에"],["due to",P,"~ 때문에"],["owing to",P,"~ 때문에"],["on account of",P,"~ 때문에"],["now that",C,"이제 ~이니까"],["despite",P,"~에도 불구하고"],["in spite of",P,"~에도 불구하고"],["although",C,"비록 ~지만"],["even though",C,"비록 ~지만"],["during",P,"~ 동안"],["while",C,"~하는 동안, ~인 반면"],["before",PC,"~ 전에"],["after",PC,"~ 후에"],["until",PC,"~까지"],["since",PC,"~ 이래로 (접속사일 때 '~ 때문에'도)"],["as",PC,"전: ~로서 / 접: ~ 때문에, ~할 때"],["within",P,"~ 이내에"],["prior to",P,"~ 전에"],["regarding",P,"~에 관하여"],["unless",C,"~하지 않는다면"],["as soon as",C,"~하자마자"],["in case of",P,"~의 경우에"],["in case (that)",C,"~할 경우에 대비하여"],["in the event of",P,"~의 경우에"],["provided that",C,"만약 ~라면"],["so that",C,"~할 수 있도록"],["as long as",C,"~하는 한"],["whereas",C,"~인 반면"]]},
{t:"전치사의 뜻", tip:"'때문에' 4종: because of, due to, owing to, on account of", c:[["owing to","~ 때문에"],["on account of","~ 때문에"],["throughout","~ 전역에, ~ 내내"],["through","~을 통하여"],["within","~ 이내에"],["underneath","~ 아래에"],["regarding / concerning","~에 관하여"],["including","~을 포함하여"],["following","~ 후에","the following month에서는 형용사 '다음의'"],["notwithstanding","~에도 불구하고"],["in light of","~에 비추어, ~을 고려하여"],["ahead of","~보다 앞서"],["as a result of","~의 결과로"],["in the event of","~의 경우에"],["prior to","~ 전에"]]},
{t:"상관접속사 짝 맞추기", tip:"앞 단어를 보면 뒤 단어가 1초 만에", c:[["both A ___ B","and","A와 B 둘 다"],["either A ___ B","or","A나 B 둘 중 하나"],["neither A ___ B","nor","A도 B도 아닌"],["not only A ___ B","but also","A뿐만 아니라 B도"],["whether A ___ B","or","A인지 B인지"]]},
{t:"at · on · in", tip:"점은 at, 하루는 on, 그보다 길면 in", c:[["___ 7 A.M.","at"],["___ noon","at"],["___ the end of the month","at","월말에. 정답으로 자주 나온다"],["___ Friday","on"],["___ November 21","on","날짜가 붙으면 on"],["___ September","in","월만 있으면 in"],["___ spring","in"],["___ 2027","in"]]}],
q:[
["The library will remain open ____ 10 P.M. during exam week.",["until","by","within","for"],"열려 있는 상태가 계속됨 → until.","시험 주간에는 도서관이 밤 10시까지 문을 연다."],
["All entries must be received ____ March 31.",["by","until","for","during"],"한 번 접수되면 끝나는 기한 → by.","모든 출품작은 3월 31일까지 접수되어야 한다."],
["The gift shop is closed ____ the winter holidays.",["during","while","when","because"],"뒤가 명사구 → 전치사 during. 나머지는 접속사.","선물 가게는 겨울 연휴 동안 문을 닫는다."],
["Mr. Osman worked overseas ____ nearly ten years.",["for","during","since","while"],"숫자로 된 기간 → for.","오스만 씨는 거의 10년 동안 해외에서 일했다."],
["____ heavy traffic, the delivery truck arrived on time.",["Despite","Although","Even though","However"],"뒤가 명사구 heavy traffic → 전치사.","교통 체증에도 불구하고 배송 트럭은 제시간에 도착했다."],
["____ the hotel was fully booked, the staff found a room for us.",["Although","Despite","In spite of","Nevertheless"],"뒤에 주어 + 동사 → 접속사.","호텔 예약이 꽉 찼지만 직원이 방을 찾아 주었다."],
["The outdoor concert was canceled ____ the storm.",["because of","because","now that","so that"],"뒤가 명사 → 전치사 because of.","폭풍 때문에 야외 공연이 취소되었다."],
["____ the budget has been approved, we can begin hiring.",["Now that","Owing to","In spite of","Due to"],"뒤에 주어 + 동사 → 접속사는 now that(이제 ~이니까)뿐.","이제 예산이 승인되었으니 채용을 시작할 수 있다."],
["Please label the boxes clearly ____ the movers can sort them quickly.",["so that","in order to","due to","so as to"],"뒤에 주어 + can + 동사 → so that. in order to, so as to 뒤는 동사원형.","이삿짐 직원들이 빨리 분류할 수 있도록 상자에 이름표를 잘 붙여 주세요."],
["Your membership will renew automatically ____ you cancel it in writing.",["unless","without","despite","prior to"],"뒤에 주어 + 동사 → 접속사 unless(~하지 않으면).","서면으로 취소하지 않으면 회원권은 자동으로 갱신된다."],
["____ you arrive at the airport, please call our driver.",["As soon as","Prior to","Upon","During"],"뒤에 주어 + 동사 → 접속사.","공항에 도착하자마자 저희 기사에게 전화해 주세요."],
["The sofa is both comfortable ____ affordable.",["and","or","nor","but"],"both A and B.","그 소파는 편안하면서도 가격이 적당하다."],
["Neither the manager nor the assistants ____ available this afternoon.",["are","is","was","be"],"neither A nor B는 B(assistants)에 수 일치.","관리자도 보조 직원들도 오늘 오후에는 시간이 없다."],
["Many commuters take the bus ____ driving downtown.",["rather than","due to","in case","throughout"],"'운전하는 대신' → rather than(= instead of).","많은 통근자가 시내로 운전하는 대신 버스를 탄다."],
["When the manager ____ back next week, she will sign the contract.",["comes","will come","came","coming"],"시간 부사절에서는 미래 일도 현재 시제.","다음 주에 관리자가 돌아오면 계약서에 서명할 것이다."],
["Ms. Baek is ____ the most experienced lawyers in the firm.",["among","between","during","throughout"],"among + 복수명사: ~ 중 한 명.","백 씨는 회사에서 가장 경험 많은 변호사 중 한 명이다."],
["The company has opened offices ____ Europe.",["throughout","among","between","during"],"장소 + '전역에' → throughout. among, between은 복수명사가 필요하다.","그 회사는 유럽 전역에 사무실을 열었다."],
["____ the opening speech, guests will be invited to tour the facility.",["Following","Followed","While","As soon as"],"뒤가 명사구 → 전치사 following(~ 후에).","개회사 후에 손님들은 시설을 둘러보도록 초대될 것이다."],
["The new branch will open ____ September 12.",["on","in","at","to"],"월 + 일 = 하루 → on.","새 지점은 9월 12일에 문을 연다."],
["The elevator is out of order, ____ guests should use the stairs.",["so","or","despite","nor"],"원인 → 결과를 잇는 등위접속사 so. 절과 절만 연결한다.","엘리베이터가 고장이라서 손님들은 계단을 이용해야 한다."]
]},
{
id:"lec5", title:"명사절 접속사 · 관계대명사", sum:"앞에 명사가 있는지, 뒤가 완전한지 두 가지만 확인",
notes:[
["명사절 접속사가 쓰이는 자리", ["<b>that</b>(~라는 것): 주어, 타동사 목적어, 보어 ○ / 전치사 뒤 ✕", "<b>whether</b>(~인지): 주어, 타동사 목적어, 전치사 목적어, 보어 모두 ○", "<b>if</b>(~인지): <b>타동사 목적어만</b> ○. 문장 맨 앞의 If는 부사절(만약 ~라면)", "셋 다 뒤에는 <b>완전한 문장</b>", "단골: announce that, state that, check if, see if, wonder if"]],
["whether 더 보기", ["whether or not ○ / if or not ✕ (if ~ or not은 ○)", "whether A or B: A인지 B인지", "부사절 whether: '~이든 아니든 상관없이'. <b>or not(또는 or B)이 꼭 필요</b>"]],
["동격 that과 관계대명사 that", ["the fact / news / rumor / opinion / claim / idea / suggestion + that", "뒤가 <b>완전</b>하면 동격 that, 주어나 목적어가 <b>빠져 있으면</b> 관계대명사 that"]],
["관계대명사 고르기", ["주격: 뒤에 바로 동사 → 사람 who / 사물 which / 둘 다 that", "목적격: 뒤에 주어 + 타동사, 목적어가 없음 → whom(who) / which / that", "소유격: 뒤가 <b>관사 없는 명사</b>로 시작하는 완전한 문장 → <b>whose</b>. '선행사의 + 명사'로 해석되면 확실", "<b>콤마 뒤에는 that ✕</b>", "주격 관계대명사 뒤 동사는 선행사에 수 일치"]],
["생략과 삽입절", ["목적격은 혼자 생략 가능: the report (that) you wrote", "주격은 be동사와 함께 생략: the man (who is) standing", "we think, I believe 같은 삽입절은 지우고 본다 → 바로 뒤가 동사면 <b>주격</b>"]]],
trap:"whose 뒤에는 a, the가 올 수 없어요. 뒤에 the가 보이면 whose부터 버리세요.",
mem:[
{t:"that · whether · if 자리", tip:"whether는 관대하고, if는 까다롭다(목적어만!)", c:[["전치사 뒤 '~인지'","whether만"],["주어 자리 '~인지 아닌지'","whether만"],["___ or not (바로 붙여서)","whether만"],["타동사 check, wonder 뒤 '~인지'","whether·if 둘 다"],["announce 뒤 '~라는 것'","that"],["the fact / the news ___ + 완전한 문장","that","동격 that"],["문장 맨 앞 '만약 ~라면'","if (부사절)"]]},
{t:"관계대명사 표", tip:"who-whom-whose, which-which-whose", c:[["사람 + ___ + 동사","who"],["사람 + ___ + 주어 + 타동사","whom (who)"],["사람 + ___ + 관사 없는 명사 + 동사","whose"],["사물 + ___ + 동사","which·that 둘 다"],["사물 + 콤마 + ___ + 동사","which만 (that 안 됨)"],["사람 + ___ + we think + 동사","who","we think를 지우면 주격"]]},
{t:"뒤 문장은 완전할까", tip:"관계대명사 주격·목적격만 불완전", c:[["명사절 that","완전한 문장"],["whether / if","완전한 문장"],["동격 that","완전한 문장"],["관계대명사 that","불완전한 문장"],["who (주격)","불완전한 문장","주어가 없다"],["whom (목적격)","불완전한 문장","목적어가 없다"],["whose (소유격)","완전한 문장"]]}],
q:[
["The CEO announced ____ the company will relocate to Denver.",["that","those","what","about"],"announce의 목적어 자리 + 뒤가 완전한 문장 → that.","CEO는 회사가 덴버로 이전할 것이라고 발표했다."],
["Residents attended a debate about ____ the city should widen the road.",["whether","if","that","unless"],"전치사 about 뒤 → that, if ✕, whether만 가능.","주민들은 시가 도로를 넓혀야 하는지에 관한 토론에 참석했다."],
["____ the contract will be renewed is not yet certain.",["Whether","If","Although","Because"],"주어 자리의 명사절 → whether. 명사절 if는 주어 자리에 못 쓴다.","계약이 갱신될지는 아직 확실하지 않다."],
["Please check ____ the projector is working properly.",["if","about","despite","so"],"타동사 check의 목적어 + 완전한 문장 → if(~인지).","프로젝터가 제대로 작동하는지 확인해 주세요."],
["The fact ____ sales have doubled surprised many analysts.",["that","which","whose","what"],"뒤가 완전한 문장 → the fact와 동격인 that.","매출이 두 배가 되었다는 사실은 많은 분석가를 놀라게 했다."],
["The rumor ____ spread online turned out to be false.",["that","what","whose","whether"],"뒤에 주어가 없고 바로 동사 spread → 주격 관계대명사 that.","온라인에 퍼진 소문은 거짓으로 밝혀졌다."],
["The clerk ____ helped me was very polite.",["who","whom","whose","which"],"사람 선행사 + 바로 동사 → 주격 who.","나를 도와준 점원은 매우 친절했다."],
["The company hired a designer ____ portfolio impressed the whole team.",["whose","who","whom","which"],"관사 없는 명사 portfolio + 완전한 문장, '디자이너의 포트폴리오' → whose.","회사는 포트폴리오로 팀 전체를 감동시킨 디자이너를 채용했다."],
["The laptop ____ Ms. Kwon ordered last week has finally arrived.",["that","who","whose","what"],"사물 + 주어 + 타동사(목적어 없음) → 목적격 that.","권 씨가 지난주에 주문한 노트북이 드디어 도착했다."],
["The new terminal, ____ opened in April, serves ten airlines.",["which","that","who","what"],"콤마 뒤에는 that을 쓰지 않는다. 사물 → which.","4월에 문을 연 새 터미널에는 항공사 열 곳이 들어와 있다."],
["The speaker, ____ we met at the conference, will visit our office.",["whom","which","whose","that"],"사람 + 주어 + 타동사(목적어 없음) → whom. 콤마 뒤 that ✕.","우리가 콘퍼런스에서 만난 연사가 사무실을 방문할 예정이다."],
["Employees who ____ overtime on weekends receive extra pay.",["work","works","working","to work"],"주격 관계대명사 뒤 동사는 선행사 Employees(복수)에 맞춘다.","주말에 초과 근무하는 직원은 추가 수당을 받는다."],
["Ms. Ito is the candidate ____ we think is best suited for the job.",["who","whom","whose","which"],"we think는 삽입절. 지우면 바로 동사 is → 주격 who.","이토 씨는 우리가 그 일에 가장 적합하다고 생각하는 후보다."],
["The brochure ____ by our team will be printed tomorrow.",["designed","designs","designing","which designed"],"(which was) designed: 주격 관계대명사 + be동사 생략.","우리 팀이 디자인한 안내 책자는 내일 인쇄된다."],
["I don't know ____ Mr. Shah will take the train or drive.",["whether","that","what","which"],"whether A or B: A할지 B할지.","샤 씨가 기차를 탈지 운전할지 모르겠다."],
["____ it rains or not, the parade will start at noon.",["Whether","That","Although","Despite"],"부사절 whether ~ or not: ~이든 아니든.","비가 오든 안 오든 퍼레이드는 정오에 시작한다."],
["The news ____ the factory will reopen was welcomed by local residents.",["that","what","who","whose"],"뒤가 완전한 문장 → 동격 that.","공장이 다시 문을 연다는 소식에 지역 주민들이 기뻐했다."],
["Customers ____ orders were delayed will receive a discount.",["whose","who","which","whom"],"관사 없는 명사 orders + 완전한 문장 → whose.","주문이 지연된 고객은 할인을 받게 된다."]
]},
{
id:"lec6", title:"접속부사 · 전접부 총정리", sum:"접속부사는 결국 부사. 두 절을 혼자 연결할 수 없다",
notes:[
["접속부사란", ["문장. <b>접속부사</b>, 문장. → 앞뒤 내용을 뜻으로만 이어 주는 <b>부사</b>", "Part 6에서 가장 많이 나오고 Part 5에서는 주로 오답 보기로 나온다", "푸는 법: 앞 문장과 뒤 문장의 관계(역접, 결과, 추가, 예시)를 먼저 정한다"]],
["한눈에 보는 전·접·부 구조", ["<b>전치사</b> + 명사/동명사", "<b>등위접속사</b>: 절, so 절 (앞에 마침표 ✕)", "<b>부사절 접속사</b> + 주어 + 동사, 주어 + 동사", "<b>명사절 접속사</b>: 주어·목적어·보어 자리의 절", "<b>관계대명사</b>: 명사 바로 뒤에서 꾸미는 절", "<b>접속부사</b>: 마침표 뒤, 콤마 앞"]],
["뜻은 같고 품사가 다른 세트", ["양보: despite, in spite of(전) / although, though(접) / nevertheless, nonetheless, even so(부)", "이유·결과: because of, due to(전) / because, since(접) / so(등위) / therefore, consequently(부)", "동안: during, for(전) / while(접) / meanwhile(부)", "경우: in case of(전) / in case that, if(접) / otherwise(부: 그렇지 않으면)", "목적: in order to, so as to + 동사원형 / so that, in order that + 주어 + 동사"]],
["of 하나로 갈리는 것", ["as a result <b>of</b>, instead <b>of</b> → 전치사 / as a result, instead → 부사", "in addition <b>to</b> → 전치사 / in addition → 부사", "notwithstanding은 전치사와 부사가 모두 된다"]]],
trap:"so와 therefore는 뜻이 같지만, 콤마 뒤에서 두 절을 이을 수 있는 것은 so뿐이에요.",
mem:[
{t:"접속부사의 뜻", tip:"역접 · 결과 · 추가 · 예시 네 묶음으로", c:[["however","그러나"],["nevertheless","그럼에도 불구하고"],["nonetheless","그럼에도 불구하고"],["even so","그럼에도 불구하고"],["on the other hand","다른 한편으로"],["on the contrary","그와 반대로"],["therefore","따라서, 그 결과"],["thus","따라서, 그 결과"],["consequently","따라서, 그 결과"],["accordingly","따라서, 그 결과"],["as a result","따라서, 그 결과"],["for example / for instance","예를 들어"],["in addition","게다가"],["moreover","게다가"],["furthermore","게다가"],["besides","게다가"],["otherwise","그렇지 않으면"],["meanwhile","그동안"]]},
{t:"전 · 접 · 부 품사 구별", tip:"단어를 보자마자 뜻보다 품사를 먼저 말하기", c:[["despite",P,"~에도 불구하고"],["although",C,"비록 ~지만"],["nevertheless",CA,"그럼에도 불구하고"],["but",CO,"그러나"],["however",CA,"그러나"],["because of",P,"~ 때문에"],["since",PC,"~ 이래로, ~ 때문에"],["therefore",CA,"그러므로"],["so",CO,"그래서 (절과 절만 연결)"],["during",P,"~ 동안"],["while",C,"~하는 동안"],["meanwhile",CA,"그동안"],["as a result",CA,"그 결과"],["as a result of",P,"~의 결과로"],["in addition",CA,"게다가"],["in addition to",P,"~에 더하여"],["instead of",P,"~ 대신에"],["unless",C,"~하지 않는다면"],["otherwise",CA,"그렇지 않으면"],["moreover",CA,"게다가"],["now that",C,"이제 ~이니까"],["concerning",P,"~에 관하여"]]}],
q:[
["The road to the factory is closed. ____, all deliveries will be sent to the rear gate.",["Therefore","For example","On the contrary","Otherwise"],"원인 → 결과 관계.","공장으로 가는 길이 막혔다. 따라서 모든 배송은 후문으로 보내질 것이다."],
["The apartment is quite small. ____, it is very affordable and close to the subway station.",["However","Therefore","For instance","As a result"],"단점 → 장점, 역접.","그 아파트는 꽤 작다. 하지만 매우 저렴하고 지하철역과 가깝다."],
["Please confirm your reservation by Friday. ____, it will be canceled.",["Otherwise","Moreover","Therefore","For example"],"'그렇지 않으면' → otherwise.","금요일까지 예약을 확정해 주세요. 그렇지 않으면 취소됩니다."],
["The hotel has a heated pool. ____, guests have free access to the fitness center.",["In addition","However","Otherwise","On the contrary"],"장점을 하나 더 → 추가.","그 호텔에는 온수 수영장이 있다. 게다가 투숙객은 헬스장을 무료로 이용할 수 있다."],
["The firm faced serious financial problems. ____, it managed to keep all of its employees.",["Nevertheless","Despite","Although","Because"],"마침표 뒤 + 콤마 앞 → 접속부사 자리. 나머지는 전치사·접속사.","회사는 심각한 재정 문제를 겪었다. 그럼에도 모든 직원을 지켜 냈다."],
["____ the firm faced serious financial problems, it kept all of its employees.",["Although","Despite","Nevertheless","However"],"두 절을 연결 → 부사절 접속사.","회사는 심각한 재정 문제를 겪었지만 모든 직원을 지켰다."],
["____ serious financial problems, the firm kept all of its employees.",["In spite of","Even though","Nonetheless","However"],"뒤가 명사구 → 전치사.","심각한 재정 문제에도 불구하고 회사는 모든 직원을 지켰다."],
["Ms. Vance missed her flight, ____ she joined the meeting by phone.",["so","therefore","consequently","as a result"],"콤마로 이어진 두 절을 연결할 수 있는 것은 등위접속사 so뿐.","밴스 씨는 비행기를 놓쳐서 전화로 회의에 참석했다."],
["The supplier raised its prices. ____, we decided to look for another vendor.",["Consequently","Because","Due to","So that"],"마침표 뒤 + 콤마 앞 → 접속부사.","공급업체가 가격을 올렸다. 그 결과 우리는 다른 업체를 찾기로 했다."],
["Many of our stores offer evening classes. ____, the Oakdale branch teaches cooking every Wednesday.",["For example","Nevertheless","Otherwise","On the contrary"],"일반 설명 → 구체적인 예.","저희 매장 여러 곳에서 저녁 수업을 합니다. 예를 들어 오크데일 지점은 매주 수요일 요리를 가르칩니다."],
["____ the increase in demand, the factory hired forty more workers.",["As a result of","As a result","Consequently","Because"],"뒤가 명사구 → of까지 있는 전치사 as a result of.","수요 증가의 결과로 공장은 직원 40명을 더 채용했다."],
["The tour includes lunch. Transportation, ____, is not provided.",["however","although","but","despite"],"콤마와 콤마 사이에 끼어들 수 있는 것은 부사 however.","투어에는 점심이 포함된다. 그러나 교통편은 제공되지 않는다."],
["____ its low price, the tablet has an excellent screen.",["Notwithstanding","Nevertheless","Although","Even so"],"뒤가 명사구 → 전치사로 쓰인 notwithstanding.","낮은 가격에도 불구하고 그 태블릿은 화면이 훌륭하다."],
["____ his regular duties, Mr. Ford trains new employees.",["In addition to","In addition","Moreover","Furthermore"],"뒤가 명사구 → 전치사 in addition to.","포드 씨는 정규 업무에 더해 신입 직원도 교육한다."],
["The conference room was cleaned ____ the staff had lunch.",["while","during","meanwhile","despite"],"뒤에 주어 + 동사 → 접속사 while.","직원들이 점심을 먹는 동안 회의실이 청소되었다."],
["Some customers prefer shopping online. ____, others still enjoy visiting stores in person.",["On the other hand","As a result","For instance","Therefore"],"some ~ / others ~ 대조.","어떤 고객은 온라인 쇼핑을 선호한다. 반면 여전히 직접 매장에 가기를 즐기는 고객도 있다."],
["The elevator will be repaired on Monday. ____, please use the stairs.",["Meanwhile","In contrast","For example","Nevertheless"],"수리될 때까지의 '그동안' → meanwhile.","엘리베이터는 월요일에 수리됩니다. 그동안 계단을 이용해 주세요."]
]},
{
id:"lec7", title:"to부정사 · 동명사 · 분사", sum:"to부정사는 미래 느낌, 동명사는 이미 해 본 일, 분사는 형용사",
notes:[
["to부정사", ["명사 역할: 주어(→ 단수 동사), 목적어, 보어. 전치사 뒤 ✕", "가주어: <b>It is</b> important/easy/necessary <b>to do</b>. 하는 사람은 for + 사람", "형용사 역할(명사 뒤): way, plan, ability, chance, opportunity, time, effort, right, decision + <b>to do</b>", "부사 역할(~하기 위해): <b>to do = in order to do = so as to do</b>. 요즘 가장 많이 나온다"]],
["동명사", ["주어(→ 단수 동사), 목적어, <b>전치사 뒤</b>, 보어", "명사와의 차이: 동명사는 앞에 관사 ✕, 뒤에 <b>목적어 ○</b>, <b>부사</b>가 꾸민다", "after ___ all the files처럼 뒤에 목적어가 있으면 명사가 아니라 동명사"]],
["분사: 능동 -ing, 수동 p.p.", ["앞에서 꾸밀 때: 꾸밈을 받는 명사를 주어로 놓고 해석. 스스로 하면 -ing, 당하면 p.p.", "뒤에서 꾸밀 때(타동사): 뒤에 <b>명사가 있으면 -ing</b>, <b>전치사구면 p.p.</b>", "자동사는 항상 <b>-ing</b>: rising, remaining, growing, existing, participating, specializing"]],
["감정 분사", ["사물은 감정을 <b>일으키니까 -ing</b>, 사람은 <b>느끼니까 p.p.</b>", "목적격 보어는 <b>목적어</b>를 보고 정한다: found the lecture <b>interesting</b>"]]],
trap:"look forward to, be committed to의 to는 전치사예요. 뒤에 동사원형이 아니라 -ing!",
mem:[
{t:"목적어로 to부정사 / 동명사", tip:"동명사는 MEGA PASS: Mind, Enjoy, Give up, Avoid, Postpone, Admit, Stop, Suggest (+ finish, consider, deny, practice, recommend)", c:[["aim",TO,"목표로 하다"],["hope",TO,"바라다"],["need",TO,"필요하다"],["fail",TO,"~하지 못하다"],["want",TO,"원하다"],["plan",TO,"계획하다"],["promise",TO,"약속하다"],["decide",TO,"결정하다"],["decline",TO,"거절하다"],["refuse",TO,"거부하다"],["manage",TO,"간신히 해내다"],["strive",TO,"애쓰다"],["mind",ING,"꺼리다"],["enjoy",ING,"즐기다"],["give up",ING,"포기하다"],["avoid",ING,"피하다"],["postpone",ING,"미루다"],["admit",ING,"인정하다"],["suggest",ING,"제안하다"],["recommend",ING,"추천하다"],["finish",ING,"끝내다"],["consider",ING,"고려하다"],["deny",ING,"부인하다"],["practice",ING,"연습하다"]]},
{t:"5형식 동사 뒤 모양", tip:"KFC 만들다(keep, find, consider, make) → 형용사. 수동태 be asked to do도 단골", c:[["require",OTO,"요구하다"],["invite",OTO,"요청하다, 초대하다"],["remind",OTO,"상기시키다"],["expect",OTO,"기대하다"],["enable",OTO,"가능하게 하다"],["encourage",OTO,"권장하다"],["permit",OTO,"허락하다"],["advise",OTO,"조언하다"],["ask",OTO,"부탁하다"],["allow",OTO,"허용하다"],["keep",OAJ,"유지하다"],["find",OAJ,"~라고 알게 되다"],["make",OAJ,"~하게 만들다"]]},
{t:"to 뒤에 -ing일까, 동사원형일까", tip:"전치사 to를 쓰는 표현만 외우면 나머지는 동사원형", c:[["look forward to",VI,"~을 고대하다"],["be committed to",VI,"~에 헌신하다"],["be dedicated to",VI,"~에 전념하다"],["be devoted to",VI,"~에 전념하다"],["contribute to",VI,"~에 기여하다"],["object to",VI,"~에 반대하다"],["be used to",VI,"~에 익숙하다"],["used to",VR,"~하곤 했다"],["be able to",VR,"~할 수 있다"],["be willing to",VR,"기꺼이 ~하다"],["be likely to",VR,"~할 것 같다"],["be required to",VR,"~해야 한다"],["in order to",VR,"~하기 위해"],["so as to",VR,"~하기 위해"]]},
{t:"통째로 외우는 분사 형용사", tip:"능동·수동 공식이 안 통하는 것들. missing luggage가 대표", c:[["leading","선도하는"],["existing","기존의"],["lasting","지속되는"],["promising","유망한"],["demanding","요구가 많은, 힘든"],["missing","분실된"],["emerging","떠오르는"],["upcoming","다가오는"],["rewarding","보람 있는"],["detailed","상세한"],["written","서면으로 된"],["designated","지정된"],["skilled","숙련된"],["distinguished","저명한"],["renowned","저명한"],["accomplished","기량이 뛰어난"],["damaged","손상된"],["customized","맞춤 제작된"]]}],
q:[
["The company hopes ____ its market share in Asia.",["to expand","expanding","expand","expansion"],"hope + to부정사.","그 회사는 아시아에서 시장 점유율을 넓히기를 바란다."],
["Ms. Novak suggested ____ the meeting to Thursday.",["moving","to move","move","moved"],"suggest + 동명사.","노박 씨는 회의를 목요일로 옮기자고 제안했다."],
["Mr. Adler is considering ____ a second store.",["opening","to open","open","opened"],"consider + 동명사.","애들러 씨는 두 번째 매장을 여는 것을 고려하고 있다."],
["The program allows employees ____ from home twice a week.",["to work","working","work","worked"],"allow + 목적어 + to부정사.","그 제도 덕분에 직원들은 일주일에 두 번 재택근무를 할 수 있다."],
["Visitors are reminded ____ their phones before the performance.",["to silence","silencing","silence","silenced"],"remind + 목적어 + to do의 수동태 → be reminded to do.","관람객은 공연 전에 휴대폰을 무음으로 해 달라는 안내를 받는다."],
["____ attract younger customers, the café added free Wi-Fi.",["In order to","So that","Because of","As a result"],"뒤가 동사원형 attract → in order to.","젊은 고객을 끌기 위해 카페는 무료 와이파이를 추가했다."],
["It is important ____ the safety checklist before starting the machine.",["to review","reviewed","reviews","review"],"가주어 It ~ 진주어 to부정사.","기계를 켜기 전에 안전 점검표를 검토하는 것이 중요하다."],
["We look forward to ____ with your team next spring.",["working","work","worked","be worked"],"look forward to의 to는 전치사 → -ing.","내년 봄에 귀 팀과 함께 일하기를 고대합니다."],
["After ____ the contract, Mr. Ellis sent it to the legal team.",["signing","signed","sign","signature"],"전치사 뒤 + 뒤에 목적어 the contract → 동명사. 명사 signature는 목적어를 못 가진다.","계약서에 서명한 뒤 엘리스 씨는 그것을 법무팀에 보냈다."],
["The city has made every effort ____ traffic downtown.",["to reduce","reducing","reduced","reduce"],"effort + to부정사: ~하려는 노력.","시는 시내 교통량을 줄이려고 온갖 노력을 했다."],
["By ____ reviewing customer feedback, the firm improved its service.",["carefully","careful","care","caring"],"동명사 reviewing을 꾸미는 것은 부사.","고객 의견을 꼼꼼히 검토해서 회사는 서비스를 개선했다."],
["The ____ proposal will be discussed at tomorrow's meeting.",["revised","revising","revise","revision"],"제안서는 '수정된' 것 → p.p.","수정된 제안서는 내일 회의에서 논의될 것이다."],
["Anyone ____ in the workshop should contact Ms. Hall.",["participating","participated","participates","participation"],"participate는 자동사 → 항상 -ing. 진짜 동사는 should contact.","워크숍에 참가하는 사람은 홀 씨에게 연락해야 한다."],
["The report ____ the sales results is on your desk.",["summarizing","summarized","summarizes","summary"],"뒤에 명사(목적어)가 있음 → -ing. 진짜 동사는 is.","매출 결과를 요약한 보고서가 책상 위에 있다."],
["The photographs ____ in the lobby were taken by a local artist.",["displayed","displaying","display","displays"],"뒤가 전치사구 → p.p. 사진은 '전시된' 것.","로비에 전시된 사진들은 지역 예술가가 찍은 것이다."],
["The audience found the lecture ____.",["fascinating","fascinated","fascinate","fascination"],"목적격 보어는 목적어(lecture)를 본다. 사물 → -ing.","청중은 그 강연이 매우 흥미롭다고 느꼈다."],
["Shareholders were ____ with the annual results.",["disappointed","disappointing","disappoint","disappointment"],"사람이 감정을 느낌 → p.p.","주주들은 연간 실적에 실망했다."],
["The airline will help passengers locate ____ luggage.",["missing","missed","miss","misses"],"missing(분실된)은 굳어진 형용사.","항공사는 승객이 분실된 수하물을 찾도록 도울 것이다."],
["Please park only in the ____ area.",["designated","designating","designate","designation"],"designated area: 지정된 구역.","지정된 구역에만 주차해 주세요."],
["The ____ demand for electric cars has surprised analysts.",["growing","grew","grow","growth"],"grow는 자동사 → -ing. growing demand: 증가하는 수요.","전기차에 대한 증가하는 수요가 분석가들을 놀라게 했다."]
]},
{
id:"lec8", title:"분사구문 · 비교 구문", sum:"뒤에 명사면 -ing, 전치사구면 p.p. / than이면 비교급",
notes:[
["분사구문 만드는 법", ["부사절에서 ① 접속사 생략(뜻을 분명히 하려고 남겨 두기도 한다) ② 주절과 같은 주어 생략 ③ 동사원형 + -ing", "being은 생략 가능 → p.p.로 시작", "Because it was built in 1952, → <b>Built</b> in 1952,"]],
["분사구문 문제 푸는 법", ["방법 1: 주절의 주어가 하면 <b>-ing</b>, 당하면 <b>p.p.</b>", "방법 2: 빈칸 뒤에 명사가 있으면 <b>-ing</b>, 전치사구나 부사면 <b>p.p.</b>", "자동사(arrive 등)는 항상 -ing", "when, while 뒤에 주어 없이 빈칸이 있으면 분사구문"]],
["원급", ["as + <b>형용사/부사 원급</b> + as. as ~ as를 지우고 자리를 본다: 보어면 형용사, 동사를 꾸미면 부사", "as many + 복수명사 + as / as much + 불가산명사 + as"]],
["비교급", ["-er / more ~ than", "the + 비교급, the + 비교급: ~할수록 더 ~하다", "<b>of the two</b> + the 비교급: 둘 중 더 ~한"]],
["최상급", ["the / 소유격 + 최상급", "<b>one of the + 최상급 + 복수명사</b>", "3음절 이상과 -ly 부사는 more, most를 붙인다"]]],
trap:"비교급 앞 빈칸에는 very를 쓸 수 없어요. much, even, still, far, a lot이 정답입니다.",
mem:[
{t:"접속사 + 분사 관용 표현", tip:"as p.p. = ~된 대로 / unless otherwise p.p. = 달리 ~되지 않으면", c:[["as planned","계획대로"],["as scheduled","예정대로"],["as expected","예상대로"],["as requested","요청받은 대로"],["as discussed","논의된 대로"],["as directed","지시받은 대로"],["as indicated","표시된 대로"],["unless otherwise noted","달리 언급되지 않으면"],["unless otherwise stated","달리 언급되지 않으면"],["unless otherwise mentioned","달리 언급되지 않으면"],["unless otherwise instructed","달리 지시받지 않으면"],["unless otherwise agreed","달리 합의되지 않으면"],["while on duty","근무 중에"]]},
{t:"무엇을 강조하는 부사일까", tip:"비교급 강조: much, even, still, far, a lot", c:[["much","비교급 강조","훨씬"],["even","비교급 강조","훨씬"],["still","비교급 강조","훨씬"],["far","비교급 강조","훨씬"],["a lot","비교급 강조","훨씬"],["by far","최상급 강조","단연코"],["just (as ~ as)","원급 비교 강조","꼭 그만큼"],["nearly / almost (as ~ as)","원급 비교 강조","거의 그만큼"]]},
{t:"불규칙 비교급 · 최상급", tip:"소리 내어 세 번씩", c:[["good","better – best"],["well","better – best"],["bad","worse – worst"],["many / much","more – most"],["little","less – least"]]},
{t:"단서를 보고 고르기", tip:"빈칸 주변의 단어 하나가 답을 정한다", c:[["___ than","비교급"],["as ___ as","원급"],["one of the ___ + 복수명사","최상급"],["of the two, the ___","비교급","둘 중 더 ~한"],["The more ~, the ___","비교급","~할수록 더 ~한"],["by far the ___","최상급"],["much ___","비교급"]]}],
q:[
["____ the new software, employees completed their tasks faster.",["Using","Used","Use","Usage"],"뒤에 명사(목적어) → -ing. 직원들이 '사용하는' 것.","새 소프트웨어를 사용해서 직원들은 일을 더 빨리 끝냈다."],
["____ in 1952, the theater is one of the oldest in the city.",["Built","Building","Build","To build"],"극장은 '지어진' 것 + 뒤가 전치사구 → p.p.","1952년에 지어진 그 극장은 시에서 가장 오래된 극장 중 하나다."],
["When ____ the equipment, workers must wear gloves.",["operating","operated","operate","operation"],"when + 분사구문. 뒤에 목적어 → -ing.","장비를 작동할 때 작업자는 장갑을 껴야 한다."],
["Unless otherwise ____, all meetings are held in Room 4.",["noted","noting","note","notes"],"unless otherwise noted: 달리 언급되지 않으면.","달리 언급되지 않으면 모든 회의는 4호실에서 열린다."],
["As ____, the shipment arrived on Tuesday.",["scheduled","scheduling","schedule","schedules"],"as scheduled: 예정대로.","예정대로 배송품은 화요일에 도착했다."],
["While ____ duty, guards may not use personal phones.",["on","in","at","for"],"while on duty: 근무 중에.","근무 중에 경비원은 개인 휴대폰을 사용할 수 없다."],
["____ by the positive reviews, the author began writing a second book.",["Encouraged","Encouraging","Encourage","Encouragement"],"작가가 용기를 '얻은' 것 + 뒤가 by 전치사구 → p.p.","긍정적인 평가에 용기를 얻어 작가는 두 번째 책을 쓰기 시작했다."],
["____ at the station early, Ms. Lee had time to call her client.",["Arriving","Arrived","Arrive","Arrival"],"arrive는 자동사 → 뒤가 전치사구여도 -ing.","역에 일찍 도착해서 이 씨는 고객에게 전화할 시간이 있었다."],
["The new model is as ____ as the previous one.",["reliable","reliably","reliability","rely"],"as ~ as를 지우면 is의 보어 자리 → 형용사 원급.","새 모델은 이전 모델만큼 믿을 만하다."],
["The backup system runs as ____ as the main one.",["smoothly","smooth","smoothness","smoother"],"동사 runs를 꾸미는 부사 원급.","예비 시스템은 주 시스템만큼 원활하게 작동한다."],
["This printer is ____ than the one we used before.",["quieter","quiet","quietest","quietly"],"than → 비교급.","이 프린터는 전에 쓰던 것보다 조용하다."],
["The second proposal is ____ more detailed than the first.",["much","very","so","too"],"비교급 강조 부사는 much, even, still, far, a lot.","두 번째 제안서가 첫 번째보다 훨씬 더 상세하다."],
["Of the two candidates, Ms. Reed is the ____ experienced.",["more","most","much","very"],"of the two → the + 비교급.","두 후보 중 리드 씨가 더 경험이 많다."],
["The more carefully you plan, the ____ mistakes you will make.",["fewer","few","fewest","less"],"the 비교급, the 비교급. mistakes는 가산 복수 → fewer.","신중하게 계획할수록 실수를 더 적게 한다."],
["Kingsley Tower is by far the ____ building in the region.",["tallest","taller","tall","tallness"],"by far the + 최상급.","킹즐리 타워는 그 지역에서 단연 가장 높은 건물이다."],
["Mr. Hayes is one of the most respected ____ in the industry.",["engineers","engineer","engineering","engineered"],"one of the + 최상급 + 복수명사.","헤이스 씨는 업계에서 가장 존경받는 엔지니어 중 한 명이다."],
["The team collected as much ____ as possible before the launch.",["information","report","reports","informations"],"as much + 불가산명사 + as. information에는 -s가 붙지 않는다.","팀은 출시 전에 가능한 한 많은 정보를 모았다."],
["This is the company's ____ successful product to date.",["most","more","very","much"],"소유격 + 최상급. to date(지금까지)가 힌트.","이것은 지금까지 그 회사의 가장 성공적인 제품이다."]
]}
];
// 정답이 늘 첫 번째가 되지 않게, 문장마다 정해진 자리로 옮겨요 (열 때마다 바뀌지 않아요)
const spot = s => { let h = 7; for (const c of s) h = (h * 31 + c.charCodeAt(0)) >>> 0; return (h >>> 5) % 4; };
all.forEach((g, n) => {
  g.lec = n + 1; g.tag = "총정리 " + g.lec + "강";
  g.q = g.q.map(([text, [good, ...bad], exp, ko]) => { const k = spot(text), o = [...bad]; o.splice(k, 0, good); return [text, o, k, exp + " 해석: " + ko]; });
});
return all;
})();
GRAMMAR.push(...LECTURE);
