# PRODUCT FUNCTION DEPENDENCY MAP — „Родени в Лом“

**Последна актуализация:** 05.12.2026
**Статус:** ЗАДЪЛЖИТЕЛЕН ОПЕРАТИВЕН ИНДЕКС НА ОДОБРЕНИТЕ ФУНКЦИИ
**Обхват:** продуктова логика, UX, privacy, safety, flow и зависимости преди решение
**Не е:** нова продуктова спецификация, заместител на Master-а или разрешение за implementation

> **CURRENT SYNC 05.12.2026 (registered review):** Master §§123/125–136 остават валидни. Package A/§136 е simulator evidence; B/C WORK подготовката е в `review/community-implementation-plan.md` §§8–14, с осем remaining groups и C0–C5/D/E gates. Password 12 chars, staff role boundaries и request/permission rules не се отварят наново. Session values/Travel search cardinality/останалите предложения не са approved. State §1B държи CURRENT NEXT: C0 SQL/catalog baseline вече е проверен след `@Supabase`; full Auth config/test target остават; organization е потвърдена, project quote 0/month; Owner разреши празния create и `nomdvyuayltakypqpcrp` е ready/empty; следва reviewable staging diff и отделно exact mutation approval; никакви Supabase mutations, promotion или backend/visual PASS от този planning checkpoint.

## 1. Защо съществува този файл

Ново решение не може да се взема изолирано или по памет.

Преди предложение WORK CONTROLLER трябва да провери всички вече одобрени функции и всички user states, които могат да променят решението.

Този файл е задължителната карта за тази проверка.

Ако тук липсва одобрен механизъм:

1. решението се спира;
2. проверяват се `PROJECT_STATE.md` и последните одобрени Master секции;
3. картата се актуализира;
4. едва след това се прави предложението.

При конфликт важи:

**последно изрично одобрено решение в Master/State → този dependency index → legacy код/CLAUDE**

Картата не може сама да промени одобрено решение.

## 2. Основна продуктова логика

„Родени в Лом“ не е каталог, feed, Facebook clone, dating matching или публична директория.

Основният механизъм се изпълнява от **R.E. — единния вътрешен мотор на продукта**.

R.E. обединява Context Engine, Root Graph, Opportunity logic/model и privacy/permission/safety gates. Не се създава паралелен engine за отделен град или общност.

Целевият резултат е:

**правилният човек / информация / помощ / действие → по конкретна човешка причина → в правилния момент**

Всеки механизъм трябва да отговори:

**„Каква конкретна полза получава този човек точно сега?“**

Лом е първата реална общност и отправна точка. Архитектурата не се hardcode-ва само за Лом, когато одобреният национален модел изисква по-широк обхват.

### Глобални ограничения за всяка функция

- Owner има последната дума; WORK CONTROLLER не заменя Owner;
- конкретна човешка полза според реалния контекст;
- screen-by-screen решенията следват задължителния 12-стъпков protocol от `START_HERE.md` §4B и Master §90;
- всяко предложение съдържа отделен отчет за уникалност, включително ясно „няма естествена уникалност“, когато това е честният резултат;
- уникалност само когато произтича естествено от полезния механизъм; без измислени елементи и без запълване на екран;
- отличителен собствен механизъм, не generic feature;
- законност като hard constraint;
- privacy, safety и security by design;
- mobile-first;
- clarity-first и human-readability;
- Visual Hierarchy Contract: mobile type/color/touch/focus/spacing роли и отделен визуален отчет за всяко screen предложение (`START_HERE.md`, Master §93);
- едно ясно водещо действие;
- explainability: „защо това“, „защо сега“, „какво мога да направя“;
- loading, empty, error, success, permission denied, blocked и recovery states;
- lightweight по подразбиране, без жертване на видимото качество.

## 3. Контекст, който може да съществува едновременно

Следните състояния не са взаимно изключващи се. Един човек може едновременно да има accepted хора, активно пътуване, входяща заявка и permission OFF.

