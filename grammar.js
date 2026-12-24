// 토익 문법 데이터: 핵심 정리 + Part 5 스타일 문제
// q: [문장(____ 빈칸), 보기 4개, 정답 번호(0~3), 해설]
const GRAMMAR = [
{
id:"structure", title:"문장의 5형식과 동사 자리", tag:"기초",
points:[
"모든 문장에는 <b>동사가 딱 하나</b> (접속사가 있으면 접속사 개수 + 1개).",
"1형식 S+V / 2형식 S+V+C(보어) / 3형식 S+V+O / 4형식 S+V+IO+DO / 5형식 S+V+O+OC",
"2형식 동사(be, become, remain, seem) 뒤에는 <b>형용사</b> 보어가 온다.",
"5형식 동사(make, keep, find, consider) + 목적어 + <b>형용사</b>"
],
formula:"동사 자리 → 시제·수·태가 있는 동사만 가능 (to부정사, -ing 단독 ✕)",
trap:"remain, stay, become 뒤 부사(-ly)는 오답! → remain <b>stable</b> (○) / remain stably (✕)",
ex:[["The new policy will keep our data secure.","새 정책은 우리 데이터를 안전하게 유지할 것이다. (5형식: keep + O + 형용사)"],["Sales remained steady throughout the year.","매출은 일 년 내내 꾸준했다. (2형식: remain + 형용사)"]],
q:[
["The manager ____ all reports before they are sent to clients.",["review","reviews","reviewing","to review"],1,"주어 The manager(3인칭 단수) 뒤 동사 자리 → reviews. -ing, to부정사는 동사 자리에 올 수 없다."],
["Prices have remained ____ since last spring.",["stable","stably","stability","stabilize"],0,"remain은 2형식 동사 → 보어 자리에 형용사 stable."],
["Customers found the new layout of the store ____.",["confuse","confusion","confusing","confusingly"],2,"find + 목적어 + 형용사(목적격 보어). 레이아웃이 '혼란을 주는' 것이므로 confusing."],
["Ms. Grant ____ the team about the change yesterday.",["inform","informed","informing","to inform"],1,"yesterday → 과거 시제 동사 자리 informed."]
]},
{
id:"pos", title:"품사 자리 (명사·형용사·부사)", tag:"기초",
points:[
"<b>명사</b> 자리: 관사(a/the)·소유격(his, our) 뒤, 전치사 뒤, 주어·목적어 자리",
"<b>형용사</b> 자리: 명사 앞(the <u>new</u> system), be동사 뒤 보어",
"<b>부사</b> 자리: 동사 앞뒤, 형용사 앞, be + ___ + p.p./-ing 사이, 문장 맨 앞",
"자주 나오는 어미: -tion/-ment/-ness(명), -ive/-ous/-able/-al(형), -ly(부)"
],
formula:"관사 + (부사) + 형용사 + 명사 → 'the ____ designed brochure' = 부사 자리!",
trap:"friendly, lovely, timely, costly 는 -ly로 끝나지만 <b>형용사</b>!",
ex:[["The proposal was carefully reviewed by the board.","제안서는 이사회에 의해 신중하게 검토되었다. (be + 부사 + p.p.)"],["We appreciate your prompt response.","신속한 답변에 감사드립니다. (소유격 + 형용사 + 명사)"]],
q:[
["Please read the ____ carefully before signing the contract.",["instruct","instructive","instructions","instructed"],2,"관사 the 뒤 명사 자리 → instructions(설명서)."],
["The workshop was ____ informative for new employees.",["extreme","extremely","extremity","more extreme"],1,"형용사 informative를 꾸미는 부사 자리 → extremely."],
["Mr. Ito gave a ____ presentation on market trends.",["persuade","persuasion","persuasive","persuasively"],2,"관사 a와 명사 presentation 사이 → 형용사 persuasive."],
["Our technicians respond ____ to all service requests.",["prompt","promptly","promptness","prompted"],1,"자동사 respond 뒤에서 동사를 꾸미는 부사 → promptly."],
["Thank you for your ____ in this matter.",["cooperate","cooperative","cooperation","cooperatively"],2,"소유격 your 뒤 명사 자리 → cooperation."]
]},
{
id:"tense", title:"동사의 시제", tag:"기초",
points:[
"<b>현재</b>: 반복·습관·일정 (every day, usually, always)",
"<b>과거</b>: yesterday, last ~, ~ ago, in 2020",
"<b>미래</b>: tomorrow, next ~, soon, upcoming",
"<b>현재완료</b>(have p.p.): since + 과거시점, for + 기간, recently, so far, over the past ~",
"<b>과거완료</b>(had p.p.): 과거보다 더 이전 / by the time + 과거",
"<b>미래완료</b>(will have p.p.): by the time + 현재, by next ~"
],
formula:"시간·조건 부사절(when, if, before, after, as soon as)에서는 미래 대신 <b>현재 시제</b>!",
trap:"When the shipment <b>arrives</b>, we will call you. (will arrive ✕)",
ex:[["Sales have increased steadily since the new manager arrived.","새 관리자가 온 이후로 매출이 꾸준히 증가했다. (since + 현재완료)"],["By the time we arrived, the meeting had already started.","우리가 도착했을 때 회의는 이미 시작되었다. (과거완료)"]],
q:[
["Ms. Chen ____ for the company for over ten years.",["works","worked","has worked","will work"],2,"for over ten years(기간) → 과거부터 지금까지 계속 = 현재완료 has worked."],
["The new branch ____ next month in Busan.",["opened","has opened","will open","opening"],2,"next month → 미래 시제 will open."],
["Please call me as soon as the package ____.",["arrives","will arrive","arrived","arriving"],0,"as soon as(시간 부사절)에서는 미래 대신 현재 시제 → arrives."],
["By the end of this year, we ____ 500 new stores.",["open","opened","have opened","will have opened"],3,"By the end of this year(미래 시점까지 완료) → 미래완료 will have opened."],
["The client ____ the contract last Friday.",["signs","signed","has signed","will sign"],1,"last Friday → 과거 시제 signed. (현재완료는 명확한 과거 시점과 함께 못 씀)"]
]},
{
id:"agreement", title:"수 일치", tag:"기초",
points:[
"주어가 단수면 동사도 단수(-s), 복수면 복수.",
"주어와 동사 사이 수식어(전치사구, 관계사절)는 <b>괄호 치고</b> 무시!",
"each, every, one of + 복수명사 → <b>단수</b> 동사",
"a number of + 복수명사 → 복수 / the number of + 복수명사 → <b>단수</b>",
"불가산명사(information, equipment, furniture) → 단수 동사"
],
formula:"The list (of new employees) <b>is</b> posted. → 진짜 주어는 list!",
trap:"the number of applicants <b>has</b> increased (have ✕)",
ex:[["Each employee is required to attend the training.","각 직원은 교육에 참석해야 한다. (each → 단수)"],["The results of the survey are available online.","설문 결과는 온라인에서 볼 수 있다. (주어 results → 복수)"]],
q:[
["The list of approved vendors ____ updated every month.",["is","are","be","being"],0,"주어는 The list(단수), of approved vendors는 수식어 → is."],
["A number of employees ____ volunteered for the event.",["has","have","having","to have"],1,"a number of + 복수명사 = '많은' → 복수 동사 have."],
["Every room in the hotel ____ free wireless Internet.",["offer","offers","offering","are offering"],1,"every + 단수명사 → 단수 동사 offers."],
["The new equipment ____ much faster than the old machines.",["operate","operates","are operating","have operated"],1,"equipment는 불가산명사 → 단수 동사 operates."]
]},
{
id:"voice", title:"능동태와 수동태", tag:"800",
points:[
"수동태 = be + p.p. (주어가 동작을 '당하는' 경우)",
"빈칸 뒤에 <b>목적어가 있으면 능동</b>, <b>없으면 수동</b> (3형식 기준)",
"4형식 수동태: be given/offered/sent + 목적어 남음 → 'be offered a job'",
"5형식 수동태: be asked/required/expected <b>to do</b>",
"자동사(arrive, occur, rise, happen)는 수동태 불가!"
],
formula:"빈칸 뒤 명사 있음 → 능동 / 빈칸 뒤 바로 전치사·부사·마침표 → 수동",
trap:"The meeting <b>was held</b> in Room B. (held ✕ — 회의는 '개최되는' 것)",
ex:[["All employees are required to wear safety helmets.","모든 직원은 안전모를 착용해야 한다. (be required to do)"],["The package was delivered to the wrong address.","소포가 잘못된 주소로 배달되었다."]],
q:[
["The annual report ____ to all shareholders next week.",["will send","will be sent","sending","has sent"],1,"보고서는 '보내지는' 것, 빈칸 뒤 목적어 없음 → 수동태 will be sent."],
["Mr. Park ____ the budget proposal yesterday.",["approved","was approved","is approved","approving"],0,"빈칸 뒤에 목적어(the budget proposal) → 능동태 approved."],
["Visitors are ____ to sign in at the front desk.",["require","requiring","required","requirement"],2,"5형식 수동태 be required to do → required."],
["The accident ____ at around 3 P.M. on Highway 7.",["occurred","was occurred","is occurred","has been occurred"],0,"occur는 자동사 → 수동태 불가. occurred."]
]},
{
id:"verbal", title:"to부정사와 동명사", tag:"800",
points:[
"<b>to부정사</b>를 목적어로: want, plan, hope, decide, agree, offer, refuse, expect, aim",
"<b>동명사</b>를 목적어로: enjoy, consider, avoid, suggest, finish, postpone, recommend, mind",
"to부정사 목적(~하기 위해): in order to do = so as to do",
"전치사 to + <b>-ing</b>: look forward to -ing, be committed to -ing, be dedicated to -ing, contribute to -ing",
"명사 + to do: ability/plan/effort/opportunity to do"
],
formula:"전치사 뒤 → 동명사 (명사 목적어 있으면 -ing, 없으면 명사)",
trap:"We look forward to <b>working</b> with you. (to work ✕)",
ex:[["The company decided to expand its operations overseas.","회사는 해외로 사업을 확장하기로 결정했다. (decide + to do)"],["We are committed to providing excellent service.","우리는 훌륭한 서비스를 제공하는 데 전념한다. (전치사 to + -ing)"]],
q:[
["The firm plans ____ two new factories next year.",["build","to build","building","built"],1,"plan은 to부정사를 목적어로 → to build."],
["Please consider ____ our premium membership.",["join","to join","joining","joined"],2,"consider는 동명사를 목적어로 → joining."],
["We look forward to ____ you at the conference.",["see","seeing","be seen","have seen"],1,"look forward to의 to는 전치사 → 동명사 seeing."],
["____ improve customer satisfaction, the store extended its return period.",["In order to","Because","So that","Due to"],0,"뒤에 동사원형 improve → In order to(~하기 위해)."],
["The manager suggested ____ the meeting until Friday.",["postpone","to postpone","postponing","postponed"],2,"suggest는 동명사를 목적어로 → postponing."]
]},
{
id:"participle", title:"분사 (-ing vs -ed)", tag:"800",
points:[
"분사는 형용사 역할: 명사를 앞이나 뒤에서 꾸민다.",
"<b>-ing(현재분사)</b>: 능동·진행 '~하는' → a growing company",
"<b>-ed(과거분사)</b>: 수동·완료 '~된' → the attached file",
"감정동사: 사람이 느끼면 -ed (interested, satisfied), 감정을 주면 -ing (interesting)",
"분사구문: <b>When</b> using the machine, ~ / <b>Once</b> approved, ~"
],
formula:"꾸밈 받는 명사가 행동하면 -ing, 당하면 -ed",
trap:"the <b>enclosed</b> brochure (동봉된), the <b>remaining</b> items (남아 있는), <b>experienced</b> staff (경험 많은)",
ex:[["Please review the attached document before the meeting.","회의 전에 첨부된 문서를 검토해 주세요."],["Customers interested in the offer should call us.","제안에 관심 있는 고객은 저희에게 전화해 주세요."]],
q:[
["Please fill out the ____ form and return it to the front desk.",["enclose","enclosing","enclosed","encloses"],2,"양식은 '동봉된' 것 → 수동 enclosed."],
["The company hired an ____ accountant to manage its finances.",["experience","experiencing","experienced","experiences"],2,"experienced = 경험 많은 (관용적 형용사)."],
["Employees ____ in the training program must register by Monday.",["interest","interesting","interested","interests"],2,"직원들이 관심을 '느끼는' 것 → interested."],
["When ____ the equipment, always wear protective gloves.",["use","using","used","uses"],1,"분사구문, 주절의 주어(you)가 장비를 '사용하는' 능동 → using."]
]},
{
id:"pronoun", title:"대명사", tag:"800",
points:[
"주격(I, he, they) / 소유격(my, his, their) + 명사 / 목적격(me, him, them)",
"소유대명사(mine, his, theirs) = 소유격 + 명사",
"재귀대명사(-self): 주어=목적어일 때, 또는 강조. <b>by oneself</b> = 혼자서",
"those who ~ : ~하는 사람들 / anyone who ~",
"one(앞의 셀 수 있는 명사 대신) / another(또 하나) / the other(나머지 하나) / others(다른 것들)"
],
formula:"빈칸 뒤 명사 → 소유격 / 동사 뒤·전치사 뒤 → 목적격 / 문장 끝 강조 → 재귀",
trap:"Ms. Lee completed the report <b>herself</b>. (강조 = 직접)",
ex:[["Those who wish to attend should register by Friday.","참석을 원하는 사람들은 금요일까지 등록해야 한다."],["Mr. Kim prefers to handle client calls himself.","김 씨는 고객 전화를 직접 처리하는 것을 선호한다."]],
q:[
["Ms. Rivera presented ____ findings at the board meeting.",["she","her","hers","herself"],1,"빈칸 뒤 명사 findings → 소유격 her."],
["Mr. Shah prefers to organize the files ____.",["he","his","him","himself"],3,"문장 끝에서 '직접' 강조 → 재귀대명사 himself."],
["____ who purchase two items will receive a free gift.",["Those","They","Them","Whoever"],0,"those who ~ = ~하는 사람들."],
["Our printer is broken, so we borrowed ____ from the marketing team.",["they","theirs","their","themselves"],1,"their printer를 대신하는 소유대명사 → theirs."]
]},
{
id:"conj", title:"전치사 vs 접속사", tag:"800",
points:[
"<b>전치사</b> + 명사(구) / <b>접속사</b> + 주어 + 동사(절)",
"이유: because(접) vs because of, due to, owing to(전)",
"양보: although, even though(접) vs despite, in spite of(전)",
"시간: while(접) vs during(전) / until(접·전) / by(전, ~까지 완료)",
"상관접속사: both A and B / either A or B / neither A nor B / not only A but also B"
],
formula:"빈칸 뒤에 동사가 있나? 있으면 접속사, 없으면 전치사!",
trap:"<b>Despite</b> the rain (명사) / <b>Although</b> it rained (절)",
ex:[["Despite the bad weather, the event was a great success.","악천후에도 불구하고 행사는 대성공이었다."],["The flight was delayed because the crew arrived late.","승무원이 늦게 도착해서 비행기가 지연되었다."]],
q:[
["____ the heavy traffic, Mr. Brown arrived on time.",["Although","Despite","Because","Even though"],1,"뒤에 명사구(the heavy traffic)만 있음 → 전치사 Despite."],
["The store will be closed ____ the renovation is complete.",["during","until","by","despite"],1,"뒤에 절(the renovation is complete) → 접속사 until."],
["Please turn off your phone ____ the presentation.",["while","during","when","as"],1,"뒤에 명사 the presentation → 전치사 during."],
["Applicants must submit ____ a résumé and a cover letter.",["either","both","neither","not only"],1,"A and B 짝 → both A and B."],
["The report must be submitted ____ Friday at noon.",["until","by","since","within"],1,"제출은 한 번에 완료되는 동작 → by(~까지). until은 '계속' 상태."]
]},
{
id:"relative", title:"관계사", tag:"900",
points:[
"사람 선행사: who(주격), whom(목적격), whose(소유격 + 명사)",
"사물 선행사: which(주격·목적격), whose + 명사",
"that = who/which 대신 가능 (단, 콤마 뒤·전치사 뒤 ✕)",
"<b>what</b> = the thing which (선행사 없음!)",
"관계부사: where(장소), when(시간), why(이유) + <b>완전한</b> 문장"
],
formula:"관계대명사 뒤 → 불완전한 문장 / 관계부사 뒤 → 완전한 문장",
trap:"whose 뒤에는 <b>관사 없는 명사</b>: the client <b>whose</b> order was delayed",
ex:[["We need someone who can speak both English and Spanish.","우리는 영어와 스페인어를 모두 할 수 있는 사람이 필요하다."],["The hotel where we stayed was near the airport.","우리가 묵었던 호텔은 공항 근처였다."]],
q:[
["Employees ____ wish to take vacation must notify their supervisor.",["who","which","whose","whom"],0,"선행사 Employees(사람), 뒤에 주어가 없음 → 주격 who."],
["We contacted the client ____ order had been delayed.",["who","whom","whose","which"],2,"뒤에 관사 없는 명사 order → 소유격 whose."],
["The conference center, ____ opened last year, can hold 2,000 people.",["that","which","what","where"],1,"콤마 뒤 사물 선행사, 뒤에 주어 없음 → which. (콤마 뒤 that ✕)"],
["____ the customers want most is faster delivery.",["That","Which","What","Whose"],2,"선행사 없이 '~하는 것' → What."],
["This is the office ____ Mr. Kim worked for twenty years.",["which","where","what","who"],1,"뒤 문장이 완전(Mr. Kim worked for twenty years) → 관계부사 where."]
]},
{
id:"noun-clause", title:"명사절 접속사", tag:"900",
points:[
"<b>that</b>: ~라는 것 (확정된 사실) → 뒤 완전한 문장",
"<b>whether / if</b>: ~인지 아닌지 (불확실) → whether는 주어·전치사 뒤 모두 가능, if는 목적어만",
"<b>의문사</b>(who, what, when, where, how): 간접의문문 어순 = 의문사 + 주어 + 동사",
"whether A or B / whether or not"
],
formula:"'~인지'로 해석되면 whether, '~라는 것'이면 that",
trap:"Please let me know <b>whether</b> you can attend. / 전치사 뒤 that ✕ → about <b>whether</b>",
ex:[["The manager confirmed that the shipment had arrived.","관리자는 배송품이 도착했다는 것을 확인해 주었다."],["We haven't decided whether we will renew the contract.","우리는 계약을 갱신할지 아직 결정하지 않았다."]],
q:[
["Please let us know ____ you will attend the banquet.",["that","whether","what","which"],1,"'참석할지 (아닌지)' → whether."],
["The survey shows ____ most customers prefer online shopping.",["that","what","whether","which"],0,"'~라는 것'(사실), 뒤 완전한 문장 → that."],
["The committee discussed ____ the event should be held outdoors.",["whether","that","what","if or"],0,"'~할지 말지' 논의 → whether."],
["Ms. Ford asked ____ the report would be ready.",["when","what","that","which"],0,"'언제 준비될지' → 의문사 when + 주어 + 동사."]
]},
{
id:"compare", title:"비교급과 최상급", tag:"900",
points:[
"원급: as + 원급 + as (~만큼)",
"비교급: -er / more ~ + <b>than</b> ; 강조는 much, even, far, still, a lot (very ✕)",
"최상급: the -est / the most ~ + in/of/among, 또는 + ever",
"the 비교급, the 비교급: ~할수록 더 ~하다",
"비교 표현: superior/inferior <b>to</b>, prefer A to B, the same as"
],
formula:"than 보이면 비교급, 'the + ___ + in/of/ever'면 최상급",
trap:"<b>much</b> better (○) / very better (✕)",
ex:[["This model is much lighter than the previous one.","이 모델은 이전 모델보다 훨씬 가볍다."],["It was the most successful product launch in our history.","그것은 우리 역사상 가장 성공적인 제품 출시였다."]],
q:[
["The new printer is ____ than the old one.",["fast","faster","fastest","more fast"],1,"than → 비교급 faster."],
["This is the ____ hotel in the city.",["luxurious","more luxurious","most luxurious","luxuriously"],2,"the + ___ + in the city → 최상급 most luxurious."],
["Online sales were ____ higher this year than last year.",["very","much","most","so"],1,"비교급 강조 → much. very는 비교급 강조 불가."],
["The earlier you register, the ____ the fee will be.",["low","lower","lowest","more low"],1,"the 비교급, the 비교급 → lower."]
]},
{
id:"subjunctive", title:"가정법과 도치", tag:"900",
points:[
"가정법 과거: If + S + 과거동사, S + would + 동사원형 (현재 사실 반대)",
"가정법 과거완료: If + S + had p.p., S + would have p.p. (과거 사실 반대)",
"<b>If 생략 도치</b>: Had + S + p.p. ~ / Should + S + 동사원형 ~ (미래 가정)",
"<b>요구·제안·주장 + that S (should) 동사원형</b>: suggest, recommend, request, require, insist, It is imperative/essential that",
"부정어 도치: Never/Rarely/Not only + 조동사 + S"
],
formula:"Should you have any questions, please contact us. = If you should have…",
trap:"The manager requested that the report <b>be</b> revised. (is/was ✕)",
ex:[["Should you need assistance, please call extension 204.","도움이 필요하시면 내선 204로 전화 주세요. (If 생략 도치)"],["It is essential that every employee attend the meeting.","모든 직원이 회의에 참석하는 것이 필수적이다. (동사원형 attend)"]],
q:[
["____ you have any questions, please contact customer service.",["If","Should","Had","Were"],1,"Should + S + 동사원형 = If S should ~ (도치). 뒤 have가 동사원형이므로 Should."],
["The director insisted that the contract ____ reviewed by a lawyer.",["is","was","be","being"],2,"insist that S (should) 동사원형 → be."],
["If we had left earlier, we ____ the train.",["will catch","would catch","would have caught","caught"],2,"If + had p.p. (가정법 과거완료) → would have p.p."],
["It is imperative that all staff ____ the new safety guidelines.",["follow","follows","followed","following"],0,"It is imperative that S (should) 동사원형 → follow."],
["Rarely ____ such a large order from a single client.",["we receive","do we receive","we do receive","receiving"],1,"부정어 Rarely가 문장 앞 → 도치: do + S + 동사원형."]
]}
];
