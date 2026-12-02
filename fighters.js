'use strict';
// The actions below are fan-made combat adaptations, not moves from the original games.
const ROSTER={}, MOVES={};
function fighter(id,name,en,series,origin,color,hp,speed,base,skills,desc){
 ROSTER[id]={name,en,series,origin,color,hp,speed,skills:skills.map(s=>s[0]),details:skills.map(s=>s[1]),desc};
 MOVES[id]={a:base,q:skills[0][2],e:skills[1][2],r:skills[2][2]};
}
const hit=(d,r,k=220,o={})=>({type:'hit',d,r,k,...o});
const shot=(d,v,kind,o={})=>({type:'shot',d,v,kind,...o});
const seq=(...ops)=>ops;
const after=(t,op)=>({...op,t});
const buff=(key,value)=>({type:'buff',key,value});
const heal=d=>({type:'heal',d});
const move=(v,vy=0)=>({type:'move',v,vy});
const jump=vy=>({type:'jump',vy});
const area=(d,r,k=260,o={})=>hit(d,r,k,{all:true,height:110,...o});
const repeat=(n,step,op,start=0)=>Array.from({length:n},(_,i)=>after(start+i*step,op));
const aimed=(d,v,kind,opts={})=>({type:'aimed',d,v,kind,...opts});
const m=(cd,pose,...ops)=>({cd,pose,ops:ops.flat(Infinity)});
const s=(name,desc,move)=>[name,desc,move];
fighter('joe','격투가','Karate Joe','GBA / DS / Wii / 3DS','Karate Man','#e99a55',112,290,m(.33,.27,after(.07,hit(9,76,180,{effect:'punch'}))),[
 s('Hit 3!','세 박자에 맞춰 펀치, 마지막 타격은 크게 밀친다.',m(4.4,.86,repeat(2,.23,hit(6,90,65,{effect:'punch',stun:.27}),.11),after(.59,hit(13,102,380,{effect:'punch'})))),
 s('Punch, Kick!','배럴을 부순 뒤 튀어나온 폭탄을 발로 차서 날린다.',m(6.5,.82,after(.12,hit(8,80,110,{effect:'punch'})),after(.48,shot(21,720,'bomb',{r:15,gravity:260,vy:-100,blast:75})))),
 s('Punchy-punch, Ka-pow!','5연타 후 강력한 마무리 정권. 가까이 붙어야 모두 맞는다.',m(1,1.55,buff('buff',1.55),repeat(4,.21,hit(5,104,40,{stun:.29,effect:'punch'}),.15),after(1.15,hit(27,145,670,{up:320,effect:'punch'}))))
],'원작 화분 펀치, Hit 3, 배럴 발차기 및 콤보를 전투로 재해석.');
fighter('rally','랠리인','Paddler','DS','Rhythm Rally / Cosmic Rhythm Rally','#68bde3',90,310,m(.4,.31,after(.09,shot(7,720,'pingpong',{r:8}))),[
 s('빠른 랠리','짧은 간격으로 3개의 탁구공을 받아친다.',m(4,.75,repeat(3,.20,shot(7,900,'pingpong',{r:8}),.08))),
 s('리턴','1.4초 동안 정면의 날아오는 공격을 반사한다.',m(7,1.4,buff('reflect',1.4))),
 s('Cosmic Rally','속도가 점점 빨라지는 랠리. 마지막 공은 큰 넉백을 준다.',m(1,1.9,Array.from({length:6},(_,i)=>after(.1+i*.23,shot(i===5?18:6,620+i*115,'pingpong',{r:i===5?15:9,k:i===5?620:140})))) )
],'탁구의 랠리, 빠른 공, 되받아치기에 집중.');
fighter('dancer','스페이스 댄서','Space Dancer','GBA','Space Dance','#36cee0',96,335,m(.32,.28,after(.07,hit(8,80,180,{effect:'punch'}))),[
 s('Turn Right!','오른쪽으로 기울이는 포즈를 취하며 전방 돌진 타격.',m(4.5,.48,move(640),after(.15,hit(19,115,430,{effect:'punch'})))),
 s("Let's Sit Down!",'0.75초 스쿼트 자세로 피해를 피하고 낮게 전진한다.',m(6,.78,buff('invul',.75),move(350))),
 s('Pu-Pu-Pu-Punch!','박자에 맞춘 세 펀치. 마지막 공격만 큰 넉백.',m(1,1.18,repeat(2,.3,hit(10,120,65,{effect:'punch',stun:.33}),.13),after(.85,hit(27,140,580,{effect:'punch',up:270}))))
],'원작의 Turn Right / Sit Down / Punch 구호를 그대로 모티브로 사용.');
fighter('chorus','코러스맨','Chorus Kid','DS','Glee Club','#f1d768',95,265,m(.48,.38,after(.1,shot(7,510,'note'))),[
 s('삼중 합창','서로 다른 높이의 세 음파가 순서대로 발사된다.',m(4.5,1.05,after(.12,shot(7,500,'note',{vy:-45})),after(.4,shot(7,520,'note')),after(.68,shot(10,590,'note',{vy:45})))),
 s('입 다물기','노래를 멈추는 원작 동작을 방어로 응용. 반격 성공 시 적 스킬을 잠시 봉쇄.',m(7.5,.95,buff('counter',.9),buff('silenceCounter',.9))),
 s('SUPERB CHORUS','두 박자 간격으로 범위가 커지는 합창 충격파.',m(1,1.5,after(.22,area(10,145,100,{effect:'wave'})),after(.62,area(12,200,150,{effect:'wave'})),after(1.02,area(19,270,520,{effect:'wave'}))))
],'합창 타이밍과 입을 다무는 동작을 중심으로 구성.');
fighter('dj','DJ 옐로','DJ Yellow','DS','DJ School','#e7c53b',100,280,m(.43,.34,after(.1,shot(8,540,'disc'))),[
 s('Scratch-o!','스크래치 왕복 타격, 접근한 적을 밀어낸다.',m(4.8,.73,after(.13,area(8,120,90,{effect:'wave'})),after(.4,area(13,150,370,{effect:'wave'})))),
 s('Freeze!','경고 이후 정면 음파에 맞은 적을 0.9초 정지시킨다.',m(7.8,.68,after(.29,hit(7,160,60,{stun:.9,effect:'wave'})))),
 s('Break / Remix','빠른 스크래치와 음반 연속 투척의 피날레.',m(1,1.65,repeat(4,.29,shot(8,650,'disc',{returning:true,life:1.5}),.11),after(1.35,area(16,155,440,{effect:'wave'}))))
],'원작 Scratch와 Freeze의 대비를 공격과 정지기로 구현.');
fighter('samurai','떠돌이 사무라이','Wandering Samurai','GBA / Wii','Samurai Slice','#81ba9e',105,300,m(.47,.37,after(.13,hit(12,100,240,{effect:'slash'}))),[
 s('일도양단','짧게 돌진한 다음 앞의 적을 벤다.',m(4.7,.57,move(570),after(.18,hit(22,125,380,{effect:'slash'})))),
 s('발도 준비','1.1초 동안 다음 타격을 발도 반격으로 받아낸다.',m(7,1.1,buff('counter',1.1))),
 s('악령 퇴치','작은 연속 참격 후 크게 벤다. 첫 타격은 적을 끌어모은다.',m(1,1.45,after(.16,area(8,130,-80,{effect:'slash'})),repeat(2,.28,hit(8,155,100,{stun:.32,effect:'slash'}),.48),after(1.15,hit(27,180,620,{up:275,effect:'slash'}))))
],'악령을 베는 원작의 단발 및 큰 참격을 응용.');
fighter('ghost','하얀 귀신','Sneaky Spirit','GBA','Sneaky Spirits','#e3e8f5',85,315,m(.48,.36,after(.09,shot(8,480,'spirit',{vy:-18}))),[
 s('숨어라','2.4초 반투명 상태가 된다. 공격 시 즉시 풀리며 무적은 0.35초만.',m(6,.42,buff('cloak',2.4),buff('invul',.35))),
 s('유령 행렬','세 유령이 일정한 박자로 나타나 전진한다.',m(6.8,.94,repeat(3,.28,shot(8,440,'spirit',{r:15}),.13))),
 s('출몰','적의 위치에 경고를 표시하고 0.7초 뒤 귀신이 튀어나온다. 피할 수 있다.',m(1,1.1,{type:'haunt',d:36,r:85,delay:.7}))
],'원작의 유령 출몰 순서와 화살을 피하는 행동을 변형.');
fighter('wrestler','레슬러','Wrestler','Wii','Ringside','#e78baf',140,235,m(.54,.44,after(.16,hit(13,90,250,{effect:'punch'}))),[
 s('Flex!','근육을 과시해 3초간 피해를 35% 줄이고 가까운 적을 밀어낸다.',m(6,.8,buff('buff',3),after(.3,area(10,115,280,{effect:'wave'})))),
 s('Pose for the fans!','포즈 직후 플래시가 가까운 적을 밀치고 0.55초 경직시킨다.',m(7,.76,after(.3,area(14,160,320,{stun:.55,effect:'flash'})))),
 s('Wubba Dubba Dub!','세 차례 포즈와 스포트라이트. 마지막 포즈가 지면에 충격을 준다.',m(1,1.6,buff('buff',1.6),after(.2,area(9,125,110,{effect:'flash'})),after(.65,area(9,160,140,{effect:'flash'})),after(1.22,area(25,205,600,{up:330,effect:'slam'}))))
],'원작은 인터뷰와 포즈 게임이므로 포즈를 전투 효과로 각색.');
fighter('dog','견공 닌자','Dog Ninja','DS','Dog Ninja','#a8caec',102,315,m(.38,.32,after(.1,hit(10,93,220,{effect:'slash'}))),[
 s('쌍연속 베기','날아오는 채소를 베듯 두 번의 참격을 날린다.',m(4.6,.75,after(.1,hit(10,112,80,{effect:'slash',stun:.28})),after(.39,hit(14,120,370,{effect:'slash'})))),
 s('채소 반격','1.25초 동안 투사체를 베어 없앤다. 성공하면 검기 한 발 발사.',m(7,1.25,buff('cutProjectiles',1.25))),
 s('Slice Festival','도약하며 세 차례 넓은 참격과 마지막 검기.',m(1,1.2,jump(-380),repeat(3,.24,area(8,115,100,{effect:'slash'}),.1),after(.92,shot(20,820,'slash',{r:22,pierce:2}))))
],'원작의 날아오는 음식과 물체 베기, 연속 베기를 반영.');
fighter('stepswitch','스텝스위처','Stepswitcher','DS','Lockstep','#9b8fe5',98,305,m(.36,.29,after(.09,hit(9,77,165,{effect:'punch'}))),[
 s('Onbeat','정박에 두 차례 발구르기. 지상 적에게 더 강하다.',m(4.4,.87,repeat(2,.5,area(10,115,220,{groundOnly:true,effect:'slam'}),.12))),
 s('Offbeat','자신의 리듬 판정 기준을 반 박자 바꾸고 3초간 빠르게 이동한다.',m(6.4,.42,buff('offbeat',5),buff('haste',3))),
 s('Lockstep Switch','정박과 엇박이 교차하는 5회 충격파.',m(1,1.85,Array.from({length:5},(_,i)=>after(.1+i*.34,area(i===4?16:6,130+i*10,i===4?470:65,{effect:'wave'})))))
],'정박·엇박 전환을 실제 공격 타이밍 판정에 반영.');
fighter('spacekicker','스페이스 키커','Space Kicker','DS','Space Soccer','#b27bd7',99,310,m(.4,.34,after(.11,shot(8,610,'soccerball',{r:12,gravity:140,vy:-80}))),[
 s('High Kick','축구공을 위쪽으로 띄워 공중의 적을 노린다.',m(4,.6,after(.18,shot(16,480,'soccerball',{vy:-480,gravity:470,r:14,k:340})))),
 s('Keep It Up','공중으로 도약하며 근거리 적을 함께 띄운다.',m(6.5,.65,jump(-470),after(.13,area(14,95,180,{up:420,effect:'punch'})))),
 s('Space Soccer Rally','6개의 공이 높고 낮게 번갈아 날아간다.',m(1,1.65,Array.from({length:6},(_,i)=>after(.1+i*.24,shot(i===5?15:7,650,'soccerball',{vy:i%2?-260:-25,gravity:180,r:13,k:i===5?480:180})))))
],'리프팅과 하이킥의 공 궤적을 살린 원거리 전투.');
fighter('spacebatter','우주 타자','Space Batter','GBA','Spaceball','#7faed8',100,285,m(.5,.4,after(.12,hit(12,104,270,{effect:'punch'}))),[
 s('홈런','큰 준비 동작 뒤 야구공을 강하게 쳐낸다.',m(5,.75,after(.35,shot(22,1050,'baseball',{r:12,k:480})))),
 s('받아치기','1.25초 동안 날아오는 투사체를 배트로 반사한다.',m(6.5,1.25,buff('reflect',1.25))),
 s('우주 홈런 더비','서로 다른 높이의 야구공 4개를 차례로 친다.',m(1,1.8,Array.from({length:4},(_,i)=>after(.2+i*.42,shot(i===3?24:12,820+i*75,'baseball',{vy:-150+i*70,r:13,k:360})))))
],'원작 야구 배트와 서로 다른 투구 높이를 모티브로 사용.');
fighter('muscle','머슬 인형','Muscle Doll','Wii','Figure Fighter','#d85b52',120,270,m(.3,.24,after(.06,hit(8,80,150,{effect:'punch'}))),[
 s('One-Two','잽과 스트레이트를 차례로 날린다.',m(4.2,.64,after(.1,hit(9,86,70,{effect:'punch',stun:.25})),after(.37,hit(15,104,360,{effect:'punch'})))),
 s('Muscle Up','3초간 방어력 강화, 기본 공격 피해 25% 증가.',m(7,.65,buff('buff',3),buff('power',3))),
 s('Go! Go! Go!','빠른 연타 6회 뒤 피니시 어퍼컷.',m(1,1.45,repeat(6,.16,hit(4,100,25,{effect:'punch',stun:.2}),.1),after(1.15,hit(24,120,570,{up:400,effect:'punch'}))))
],'원작의 펀치와 근육 변화, 빠른 연타를 그대로 전투에 활용.');
fighter('golfer','골퍼','Golfer','Wii','Hole in One','#d6ad56',98,280,m(.48,.35,after(.12,shot(9,650,'golfball',{vy:-90,gravity:160,r:8}))),[
 s('Hole in One','골프공이 높게 날아갔다 지면에 닿으면 충격을 일으킨다.',m(5,.7,after(.27,shot(20,670,'golfball',{vy:-390,gravity:540,blast:65,groundBounce:0,r:10})))),
 s('Mandrill Swing','긴 골프 클럽으로 위쪽까지 크게 후려친다.',m(6.8,.65,after(.28,hit(22,125,460,{height:120,up:285,effect:'slash'})))),
 s('Perfect Course','세 박자의 티샷 뒤 마지막 강력한 드라이브.',m(1,1.6,after(.2,shot(10,700,'golfball',{vy:-220,gravity:420})),after(.6,shot(12,760,'golfball',{vy:-130,gravity:240})),after(1.15,shot(28,1180,'golfball',{r:13,k:640})) ))
],'원작 원숭이의 두 박자 큐와 골프 타격을 시간차 공격으로 구현.');
fighter('fork','포크','Fork','Wii','Fork Lifter','#c4d2de',95,280,m(.45,.31,after(.12,hit(10,100,170,{effect:'slash'}))),[
 s('완두콩 콕!','두 번 찌르면서 적을 낮게 띄운다.',m(4.1,.7,after(.14,hit(7,108,45,{stun:.25,effect:'slash'})),after(.42,hit(15,110,330,{up:180,effect:'slash'})))),
 s('Catch','1.3초 동안 정면에서 들어오는 투사체를 받아내고 체력을 회복한다.',m(7,1.3,buff('catchFood',1.3))),
 s('햄버거 꼬치','원작의 마지막 음식처럼 큰 포크가 내려찍힌다. 공중 적에게도 맞는다.',m(1,1.05,after(.52,hit(36,160,580,{height:145,up:230,effect:'slam'}))))
],'사람이 아닌 포크 자체를 조작하는 원작을 유지.');
fighter('airrally','백스터','Baxter','Wii','Air Rally','#7dcbe0',92,315,m(.43,.35,after(.09,shot(7,610,'shuttle',{vy:-100,gravity:160}))),[
 s('Ba-bum-bum-bum!','빠른 배드민턴 랠리 셔틀콕 세 발.',m(4.4,.86,repeat(3,.23,shot(8,850,'shuttle',{r:10}),.14))),
 s('Air Rally','비행기로 짧게 위로 비행하며 투사체 반사 자세.',m(7,.8,jump(-390),buff('reflect',.8))),
 s('공중 랠리 피날레','도약 후 양쪽 방향으로 셔틀콕 연속 발사.',m(1,1.55,jump(-450),Array.from({length:5},(_,i)=>after(.12+i*.26,shot(9,720,'shuttle',{vy:50+i*25,reverse:i%2===1,k:250})))))
],'비행 중 배드민턴을 치는 원작의 백스터를 기반으로 설계.');
fighter('bluebear','블루 베어','Blue Bear','3DS','Blue Bear','#77b8e1',130,235,m(.55,.42,after(.15,hit(12,85,220,{effect:'punch'}))),[
 s('도넛 3개','도넛을 먹어 체력을 조금씩 회복한다. 공격 중에는 끊길 수 있다.',m(6.2,1.1,repeat(3,.3,heal(5),.12))),
 s('케이크 한 조각','케이크를 먹어 14 HP를 회복하고 2초 방어 강화.',m(9,.85,after(.45,heal(14)),after(.45,buff('buff',2)))),
 s('Six Donuts & Cake','도넛 6개를 먹고 마지막 케이크로 회복, 충격파로 상대를 밀어낸다.',m(1,2.1,repeat(6,.23,heal(3),.1),after(1.65,heal(12)),after(1.7,area(22,185,560,{effect:'wave'}))))
],'원작처럼 도넛과 케이크를 먹는 회복형 파이터.');
fighter('woodcutter','나무꾼 곰','Woodcutter Bear','3DS','LumBEARjack','#99af7f',128,245,m(.56,.48,after(.21,hit(15,110,300,{effect:'slash'}))),[
 s('장작 패기','묵직한 도끼를 들어 한 번 내리친다.',m(5,.85,after(.45,hit(29,118,410,{up:240,effect:'slam'})))),
 s('큰 통나무','잘라낸 통나무를 굴려서 두 명까지 관통한다.',m(6.6,.82,after(.45,shot(17,470,'log',{r:22,pierce:2,gravity:200,k:350})))),
 s('거대 장작','느리지만 강한 도끼 내려찍기. 전방 큰 범위.',m(1,1.28,after(.73,hit(44,205,700,{height:125,up:380,effect:'slam'}))))
],'장작을 패는 쪽은 고양이가 아니라 나무꾼 곰이라는 원작 구분 반영.');
fighter('sumo','스모 형제','Sumo Brother','3DS','Sumo Brothers','#dca77c',145,220,m(.48,.36,after(.15,hit(12,91,290,{effect:'punch'}))),[
 s('시코','땅을 밟아 지상 적만 밀쳐낸다.',m(5,.85,after(.42,area(22,165,440,{groundOnly:true,up:190,effect:'slam'})))),
 s('스모 포즈','버티는 자세로 3초 방어 강화와 1회 반격.',m(7.6,.8,buff('buff',3),buff('counter',.65))),
 s('형제 연속 시코','좌우 손바닥 공격과 지면 강타. 점프로 마지막 타격을 회피 가능.',m(1,1.6,after(.25,hit(12,110,150,{effect:'punch'})),after(.64,area(12,140,220,{effect:'punch'})),after(1.22,area(28,240,630,{groundOnly:true,up:330,effect:'slam'}))))
],'원작의 손바닥 치기, 발구르기, 포즈를 모두 전투에 적용.');
fighter('mako','마코','Mako','3DS','Pajama Party','#e597c5',94,310,m(.43,.34,after(.11,shot(7,470,'pillow',{vy:-65,gravity:130,r:14}))),[
 s('베개 던지기','부드러운 베개가 포물선으로 날아가며 적을 밀친다.',m(4.5,.66,after(.25,shot(15,650,'pillow',{vy:-250,gravity:350,r:19,k:400})))),
 s('잘 자','잠깐 자면서 12 HP 회복. 적에게 맞으면 회복이 중단된다.',m(7.5,1.25,after(1.0,heal(12)))),
 s('Dreamland','높이 뛰며 베개 7개를 부채꼴로 던진다.',m(1,1.4,jump(-520),Array.from({length:7},(_,i)=>after(.18+i*.14,shot(7,520,'pillow',{vy:-250+i*85,gravity:240,r:18})))))
],'점프, 베개 던지기, 잠들기, 꿈나라 장면을 반영.');
fighter('soccer','축구 소녀','Soccer Player','Switch','Soccer Dreams','#ed79ac',101,320,m(.4,.32,after(.11,shot(8,690,'soccerball',{r:12}))),[
 s('인사이드 킥','공을 낮고 빠르게 차서 적을 밀어낸다.',m(4.4,.58,after(.2,shot(18,950,'soccerball',{r:13,k:430})))),
 s('리프팅 점프','공과 함께 뛰어올라 위쪽의 적을 차낸다.',m(6.4,.65,jump(-500),after(.16,hit(15,110,300,{height:125,up:260,effect:'punch'})))),
 s('Dream Shot','높게 뜬 공을 강하게 차는 피니시 슛.',m(1,1.25,jump(-280),after(.55,shot(36,1200,'soccerball',{r:19,k:650,vy:40}))))
],'Switch Soccer Dreams의 킥 원본 자세를 활용한 슈터.');
fighter('slasher','영혼 베기 무사','Spirit Slasher','Switch','Spirit Slasher','#7b8fd6',106,300,m(.44,.36,after(.13,hit(11,108,240,{effect:'slash'}))),[
 s('영혼 가르기','앞으로 발도하여 두 개의 연속 검기를 날린다.',m(4.7,.82,after(.17,shot(11,730,'slash',{r:19,pierce:2})),after(.49,shot(13,810,'slash',{r:19,pierce:2})))),
 s('검술 방어','검을 세우고 1.15초 동안 공격에 반격한다.',m(7,1.15,buff('counter',1.15))),
 s('Spirit Cleave','큰 준비 후 넓은 검기와 근접 참격을 함께 발동.',m(1,1.25,after(.64,area(19,145,350,{effect:'slash'})),after(.64,shot(25,1000,'slash',{r:33,pierce:3,k:500}))))
],'영혼 베기 원본 칼 동작을 사용. 전투 효과는 팬게임 각색.');
fighter('dazzle','샤랄라 공주','Dazzle','DS','The Dazzles','#ed8b90',90,310,m(.45,.34,after(.12,shot(7,530,'flower',{r:12}))),[
 s('포즈!','스쿼트 후 포즈로 꽃 충격파를 발생시킨다.',m(4.5,.7,after(.35,area(17,135,310,{effect:'flash'})))),
 s('꽃의 무대','꽃을 세 방향으로 날리고 자신의 이동속도를 높인다.',m(6.5,.75,buff('haste',2),[-140,0,140].map(vy=>after(.24,shot(7,520,'flower',{vy,r:12}))))),
 s('Singing for You','무대를 장식하는 꽃의 6연발과 마지막 포즈.',m(1,1.5,repeat(6,.2,shot(6,610,'flower',{r:14}),.1),after(1.22,area(18,175,410,{effect:'flash'}))))
],'원작에서 자세를 취하고 꽃이 나오는 공연 연출을 반영.');
fighter('wizard','마법 소녀','Wizard','GBA','Mahou Tsukai / Wizard Waltz','#e8b1e1',88,285,m(.49,.38,after(.15,shot(8,480,'flower',{r:12}))),[
 s('Waltz Bloom','세 박자 왈츠로 꽃을 하나씩 피워 발사한다.',m(4.8,1.15,repeat(3,.33,shot(8,480,'flower',{r:14}),.16))),
 s('꽃의 보호','꽃 장식이 피어나 2.5초 방어 강화 및 8 HP 회복.',m(7,.75,after(.3,buff('buff',2.5)),after(.3,heal(8)))),
 s('Six Flowers','여섯 꽃이 둘레에서 발사된 뒤 광역 개화.',m(1,1.65,Array.from({length:6},(_,i)=>after(.1+i*.21,shot(7,540,'flower',{vy:(i-2.5)*42,reverse:i%2===1,r:15}))),after(1.36,area(16,185,420,{effect:'flash'}))))
],'원작에서 왈츠에 맞추어 꽃을 피워 머리 장식을 만드는 동작을 응용.');
fighter('moai','모아이','Moai','DS','Moai Doo-Wop','#9fa18b',132,225,m(.55,.42,after(.15,shot(10,410,'note',{r:19}))),[
 s('Doo-wop','길게 노래하는 동안 두 번의 큰 음파를 발사한다.',m(5,.95,after(.18,shot(12,440,'note',{r:22})),after(.6,shot(12,440,'note',{r:22})))),
 s('Echo','1초 동안 상대 공격을 모방하는 반격 자세.',m(7.3,1,buff('counter',1))),
 s('Doo-Wop / Shout','긴 음파와 짧은 외침이 번갈아 퍼진다.',m(1,1.6,after(.2,area(10,160,120,{effect:'wave'})),after(.65,shot(15,630,'note',{r:24})),after(1.15,area(26,245,560,{effect:'wave'}))))
],'원작 선창을 따라하는 Doo-wop과 짧은 외침을 사용.');
fighter('bluebird','블루버드','Blue Bird','DS','Blue Birds','#8bcbc8',100,295,m(.32,.27,after(.08,hit(8,75,155,{effect:'punch'}))),[
 s('Peck your beak!','부리로 3회 쪼아댄다.',m(4.3,.9,repeat(3,.25,hit(7,92,100,{effect:'punch',stun:.25}),.1))),
 s('Stretch out your neck!','목을 길게 뻗어 먼 적과 공중 적을 공격한다.',m(6.4,.65,after(.31,hit(22,145,360,{height:125,up:290,effect:'punch'})))),
 s('Company, Stretch!','부대의 명령에 맞추어 세 번 쪼고 마지막에 날개를 펼친다.',m(1,1.45,repeat(3,.26,hit(7,115,60,{stun:.29,effect:'punch'}),.1),after(1.05,area(25,190,550,{up:320,effect:'wave'}))))
],'원작의 Peck 및 Stretch 지시를 공격의 핵심으로 구현.');
fighter('discdog','원반 강아지','Disc Dog','Switch','Disc Dog','#ead1a3',94,335,m(.39,.29,after(.08,hit(8,77,190,{effect:'punch'}))),[
 s('Disc Catch','도약하며 날아오는 공격을 잡아내고 체력을 조금 회복한다.',m(4.8,.75,jump(-440),buff('catchFood',.7),after(.32,hit(12,90,230,{height:100,effect:'punch'})))),
 s('원반 돌려주기','회전 원반이 앞으로 날아갔다 다시 돌아온다.',m(6,.6,after(.17,shot(15,670,'frisbee',{returning:true,life:1.9,r:16,pierce:2})))),
 s('Seven Beat Catch','7박자 카운트 예고 후 도약하고 연속 원반을 날린다.',m(1,3.85,{type:'count',duration:3.5},after(3.3,buff('invul',.55)),after(3.4,jump(-530)),after(3.5,area(24,145,470,{up:330,effect:'wave'})),after(3.5,shot(17,850,'frisbee',{r:17,returning:true,life:1.8}))))
],'원작의 7박자 원반 잡기 큐를 피할 수 있는 필살기로 변형.');
module.exports={ROSTER,MOVES};