### Identity / lifecycle

- нерегистриран;
- registration започната;
- email непотвърден;
- email потвърден, onboarding незавършен;
- onboarding завършен;
- профил/контекст активен;
- сесия изтекла или потребителят е излязъл.

### Постоянен личен контекст

- име/прякор;
- Root — едно canonical населено място в България;
- Current Location — отделен signal от Root;
- accepted connections;
- ключови permissions.

### Временен или активен контекст

- активна човешка нужда;
- „Пътувам“;
- „Търся човек, който пътува“;
- входяща connection request;
- чакащо действие;
- актуален релевантен статус на accepted човек;
- decline pause;
- block;
- липса на активен контекст.

### Privacy / contact състояние

- `open_to_strangers=ON`;
- `open_to_strangers=OFF`;
- pending connection;
- accepted connection;
- declined connection с 90-дневна пауза;
- blocked pair;
- outbound действие, започнато от самия user.

## Screen 1 → след регистрация: човешки смисъл и статус (§122)

Преди регистрация: `Current + exact Root → derived municipality Community → един допустим privacy-safe aggregate → честен CTA → pending context`. Личната карта пази `Current ↔ exact Root`; derived Community не е трета лична точка и не заменя Root. Exact/broader/suppressed/current-only pending имат различни условия за показване; нито общ aggregate, нито километри дават permission за показване на човек.

След регистрация: `потвърждение на контекста → minimum onboarding → „За теб“`, воден от активна нужда/момент и текущото място. R.E. използва exact Root и municipality Community като фон; при реална причина може да даде обяснимо Opportunity и едно действие само през приложимите privacy/permission/safety gates. Не обещаваме хора/услуга/известие, защото публично има 5+; ако няма допустима възможност сега, няма измислен човек или feed за запълване.

**OWNER CHECKPOINT 08.10.2026:** Одобрен е отделен minimum-onboarding screen contract след email confirmation (Master §123): Identity → Root review/edit → Current review/edit → едно потвърждение → `За теб`. Private pending не е trusted identity, aggregate или matching. При липсваща чернова се попълват Root/Current; unverified Root изисква canonical избор. Review прототипът е само в `work/registered-onboarding-review`, без backend. Това разрешение не одобрява конкретен `За теб` Opportunity layout, production, DB или Supabase. Уникалността се проверява във всяка следваща стъпка според §§82/90.

**Идеи, не одобрена имплементация:** конкретен Opportunity copy/layout за „За теб“, „тиха мрежа“ и нов notification trigger. Старият §120 exact result copy е действащ до отделно Owner решение за §122 предложения; въпросът е CURRENT NEXT в State §1B. Това старо ограничение е преодоляно само за одобрения onboarding contract от 08.10; `За теб` съдържанието остава отделна задача.

## 4. Каноничен регистър на функциите и зависимостите

