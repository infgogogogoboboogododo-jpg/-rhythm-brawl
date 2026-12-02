# RHYTHM BRAWL — Expanded roster

비공식 팬게임. Node.js 기반 2D 온라인 횡스크롤 대난투. 27종 플레이 가능한 캐릭터, 108개 기본 공격/스킬, 3개 맵, 최대 8인, 개인전/팀전/1대1, 봇 및 모바일 입력. 업로드 원본 자료에서 추출 또는 조립한 112개 PNG를 로컬에 포함합니다. 일부 캐릭터는 완성된 원본 애니메이션 대신 원본 초상화에 자체 모션을 적용합니다. 원작 스프라이트가 부족한 동작은 자체 모션으로 표현합니다.

원본 110개 자료 묶음을 모두 목록화했지만, 110개 전체가 플레이 가능한 것은 아닙니다. `asset-catalog.json`은 사용 및 미구현 자료 목록, `art-manifest.json`은 캐릭터별 그래픽 출처/방식, `CHARACTERS.md`는 전투 기술 설명입니다. 파일에 포함된 원작 그래픽의 이용권을 부여하는 것은 아니므로 공개 배포 전 권리자 조건을 확인하세요. 닌텐도/TNX와 무관한 팬 프로젝트입니다.

## 실행
Node.js 20 이상. 외부 npm 의존성 없음.

```
npm install
npm start
```
http://localhost:3000

## Render
새 또는 기존 Rhythm Brawl 저장소에 ZIP 내부 전체 파일과 폴더를 업로드합니다. 기존 파일 일부만 바꾸면 신규 부착 파일이 누락될 수 있습니다.
Web Service / Node / main / Singapore / Root Directory 공란 / Build `npm install` / Start `npm start` / Health `/healthz` / Free. 환경변수 필요 없음. Blueprint도 가능.

## 조작
A/D 이동, W/Space 점프(2단), S 아래 발판 이동, J/좌클릭 기본 공격, K/우클릭 방어, Q/E 고유 기술, R 궁극기, Shift 대시. 공격 예고와 후딜이 있고 피격 시 일부 기술 진행이 취소됩니다. 정박/엇박 판정은 서버 기준이며, 실제 네트워크 지연에 따라 달라질 수 있습니다. 원작 음원은 미포함.

## 검증
`npm test`, `node test/expanded.js`, `node test/network.js`. 서버 로직 및 HTTP/SSE 연결 테스트를 실행했습니다. 브라우저 실화면 검증은 테스트 환경의 접속 제한으로 실패했습니다.

## 원작 행동 참고 자료
- https://strategywiki.org/wiki/Rhythm_Tengoku/Space_Dance
- https://strategywiki.org/wiki/Rhythm_Heaven/Walkthrough
- https://strategywiki.org/wiki/Rhythm_Heaven_Fever/Walkthrough
- https://gamefaqs.gamespot.com/wii/609557-rhythm-heaven-fever/faqs/63962
- https://rhythmheaven.fandom.com/wiki/Karate_Man_Combos!
- https://rhythmheaven.fandom.com/wiki/Pajama_Party
- https://rhythmheaven.fandom.com/wiki/Blue_Bear
- https://rhythmheaven.fandom.com/wiki/Sumo_Brothers
- https://rhythmheaven.fandom.com/wiki/LumBEARjack
- https://www.youtube.com/watch?v=Pg4cPi_OVNO
- https://gameinformer.com/preview/2026/06/11/toe-tapping-along-with-minigames-and-an-all-new-rhythm-based-rpg-mode

스킬 이름과 공격 효과는 원작 행동을 참고한 팬게임 창작입니다. 전체 캐릭터 원작 모션과 모든 애니메이션 프레임에 대한 고증 검수가 완료된 것은 아닙니다.
