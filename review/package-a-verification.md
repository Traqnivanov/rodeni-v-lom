# Package A — connected review checkpoint

**Дата:** 05.12.2026. **Worked / verified by:** WORK CONTROLLER. **Branch:** `work/registered-onboarding-review`; base `5014eaf8c2adf5ec946d2da9a1d1d4a1527f146d`.

Owner разреши продължаване след плана и защитения handoff: „Сега вече имаш, вс за да продължиш“. Разрешението е приложено към Package A и частния review preview, не към main/live/Supabase, нови product policies или реален backend.

## Какво се промени

Съществуващият onboarding вече потвърждава canonical demo места и отваря съществуващия За теб със същия state. Няма трети consumer prototype. `review/registered-review-state.js` е един локален state/gates слой; UI/CSS и географски outlines са отделни assets. Session storage е само за текущия browser tab: няма обещание за cross-device или реална session persistence.

Първоначалните missing/unverified/blocked/error onboarding сценарии са запазени. Потвърден профил не се презаписва през повторно onboarding; редакциите са през Ти. Ковачица → отделна Community Лом; национален пример Варна не се преобразува в Лом. Сега/Корен ползват pink pin/blue home side by side, Community е отделна green group. Това пази посоката на референцията, без pixel-perfect/final freeze претенция.

За теб/Карта/Хора/Ти са реални demo sections. Guidance и travel-seeking need са различни intentions; лично Пътувам е отделно, с доброволни help categories и optional return. Заявката има преглед преди explicit send; статусите не са входящи задачи. Чатът е само local text след accepted relationship; remove/block спират stale достъпа. General inbound OFF не изключва отделното travel-help permission. Review controls inject-ват означени fixtures и failures; не са продуктови notifications/routing или реален account switch.

## Проверки и точна сила на доказателствата

- `node review/registered-review-scenarios.js`: **13 scenario groups PASS**. Canonical reload, независими intentions, accepted persistence, pending pair duplicate protection, outbound при собствен OFF, existing pending при OFF, decline 90 дни/5 заявки за 24h, stale reason/expiry, exact date/period direction, optional return/help, block/unblock/chat, same/different account draft isolation, explicit logout, invalid-date/storage и failed atomic mutation. Допълнителна регресия: променен широк travel window не запазва заявка към вече неподходящата точна дата на fixture trip.
- `node --check` на трите JS assets; inline onboarding script syntax и `git diff --check`.
- Cloud browser на managed local preview: onboarding Ковачица/Мюнхен → За теб → Guidance → explicit preview/send → outgoing status → simulated recipient accept → Хора → relationship → local chat.
- Browser: лично Пътувам Мюнхен → Лом на 21.12, optional return 28.12, documents help; промяна Current към Барселона запазва Guidance Мюнхен, trip и accepted Мария. Injected save error запазва selection и retry работи.
- Browser: Map Барселона показва един `5+` за Community Лом, изрично без отделен брой за Ковачица; browsing не редактира профила.
- Browser: interruption/relogin възстановява committed context; unknown response при Root → Варна спира session, same-account login показва вече записана Варна/Community Варна без auto replay; независимите intentions/accepted остават.
- Визуално разгледани тесни embedded frames с outer width **360/390/412 CSS px**, height 820, при Ти и safe-broader Карта. Няма horizontal content overflow: measured scrollWidth = clientWidth **345/375/397** заради desktop scrollbar 15 px. Това е ограничен responsive layout check, **не exact mobile viewport/device evidence или final visual PASS**. Keyboard, focus, contrast, map accessibility, всички screen/state комбинации и physical mobile viewport остават в D.

## Ограничения, които не се прикриват