| Функция / механизъм | Одобрено поведение | Задължително се проверява заедно с |
|---|---|---|
| **R.E. — Rodeni Engine** | Единен вътрешен мотор; обединява Context Engine + Root Graph + Opportunity logic/model + privacy/permission/safety gates; не се дублира по градове | всички product flows; национален Root; Current Location; Context Bridge; visibility; opportunities; бъдещи локални общности |
| **Municipality Community Graph** | **Master §115:** community membership = canonical municipality; exact Root locality = precision/affinity signal вътре в community. Normal discovery: exact Root → same municipality → strong outside reason; active need/moment relevance може да изпревари чистата Root близост | official versioned locality→municipality mapping; Visibility/Opportunity gates; public aggregate; naming contract; **Sofia/Столична община има отделен задължителен research gate преди display/naming решение**; national brand остава отделен |
| End-to-end contract | `event → gate → reason → opportunity/queue → one clear action → result → next state → audit/privacy` | всеки user и Admin flow; explainability; failure/recovery |
| Context Engine | Комбинира Root, Current Location, временен контекст, активна нужда, accepted хора, permissions и „защо сега“ | Gate преди relevance; без opaque score и без filler |
| Opportunity | Кратка explainable стойност с една ясна причина и действие | current state, expiry/cooldown, permissions, next state |
| Progressive context | School, profession, guidance/help, openness, Travel и photo се искат след първа стойност, когато могат да отключат конкретна полза | Explain-while-asking, Next Best Question, data minimisation |
| Public world map | Публичен вход към места, държави, общности и privacy-safe агрегати | aggregate threshold, Visibility Contract, public hook, Context Bridge |
| Public hook | „А ти къде си на картата?“ → „Къде си сега?“ → „Откъде си?“ | privacy threshold, registration, onboarding continuity |
| Public aggregate | Реално community присъствие, включително `open_to_strangers=OFF`; не обещава самоличности | threshold 5, размерни нива, fixed filters, non-real-time update |
| Aggregate privacy | 0–4 се скриват в едно общо състояние; при 5+ се показват `5+`, `10+`, `25+`, `50+`, `100+` | всяка подгрупа отделно; без exact zero и arbitrary differencing |
| Aggregate eligibility | Само confirmed-email, completed-onboarding, confirmed-18+, canonical user-confirmed profiles; без pending/unresolved/deleted/suspended/banned/test | един account веднъж; OFF остава; stable snapshot; threshold се прилага след eligibility |
| Aggregate freshness | Root не изтича; Current Location участва до 12 месеца от последното user потвърждение | Travel не променя Current Location; expired current location се връща след reconfirmation и следващ snapshot |
| Public CTA | **Exact/safe-broader при потвърден Root:** `Продължи с тези места`, предшестван от одобрения §119 notice. **Suppressed при потвърден Root:** `Запази и продължи`. **Непотвърден Root с/без Current-only брой:** `Продължи към регистрация` плюс ясно `Мястото „[Root]“ остава непотвърдено, докато не бъде проверено.` | Current-only числото описва единствено избраната Current locality, не хора от pending Root; при pending suppressed няма обещание за запазен canonical Root. Registration boundary запазва статуса `непотвърдено`. Master §§96, 114, 119–120; няма обещание за незабавен човек или резултат. |
| Screen 1 reuse boundary | Запазва world map entry, minimal header и map interaction; премахва public people directory, ticker, exact counts/zero, people tabs и direct hook → auth | Master §91; няма public identities; само privacy-safe aggregate → Context Bridge |
| Public architecture „Лом ↔ България“ | **ОДОБРЕНО 25.09 + УТОЧНЕНО §§115–116:** една stable product identity + Лом origin/pilot + national Root; exact Root identity и municipality Community identity са отделни човешки нива; local community identity не е automatic site rebrand. Final national brand остава OPEN | Master §§100, 112, 115, 116; не генерирай механично `Родени в + municipality_name`; Sofia human display има отделен mandatory research gate |
| Screen 1 initial public state | **OWNER APPROVED + IMPLEMENTED IN REVIEW CANDIDATE:** human hook → explicit national Root scope → `Пилотна общност: Лом` initial map context → Current → Root → derived Community → privacy-safe result; no third input step | Master §§112, 114, 115, 116, 117; live/production untouched; visual/flow verification remains before WORK/Owner approval |
| Screen 1 Current Location step | Hook → same-screen mobile bottom sheet/desktop side panel → canonical `Държава` → `Населено място` → country focus → „Продължи към „Откъде си?““ | Master §94; private browser session; no GPS/IP/URL/analytics/public write/count; controlled lookup fallback |
| Screen 1 Root step | Current summary → „Откъде си?“ → national canonical Root search → `Сега`/`Откъде си` markers → „Виж какво показва картата“ | Master §§95, 118, 121: линия/км само като налични ограничени review demo примери, не production requirement или coverage gate; не са R.E. сигнал; unverified Root не дава exact result. |
| Screen 1 privacy-safe preview | Context summary → exact locality aggregate; ако exact е suppressed, първото естествено safe-broadening ниво е canonical municipality aggregate; иначе suppressed | Master §§84, 88, 96, 114, 115; всяко ниво самостоятелно минава eligibility + stable snapshot + threshold 5; OFF остава aggregate-only; exact CTA vs low-density CTA по §114 |
| Screen 1 recovery states | Loading пази map/context → human BG error → retry само на failed операцията → optional secondary continue without preview | Master §97; error ≠ 0–4/zero; session draft persistence; canonical Current requirement; publishable snapshot е backend-authoritative; Context Bridge остава pending/private |
| Screen 1 review prototype | `prototype-screen1.html` събира Screen 1 contract-а в отделен interactive demo flow | Master §98; demo data; `index.html`/Supabase/DB са непроменени; Owner mobile visual/flow approval е задължителен преди promotion или следващ screen |
| Prototype Release Gate | Hierarchy card → hard mobile floors → viewport/state matrices → three-second/readability evidence → independent controller pass | Master §99; technical pass ≠ mobile visual pass ≠ Owner approved; реален телефон не може да попадне в desktop layout само заради reported width |
| Registration | Email + password, минимум 12 знака, 18+, Terms + Privacy, email confirmation | Context Bridge, auth errors, existing account, session state |
| V1 age/safety | Registration, personalized matching, contact и chat са само за 18+ | backend enforcement; legacy `age >= 14` не е валидният launch contract |
| Контекстов мост | **V1:** Root + Current Location като private unconfirmed pending context. **FUTURE / неактивно за V1:** Pending Action/Need bridge за pre-registration user-written need/action | browser session, registration, email confirmation, validation, cleanup, fallback; Master §§85, 104, 106 |
| Minimum onboarding | Име/прякор → Откъде си? → Къде си сега? | ако Root/Current вече са въведени, те се потвърждават/редактират, не се искат от нулата |
| Explain-while-asking | Всеки въпрос казва защо се задава, каква полза отключва и какво следва | human question, benefit hint, input, forward cue, конкретен CTA |
| Root | User избира точно canonical населено място. То определя exact Root; municipality се извежда автоматично и определя community membership. **§116:** exact Root identity и Community identity се показват като отделни човешки нива; областта остава слаб резервен context | Master §§67, 70, 75, 115, 116; official locality→municipality mapping; Context Engine; privacy; Sofia special research gate |
| Current Location | Отделен signal от Root; §130 user-confirmed редакция/потвърждение, без автоматична промяна на нужда/Travel/accepted връзки; 12-месечен expiry не се отменя от failed save | public preview, Context Engine, Travel, privacy |
| Hybrid locality resolution | Fast local suggestions + explicit fallback + canonical locality identity | избрана държава, validation, cache, unresolved locality не дава exact-locality opportunity |
| School signal | Допълнителен context signal, не задължителен minimum onboarding field | може да участва в matching, без автоматично да се показва на stranger |
| Profession signal | Допълнителен capability/context signal, не автоматична оферта | progressive asking, visibility, hard separation from Services |
| Photo | Progressive trust/contact-readiness signal, не Context Engine изискване | upload safety, visibility, XSS/file validation, не е minimum onboarding field |
| Guidance/help capability | „Информация, съвет и насока“, когато user изрично го позволява | explicit need, real common reason, `open_to_strangers`, никога Service Engine |
| „За теб“ | Default след onboarding; максимум 3 актуални карти | „Чака теб“ → „Полезно точно сега“ → „Хора, които има смисъл да познаваш“ |
| „Чака теб“ | Най-високата одобрена група в „За теб“ | incoming requests и други действия, изискващи user решение |
| „Полезно точно сега“ | Текущи нужди, временен контекст и релевантни моменти | Travel, accepted хора, active need, permissions |
| „Хора, които има смисъл да познаваш“ | Само при силна, ясна и обяснима причина | Visibility Contract, `open_to_strangers`, block/decline, limits |
| Post-registration no-result resolver | Registered-only: waiting actions → active need/Travel → релевантни accepted хора → допустими strangers → privacy-safe context → една следваща стъпка | първо vs следващо влизане; safe aggregate vs suppressed 0–4; permissions; без filler; без разкриване кой gate е скрил човек |
| „Карта“ | Свободно разглеждане на места, общности и агрегати | никога свободен каталог на непознати |
| „Хора“ / „Твоите хора“ | Само accepted connections; търсене по име, релевантен временен статус и кратък unread indicator | никога discovery на непознати; без generic ranking/feed |
| „Ти“ | Лек control center за идентичност, Root, Current Location, временен контекст и permissions | не е дълъг dashboard; Travel „Пътувам“ се управлява тук |
| Visibility ниво 1 | Public user вижда карта и privacy-safe aggregates | без имена, снимки и индивидуални профили |
| Visibility ниво 2 | Registered stranger вижда кратка contextual card само при силна причина | не пълен профил; минимални полета; permissions/safety |
| Visibility ниво 3 | Accepted connection отключва комуникация | не отключва автоматично телефон, email, точен адрес или всички данни |
| `open_to_strangers` | Default OFF; управлява нов обикновен inbound contact; §131 успешно OFF не отменя получени pending и accepted; Travel-help permission остава отделно; unknown write се сверява | OFF остава в aggregate; outbound е възможен; accepted връзките остават |
| Connection pair | Максимум една active relationship за unordered pair A+B; §133 отпаднало основание приключва pending без пренасочване; не е decline и не нулира pause/block/rate; concurrent accept проверява authoritative state | atomic backend enforcement при implementation |
| Decline | 90 дни pause за същата двойка | след това нова заявка само при нова реална причина |
| Block | Отделен safety механизъм; прекъсва discovery/contact | не е „Премахни от моите хора“; само blocker може да unblock |
| Outbound limit | Максимум 5 нови outbound заявки за 24 часа във V1 | abuse prevention, atomic enforcement |
| Accepted connections | Стоят постоянно в „Твоите хора“ | в „За теб“ се появяват само при нов релевантен момент |
| Accepted preference | При конкретна нужда и равна релевантност познатият има предимство пред непознат | не отменя route/date/need relevance |
| Remove connection | „Премахни от моите хора“ прекратява accepted relationship | не създава автоматично block |
| Private chat | Само при accepted relationship | основен вход „Хора“ → човек → „Пиши“; не е постоянен tab |
| Messages indicator | В „Твоите хора“ може да има кратък индикатор за непрочетено | без preview feed на целия последен текст; privacy |
| Report | Отделно действие при човек/връзка и вход към safety process | не е block; staff scope; audit; exceptional chat access само при case |
| „Пътувам“ | Structured temporary context: От, До, дата/период, optional return и optional малка помощ; §132 edit потвърждава отново помощта, преоценява зависимите предложения/неприети заявки и затваря невалидните без пренасочване | автоматично изтичане; не е постоянен профилен факт; управлява се през „Ти“ |
| „Търся човек, който пътува“ | Active need: От, До, точна дата или явен период (§134); времево пресичане без скрито ±N разширяване | не се пита публично какво точно трябва; стартира се през „За теб“ |
| Travel matching | Маршрут → дата → допълнителна помощ → community context при равни кандидати | отделно travel permission; без превоз на хора |
| Community Guidance | Информация, съвет и насока | не е платена услуга и не влиза автоматично в Services |
| Notifications | По-строги от in-product показването | отделно permission; не се обещава push без разрешение |
| Future Services layer | National-ready, активира се локално; първоначално само Лом е ON, когато future Services етапът бъде изрично започнат | ИЗВЪН текущия community prototype; explicit user need, отделен Service Engine, minimum necessary transfer + explicit consent |
| Service request | `new → review → clarification → assigned provider → inspection → offer → client decision → execution → report → closed/declined` | Admin/Owner Action Queue; provider identity; community data не се копира автоматично |
| Admin/Owner | Най-висока application роля; управлява system/service/roles/infrastructure | protected staff auth, DB-backed role, audit |
| Moderator | По-ниска community/safety operational роля | няма role management, service/business, hard delete, infrastructure или general chat access |
| Admin/Owner exceptional access | Само при конкретен report/dispute/safety/security/legal case | минимален, audit-ван достъп; Moderator няма общ достъп |

