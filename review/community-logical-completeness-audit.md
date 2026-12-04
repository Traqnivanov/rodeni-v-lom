# WORK audit — logical completeness на community пътеката

**Дата:** 03.12.2026; актуализирано 04.12.2026  
**Среда:** `work/registered-onboarding-review`  
**Worked / analysed by:** WORK CONTROLLER.  
**Статус:** bounded документален dependency audit след Owner approval на §133; не е runtime тест, пълен продуктов PASS, нов Owner contract или разрешение за UI/backend/production.  
**Baseline:** `00e906dca6b164dc3319d7f6756891a2f9ec0eb8` + изричното Owner решение за §133 в текущия разговор. Master/State остават source of truth; този файл е evidence.

## Проверен обхват

START_HERE, State §1B, Dependency Map, Master §§48, 51–57, 63, 68–90, 115–133; предходните четири registered review анализа. Сравняват се логическите договори, не се преоценява frozen Screen 1 и не се правят промени в main/live/Supabase.

| Пътека / комбиниран state | Логически договор | Оценка / отделен дълг |
|---|---|---|
| Public Current + exact Root → municipality → aggregate | §§84/88/115–122 | Границите са определени. Exact-result copy/hierarchy от §122, Sofia naming и mobile/flow остават отделни. |
| Public unresolved/pending Root | §§120/123 | Регистрацията не го превръща в canonical; няма bypass през стария §63 last-resort label. |
| Pending → email confirmation → onboarding | §§57/85/123 | Private pending не влиза в matching/aggregate; липсващ draft се попълва от човека; actual cross-device/auth persistence не е проверена. |
| За теб с incoming + active need + accepted + stranger | §§75/87/127 | Чака теб е първо, до 3 карти без квота; outgoing pending е статус. |
| No person + safe aggregate / suppressed | §§84/87/127 | Една следваща стъпка Посочи нужда, без фиктивен човек/число и без контактно обещание. |
| Guidance active/edit/finish/30-day expiry | §126 | Contract определен; expiry/scoped re-evaluation/idempotent backend recovery не са реализирани. |
| Guidance signal + inbound OFF | §§69/71/80/131 | Доброволният сигнал не заобикаля inbound; няма paid service. |
| Registered Карта | §128 | Място + до един допустим aggregate; разглеждането не променя личния контекст. |
| Хора zero/pending/accepted/remove/block | §§52/74/76/129 | Accepted-only; confirmed state управлява реда и чата; error не е empty/success. |
| Ти Root/Current change + existing need/Travel/accepted | §130 | Отделните намерения и връзки се запазват; scoped преоценка, public snapshot по-късно. |
| Expired Current + failed save | §§88/130 | Старото място не се възкресява; Root остава. |
| Общ inbound OFF + pending + accepted + Travel permission | §§51/73/131 | Pending може да се реши; accepted остава; trip permission е отделно. §51 вече е уреждал pending, §131 уточнява transition/recovery/Travel границата. |
| Travel edit/cancel/expiry + pending/accepted | §§72–73/132 | Помощта се потвърждава отново, невалидните зависими requests приключват; accepted/chat остават. |
| Pending request, отпаднала причина, concurrent accept/block/expiry | §§52/71/133 | Неактуална без пренасочване ≠ decline; стар pause/block/rate не се нулира. Atomic enforcement остава непроверен. |
| Forgot password / expired session / account switch | §§56–57 и per-flow recovery | Основата е определена; подробният общ login/session/return contract не е затворен. „Запомни ме“ е изрично оставено за login/session (§57). |
| Report/block и staff обработка | §§48/52/54–55/71/76 | Authority и основните действия са определени; пълната report/recovery пътека и operational evidence се проверяват преди launch. |

Това е документална проверка на комбинираните състояния. Не е доказателство за работещи permissions, RLS, expiry, retry или mobile UX.

## Действителни оставащи продуктови въпроси

1. **Travel date window — ЗАТВОРЕНО от Owner на 04.12.2026, Master §134.** Точна дата или изричен период, matching при пресичане по правилната посока, без скрито ±N разширяване. Следващото описание пази основанието на одита: §73 казва „около коя дата“, но не определя допустимо отклонение/явен интервал на търсещия. §§53/72/73 дават дата/период на пътуващия и исторически overlap, но от тях не следва универсално ±N дни за новата двустранна route нужда. Без уточнение няма еднозначно „подходяща дата“. Не се въвежда скрит tolerance или calendar engine по предположение.
2. **Login/session recovery.** Forgot password е одобрено, но подробният flow при изтекла сесия по време на edit/submit, връщане към действие и различен account има нужда от bounded contract review. Изискванията за private чернова и no duplicate са вече валидни, не се гласуват отначало. Session persistence/„Запомни ме“ не се избира от WORK.
3. **Вече известни отделни gates:** exact ranking/cooldown и Next Best Question параметри, Travel safety за рискови предмети, Sofia naming research и §122 Screen 1 exact copy. Те не се попълват по предположение и не са новооткрити defects. Старият Lom-only/origin-snapshot §53 не отменя по-късните explicit От/До/national contracts; непроменените ограничения, например one upcoming/active plan, не се разширяват мълчаливо.

## Implementation / verification дълг — не нови UX решения

- Реални Auth/18+/account eligibility, pair/block/decline/rate gates и accepted-only chat.
- Canonical geography/versioned locality→municipality и aggregate snapshot/API; реален anon privacy test.
- Guidance/Travel authoritative expiry, permission changes, concurrent actions, idempotent retry и scope invalidation.
- Versioned remediation/migrations и security tests по readiness audit, без прилагане с този review.
- Code/demo alignment с §§128–133 не е извършен с документационните решения.
- Реален 360/390/412 visual/flow QA, focus/touch/contrast/keyboard и общ end-to-end gate, независим WORK/Owner review.

Services, service trust, нови notification triggers/push, public people directory и нов geo import не са разрешени. Историческият Supabase restore/hotfix не разрешава нови действия.

## Критерии и уникалност

- **Човешка полза:** договорите свързват потвърден контекст с актуална нужда и допустимо действие; това не е доказана реална полза без работещ flow.
- **Жив контекст:** §§130–133 вече определят как стар повод престава да дава актуално действие и кое остава стабилно.
- **Уникалност:** не са уникални формите, switch-овете, статусите и картата. Отличителната логика е Root → municipality Community + Current + explicit need/moment + context-bound permission → explainable opportunity; промяната в едно не пренаписва намерение и accepted връзки. Не се твърди пазарна изключителност или доказан product-market резултат.
- **Mobile/яснота:** семантичната рамка е определена; три-секунден тест/visual PASS не е доказан.
- **Лекота:** общ resolver/gates/snapshot, без втори engine или декоративни слоеве. Реалната цена изисква implementation evidence.

## NEXT

§134 затваря Travel date-window gap. Следва bounded login/session recovery review: прекъснат edit/submit, неизвестен резултат, повторен вход/друг account и актуално състояние без duplicate действие. Session lifetime/„Запомни ме“ не са избрани. После останалите действителни dependencies, implementation и QA gates. Не се обявява цялата логика за финално завършена само защото §§127–134 са одобрени; няма безкрайно прегласуване на затворени transitions.