Няма public Screen 1 → real registration/email/Auth integration; входът симулира вече потвърден email и pending контекст. Няма API, реални акаунти/съобщения, database, RLS, real-time cross-user synchronization, authoritative concurrency, privacy aggregate computation или R.E. ranking. Демо датите/eligible fixtures са фиксирани и означени; CLOCK simulation не задава session lifetime. Account eligibility/18+/deleted/suspended/report/Owner operations трябва да бъдат проектирани и доказани в B/C. Storage errors показват ограничение, не доказват server commit. Review bands са фиксиран snapshot fixture, не измерено население или доказана устойчивост срещу differencing. Session lifetime/Remember me и Travel safety са OPEN. Progressive context, NBQ/ranking/cooldown, naming/geo gaps, Services и notifications запазват точно статутите от плана/Master.

**NEXT:** Owner преглед на една свързана пътека и bounded поправки → B действителни blockers → отделно разрешен C backend/security → D финален визуален gate. Package A review evidence не е whole-product completion или release approval. Main, production index, Screen 1 working branch и Supabase остават защитени.

## Private visual review delivery

Съществуващият review Site е обновен до version 4, deployment `appgdep_6b13afe524a0819189e659e501c8598d` — status succeeded. URL: https://rodeni-lom-onboarding-review.ivanovremontibg.chatgpt.site/ . Site source commit `dd4da53670cef1319f13094f309dc2ae9f2e7e15` съдържа demo HTML/assets от repository implementation checkpoint `858e002dbd362e8582ef37d34f4a310aef1cb512`. Hosted root е копие на onboarding review, не production index на GitHub репото.

Audience е потвърдено запазен: custom, само Owner; няма public widening. Browser откри sign-in gate и липса на активна ChatGPT session. Публикацията е потвърдена от Sites, но hosted post-login interaction QA не е изпълнен. Посочените runtime проверки са на managed local preview, не screenshot от hosted authenticated версията. Owner отваря линка със своя ChatGPT account.


## §136 — community presence / active context regression checkpoint

Owner разреши поправките с „Ок направи нужните промвни“ след проверката на пропуските. Community context вече е отделен кратък блок в За теб и остава при no-person, active Guidance/travel, incoming/outgoing и permissions/safety fixtures. Използва се един съществуващ personal-context aggregate; няма нов topic/route query или contactable брой. Suppressed/unknown fixture няма измислено наличие. Current expiry се обозначава преди числото като последно потвърдено място. Лично Пътувам е видим active status с management; при три основни карти остава компактен status. Другият вид нужда е достъпен с конкретен вход, без generic повторение на вече дадения intent.

**Verification:** 13 state scenario groups остават PASS; `node review/registered-review-render-scenarios.js` — **11 нови render scenario groups PASS**, които изпълняват действителния UI renderer с minimal DOM adapter. Покриват need + presence при none/OFF/block/decline/limit, еднократен band/first-repeat, no-count fallback, лично Пътувам, incoming + две needs + trip с три карти, outgoing status/overflow, различен Current/need place, stale Current, expired intents/accepted persistence и вход към другата нужда. Това са render/content regressions, не browser/visual/security proof.

Cloud browser на managed local preview: active Guidance + лично Пътувам едновременно; вход към отделен travel need → review → explicit confirm → За теб пази трите intentions; injected incoming остава първа action card, общностният band е веднъж, main cards = 3, собственото trip management остава достъпно като compact context. Embedded outer widths 360/390/412, height 820: scrollWidth = clientWidth 345/375/397 заради desktop scrollbar. Визуално проверени четимост и контекст/статус; това не е exact mobile viewport/device или Owner final visual PASS. Няма нова оценка на реален backend или hosted post-login interaction.


**Private delivery след §136:** съществуващият owner-only review е version 5, deployment `appgdep_6b13b56f241c8191b5e64bc76e08a2b8`, succeeded. Site source `b25df088a8b7435fe11a2d4536588676a3a474da`; URL остава https://rodeni-lom-onboarding-review.ivanovremontibg.chatgpt.site/ . Audience е проверен отново: custom, само Owner. Version 4 по-горе е предходният Package A checkpoint. Hosted post-login browser QA остава непроведен; няма промяна на достъп или опит за bypass на входа.