## 4A. HISTORICAL OWNER PROCESS CHECKPOINT — 21.10.2026 (посоката §124 остава; NEXT е State §1B)

Довършва се логическият договор за целия основен път, преди финалното визуално шлайфане. Одобреният §123 onboarding води към първия реален `За теб` резултат; публичният диапазон не дава разрешение за показване на човек. Активният NEXT е §90 анализ на `За теб` по одобрения §75 приоритет и §87 no-result resolver, включително всички редове от decision matrix по-долу. После се затварят зависимите `Карта`, `Хора`, `Ти`, requests/Travel/recovery пътеки с отделни Owner решения. Няма автоматично разрешение за implementation, services или notifications.

QA дълг преди promotion: Screen 1 exact/broader/suppressed/unverified и registration; onboarding pending/missing/unverified/error/retry/blocked; 360/390/412 px, първи viewport и CTA, focus/touch/contrast, privacy и човешка полезна уникалност. Syntax/data ≠ visual PASS ≠ WORK approval ≠ Owner final approval. Виж Master §124 и State §1B.

## 4B. HISTORICAL APPROVAL SNAPSHOT — 16.11.2026, Master §§125–126 (текущият contract остава)

Зад `Посочи нужда` V1 има structured Travel (§73) и частна Guidance нужда (§§69/71): едно canonical място и тема, до една активна нужда, 30 дни след изрично потвърждение, редакция/приключване, честен no-match/status. R.E. преглежда първо релевантен accepted човек, после допустим непознат с доброволен Guidance signal и inbound ON. Единствено изричното действие изпраща нормална единична connection request; няма директен чат преди accept, автоматичен routing, публичен въпрос, broadcast, push или Services. Re-evaluation е само scoped и in-product; expiry/recovery и всички account/18+/block/decline/limit/permission gates са задължителни. Ако reliability липсва, по-лек вариант се връща за Owner решение, а 30-дневният flow не се пуска частично. Копие, visual, schema/RLS и production са отделни gates. Първоначалната проверка на 16.11 е видяла INACTIVE, но по-късно Owner е разрешил restore до ACTIVE_HEALTHY и view hotfix; това не е нов runtime статус. Актуалният исторически provenance и оставащите gates са State §1B/readiness audit. NEXT: first-entry `За теб` contract → ограничен demo review flow → WORK audit → Owner review.

## 5. Задължителен ред преди резултат или empty state в „За теб“

Преди да се заключи, че „няма какво да се покаже“, се проверява целият актуален контекст:

1. Има ли нещо в **„Чака теб“**?
2. Има ли активна нужда?
3. Има ли активно **„Пътувам“**?
4. Има ли активно **„Търся човек, който пътува“**?
5. Има ли друг временен контекст?
6. Има ли релевантен accepted човек?
7. Има ли допустим непознат със силна причина?
8. Как влияят `open_to_strangers`, block, decline pause и outbound limits?
9. Има ли privacy-safe aggregate или Map стойност, която остава полезна?
10. Само ако няма релевантно действие или резултат — коя е една най-полезна следваща стъпка?

**„Няма допустим непознат“ не означава автоматично „За теб е празно“.**

## 6. Задължителна decision matrix преди ново предложение

Всяко предложение трябва изрично да е проверено поне в тези състояния:

| Състояние | Какво трябва да се провери |
|---|---|
| Public, без регистрация | Каква стойност получава без identity disclosure? |
| Registration започната | Запазва ли се контекстът безопасно? |
| Email потвърден, onboarding незавършен | Какво се потвърждава и какво липсва? |
| Onboarded, без активна нужда | Има ли смислена стойност без generic feed? |
| Има входяща заявка | Получава ли „Чака теб“ приоритет? |
| Има accepted хора | Проверени ли са преди да се обяви empty state? |
| Има активно „Пътувам“ | Следва ли решението маршрута, датата и помощта? |
| Търси пътуващ | Следва ли решението маршрута и датата на нуждата? |
| `open_to_strangers=OFF` | Запазени ли са aggregate и outbound правата без inbound exposure? |
| Declined pair | Спазва ли се 90-дневната пауза и новата причина? |
| Blocked pair | Прекъснати ли са discovery и contact? |
| Няма допустим stranger | Проверени ли са waiting, need, travel и accepted контекстите? |
| Малка публична група | Спазени ли са threshold 5 и размерните нива? |
| Loading/error/expired session | Има ли ясен recovery path без загуба на контекст? |
| Unresolved/ambiguous locality | Не се ли използва като точен факт преди canonical resolution? |
| Photo/school/profession липсват | Получава ли user първа стойност без принудително „пълен профил“? |
| Service intent | Остава ли отделен от community guidance и иска ли explicit consent? |
| Staff action | Спазени ли са Admin/Moderator границите и audit trail? |

## 7. Какво още НЕ е заключено

- **Community Identity Naming Contract — OWNER APPROVED (§116):** exact Root identity + municipality Community identity са отделни човешки нива; Sofia/Столична община остава отделен mandatory research gate;
- точният Context Engine ranking/cooldown;
- точната Next Best Question логика;
- окончателният screen-by-screen layout;
- точните DB/RLS/schema промени;
- security remediation implementation;
- окончателният notification delivery contract.

Тези точки не се попълват по предположение.

Те не блокират текущия screen-by-screen community prototype contract. Services UI/flow също не е текущ blocker, защото е изрично отложен до future Services етап.

## 8. Legacy поведение, което не управлява новите решения

Текущият код съдържа историческо поведение, което трябва да се проверява, но не е продуктов source of truth:

- magic-link като основен auth;
- `age >= 14`;
- свободен текст `travel_status`;
- суровото име/семантика `willing_to_help`, когато се представя по-широко от одобрения Community Guidance contract;
- широк public browse на хора;
- стари CTA текстове;
- стари профилни форми и navigation.

Одобрените Master/State contracts имат предимство.

## 9. Задължение за поддръжка

Когато Owner одобри нова функция или промени съществуваща:

1. актуализира се Master;
2. актуализира се `PROJECT_STATE.md`, ако се променя checkpoint/NEXT;
3. актуализира се този dependency map;
4. проверяват се зависимите функции и user states;
5. едва след това се преминава към следващо решение или implementation.

Не се разчита на паметта на текущия чат.


## Screen 1 distance context — historical §118, limited by Owner §121 (27.09.2026)

`Current + Root canonical coordinates → local geographic distance → map/context presentation`.

Този слой:
- НЕ променя Root → Municipality Community mapping;
- НЕ участва в Opportunity ranking или visibility gating;
- НЕ добавя third Community point към личната карта;
- НЕ използва routing API;
- се показва само когато има надеждни geographic coordinates;
- след onboarding се използва само при реална контекстова полза, не като постоянна метрика.

§118 е предвиждал разстоянието като контекст. Действащият §121 спира ръчното разширяване и production изискването; Root/Current/Community/R.E. работят независимо. **Наличните надеждни demo километри не са премахнати**: при exact резултат могат да помогнат човекът да усети „далеч от Корена, но тук има общност“ (§122). Без географски координати пропускаме километри, не общностната стойност. Въвеждане на километри като production функция — само след отделно Owner решение, ако основният locality contract естествено осигурява надеждни идентификатори и координати без значим допълнителен разход.
