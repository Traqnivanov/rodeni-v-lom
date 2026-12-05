# WORK предложение — свързано довършване на community продукта

**Дата:** 04.12.2026
**Статус — 05.12.2026:** B preparation и C technical package са подготвени в §§8–14 като WORK предложение; C0 DB baseline вече е verified след `@Supabase`; full Auth config/test target са pending, виж `review/supabase-v1-readiness.md` follow-up. Package A е разрешен от Owner за review и реализиран като общ локален simulator върху наличните две демота; evidence: `review/package-a-verification.md`. B/C/D са delivery план с неизменени отделни decision/release gates, не blanket implementation/backend/production approval.
**Baseline:** `work/registered-onboarding-review` @ `8fda465c897d800c4b54bc0d3d2d3c7464f168b5`.
**Основа:** State §1B, Dependency Map, Master §§43/48/51–57/60–90/115–136 и `review/community-logical-completeness-audit.md`.

## 1. Какъв общ резултат търсим

Човек пренася своя контекст през потвърден onboarding към „За теб“, задава нужда или вижда допустима причина, сам изпраща заявка, другият решава, взаимно приетата връзка се появява в „Хора“ и позволява чат. Разглеждането на „Карта“, промяната през „Ти“, Travel, expiry и recovery използват същото актуално състояние. Няма изгубен контекст, паралелни истини или действие по вече невалидна причина.

Това е еволюция върху наличното. Етапите по-долу са зависими части на един delivery plan с обща scenario matrix; не са независими минипродукти или последователност от гласувания на вече одобрени правила.

## 2. Решения, мислене и промени

| Ниво | Как се използва |
|---|---|
| Одобрено | §§123/125–135 и по-високите договори управляват текущото поведение; не се отварят наново без конкретен конфликт или по-силно доказателство. |
| Идея / анализ / тестова хипотеза | Пази се като материал за мислене; не се превръща в implementation, забрана или launch requirement само защото е в Master. |
| Оставащ реален избор | Описва се конкретно с полза, засегнати преходи, цена и една препоръка; не се маскира като техническа подробност. |
| Техническа реализация на одобрено | Изпълнява се в разрешения пакет; не се иска Owner да решава всеки handler, модул, padding или retry implementation. |
| Доказана по-силна посока | Текущото решение остава до Owner решение; представят се печалба/загуба/зависимости. Няма нито сляпо пазене на старото, нито тихо подменяне. |

## 3. Последователност и общ критерий за приключване

| Етап | Резултат, който се преглежда | Условие за приключване |
|---|---|---|
| A. Свързан registered review flow | Наличните onboarding и За теб демота работят като една пътека с четирите действителни секции и одобрените context/need/request/Travel/recovery transitions. | Същият човек/контекст преминава всички сценарии от §5; няма функционален край в средата. Демо/gates са честно обозначени. |
| B. R.E., progressive контекст и safety/Owner completeness | Ясно място на school/profession/photo/Guidance, selection/cooldown/NBQ и минималния report/account/Owner процес; оставащите съществени решения са извадени в краен списък. | Всеки включен сигнал има причина/контрол/видимост, всяко safety действие има резултат и actor. Няма speculative сигнали или нерешени политики, прикрити като код. |
| C. Реална система в отделно разрешена тестова среда | Съгласувани frontend + Auth/API/DB/RLS, canonical места/aggregate snapshots, нужди/Travel, pair/block/decline/rate и accepted chat. | Положителни и отрицателни тестове за account isolation, permissions, expiry, races и idempotent recovery; демото е заменено с проверими реални операции. |
| D. Общ end-to-end и финален polish | Цялата пътека на 360/390/412, keyboard/focus/touch/contrast, first viewport, човешки copy и единен visual language. | Потвърдени logic/technical/visual резултати поотделно; поправките не нарушават upstream/downstream scenarios. |
| E. Owner release решение | Конкретен проверен build, обобщени ограничения, coordinated promotion/rollback план. | Отделно Owner разрешение за main/live/Supabase promotion. |

Четимостта, privacy и основната използваемост се пазят по време на изграждането; „polish по-късно“ не означава умишлено счупен или нечетим междинен flow. Етап B може да се анализира, докато A се изгражда, но нерешено правило не се внедрява по предположение. Етап C изисква отделно разрешена среда; този документ не го създава.

## 4. Пакет A — точен първи обхват за изпълнение

Исторически прекъсвания преди Package A (поправени в review; актуално evidence: `review/package-a-verification.md`): onboarding завършва с „Следва За теб“, без преход; второто демо има hardcoded Root Лом/Current Мюнхен и собствен state; четирите navigation елемента са `span`; waiting сценарият изрично не изпълнява accept/decline; личното „Пътувам“ и §§130–135 не са свързани в общ flow. Това са implementation gaps, не нови продуктови въпроси.

| Файл / граница | Предложена работа |
|---|---|
| `prototype-registered-onboarding-review.html` | Запази валидните pending/missing/unverified/error/blocked сценарии. След изрично потвърждение прехвърли потвърдения demo контекст към основния registered review кандидат. |
| `prototype-for-you-need-review.html` | Развий съществуващия кандидат: действителна navigation към За теб/Карта/Хора/Ти, Guidance/Travel status/manage, request/accept/decline, accepted-only demo chat, context/permission changes и recovery. Не създавай трета паралелна product demo версия. |
| `review/registered-review-state.js` — предложен нов лек модул | Един общ demo state/transition boundary за потвърден контекст, нужда, лично пътуване, request/relationship, permissions и simulated auth. Без реален token/credential, network write, full people dataset или production claim. Няма нов framework/third-party dependency. |
| `review/registered-review-scenarios.js` — предложен нов fixture/harness | Предварително определени допустим/недопустим/empty/error/expiry/concurrency сценарии за същия state layer. Fixture selector не е R.E. algorithm или доказателство за реални permission gates. |

Точната структура на леките модули е implementation choice в одобрения пакет, а не повод за нова продуктова секция. Existing UI може да бъде refactored само колкото е нужно за общия flow. Copy/layout са review candidate, не финално Owner visual approval. Стари review примери с Лом не стават национално hardcode правило.

Registered „Карта“ използва само допустимите demo агрегати и собствен избор на място по §128; не презаписва личните места. Screen 1 source, география, release и QA остават в отделната му линия — не се копира стар вариант или whole branch върху новия. Интеграционната граница се описва с минималния pending контекст от §85; свързването с реален public/auth flow е за C.

### Извън пакет A, но видимо в общия delivery scope

- Няма real Auth/DB/RLS, нови Supabase операции, реални съобщения, private data или real matching. Не се твърди, че simulator-ът доказва тези механизми.
- Няма нова ranking формула, cooldown стойност, автоматичен NBQ prompt, session lifetime или „Запомни ме“ по догадка. A използва именувани fixtures и оставя тези зависимости видими за B/C.
- Няма нова платена услуга, commercial lead, notification trigger/push, human routing, geo import/km coverage или нов national brand.
- Progressive school/profession/photo/Guidance и Owner/safety не са изтрити: те са изрично B/C, с проверка на наличния approved/legacy capability преди разширяване. A не се обявява за цял завършен проект.

## 5. Една scenario matrix за всички етапи

1. Pending Ковачица + Мюнхен → review/edit → изрично потвърждение → За теб: Root остава Ковачица, Community е отделно Лом; няма внезапна подмяна с hardcoded Root Лом.
2. Missing/unverified/blocked/error: няма trusted запис или фалшив success; поправка/retry връща в същата пътека.
3. Няма допустим човек: safe aggregate и suppressed са различни без скрит брой; една полезна стъпка. Няма повторен no-result въпрос върху активна нужда.
4. Guidance: едно място/тема → преглед/потвърждение → active/manage/finish/30-day expiry; без auto request и без анализ на private chat.
5. Travel need: правилна посока и точна дата/явен период. Лично Пътувам е отделно в Ти; промяна на маршрут/дата изисква повторно потвърждение на помощта; невалидни dependent requests приключват.
6. Incoming е в Чака теб, outgoing е статус. Accept → accepted ред в Хора и допустим чат; decline → pause; obsolete не е decline; block/remove не оставят работещ stale chat.
7. Карта не променя Root/Current; Ти ги променя след потвърждение, без да пренаписва отделна need/Travel/accepted връзка; public snapshot не се симулира като мигновено personally computed число.
8. Общ inbound OFF, отделно Travel permission, existing pending и accepted се държат по различните си договори. Block/decline/rate не се нулират от edit/expiry/relogin.
9. Unknown submit, double click, accept/expiry/block race, same-account relogin, друг account и explicit logout: без duplicate/replay/cross-account draft или възкресен stale контекст.
10. Всяка завършена промяна се проверява през вход → действие → резултат → следващо състояние и връщане назад; не се приема по screenshot на изолиран екран.

На A това са симулирани flow проверки; на C — реални backend/security проверки; на D — цялостни mobile/interaction проверки. Резултатите не се подменят един с друг.

## 6. Оставащи действителни решения и оценка по критериите

Краен текущ регистър: exact R.E. ranking/cooldown/NBQ; session persistence/„Запомни ме“ и staff auth detail; Travel safety; незатворените progressive/safety/account/Owner преходи след сверка с наличните договори; Sofia naming и §122 Screen 1 copy. За всяка точка първо се проверява дали вече има решение — няма автоматичен нов contract на всяка подточка. Canonical/API/schema/RLS решенията се проектират в C и не са разрешени live mutations.

**Човешка полза:** един непрекъснат път от личния контекст до полезно действие и неговия резултат. **Жив:** need/moment/context events променят актуалната възможност, без фалшива активност. **Уникален:** оценява се свързаното поведение при четирите сценария Лом/Ковачица/Варна/low density, без твърдение за световна изключителност; switch/форма/карта сами не доказват уникалност. **Яснота/mobile:** три секунди за задача/причина/действие, нормален четим текст и ясна навигация. **Privacy/safety:** shared rules и авторитетно състояние в реалната система. **Лекота:** reuse на HTML/CSS/JS и общ state/gates слой, без framework или отделен engine по град.

## 7. Контрол без работа на парче

Един активен пакет и една работна review линия. Owner решава новата съществена логика и scope; WORK контролира зависимостите и доказателствата; implementation не изисква Owner като куриер на дребни задачи. Няма автоматично multi-agent делегиране.

Всяка нова идея се проверява спрямо целта, но не прекъсва текущия пакет, освен при реален blocker, риск или изрично Owner пренасочване. При такъв случай се описва impact върху целия flow. При завършен пакет има един checkpoint: какъв сценарий вече работи, как е проверен, какво още липсва и точният NEXT. Следващ пакет не започва от нова база.

**Историческо предложение за първо изпълнение (вече реализирано в review):** пакет A като едно свързано review разширение по вече одобрените договори. Това не е разрешение за main/live/Supabase. Резултатът за Owner е една проходима demo пътека със scenario evidence и ясни оставащи B/C зависимости — не нов документ вместо реализация.

## 8. B — краен регистър след подготовката за реална реализация, 05.12.2026

**Статус:** WORK анализ и конкретен технически пакет след Owner „Ок работи“. Списъкът е проверен; отворените решения в него НЕ са одобрени с възлагането на анализа. A + §136 остават действащият review checkpoint. B не е обявен за whole-product PASS. Нов документ за всяка подточка не е необходим: този пакет е единният активен план.

### Вече затворено — не се гласува отначало

- Auth: email + password, минимум 12 знака без задължителна комбинация, show/hide, 18+ и Terms/Privacy, email confirmation, reset-password (§§56–57). Legacy magic link не е одобреният основен вход. По-старото общо изискване за password confirmation не добавя мълчаливо ново поле към точния §57 registration contract.
- Minimum onboarding: display name → canonical exact Root → Current → explicit confirmation; unverified/pending не е trusted и не участва в matching/counts (§123). School/profession/photo не са задължителни.
- §70 Root tiers; §§71/126 accepted preference, gates и обяснима причина; route/date имат предимство при Travel. Не се преизмисля numerical score.
- General inbound OFF, отделно travel-help permission, 5 нови outbound / rolling 24h, 90-дневна decline пауза И нова реална причина след нея, unordered active pair, explicit accept, block приоритет, accepted-only chat (§§51–52/69–81/130–134).
- Guidance: една активна, едно място/тема, 30 дни от explicit confirmation; лично Пътувам е отделно, с доброволна помощ/връщане; точен date/period overlap, без скрит ±N (§§72–73/125–126/132–134).
- Report е staff action-needed item; Owner/Moderator матрицата и exceptional case-specific chat access с audit са определени (§§43/48/54–55). Не се иска повторно одобрение на самите роли.
- Presence ≠ contactability, no contact now ≠ nobody here; липсата на човек не изтрива допустимия community context, а unsupported/suppressed не доказва наличие (§136).

### Оставащи осем групи — статус и конкретна последица

| ID | Какво остава | WORK препоръка за Owner review; не е имплементирана | Какво блокира |
|---|---|---|---|
| B1 | Travel safety и точният брой едновременно активни travel-seeking needs | Запазваме одобрените доброволни категории помощ и забраната за превоз на хора от §125. Предложение: без опасни/забранени или непознати за пътуващия предмети, без courier/payment workflow; при съмнение човек отказва/сигнализира. Един активен travel search, редактиран след preview/confirmation, е най-лекият V1 кандидат. Това последното е предложение: §126 налага лимит само за Guidance; едното travel поле в simulator не е DB разрешение. | Реално Travel create/request/help; не блокира подготовката на Auth и canonical context. |
| B2 | Session lifetime / Remember me и exact staff authentication | Една обща Auth decision table. Кандидат за обсъждане: ordinary max 30 дни / 7 дни inactivity, без отделна Remember me опция; staff max 8 часа / 30 минути inactivity + MFA и допълнителна проверка при exceptional access/critical actions. Това са WORK предложени стойности, не исторически правила. Не се приема provider default за одобрен договор и не се купува план по предположение. | Реален session/recovery acceptance и staff release; текущото demo не ги доказва. |
| B3 | Exact R.E. tie ordering, opportunity-dismiss cooldown и automatic Next Best Question | Запазваме одобрените root/utility/accepted tiers. Не измисляме scoring weights или cooldown. Изработват се reason-family fixtures с две еднакво релевантни лица и едно missing-context предложение; Owner избира само оставащото поведение. Request decline 90 дни е отделно и вече затворено. Optional manual context controls не изискват автоматичен NBQ engine. | Final personal-selection/dismiss/automatic-prompt implementation; не блокира таблици, privacy boundary или registration. |
| B4 | Пълната report → staff result пътека, user deletion/recovery и retention | Предложен minimal workflow: explicit report → receipt → staff queue → review/escalation → recorded outcome. Reporter вижда собствения receipt/status, не staff notes/чужди reports. Account deletion първо спира eligibility/contact, после изпълнява одобреното отделно правило за Auth/данни/снимка/chat/audit/case preservation. Не се добавят retention срокове или основание за четене по догадка. | Реален report/account lifecycle и official community release. Правата от §§54–55 не са отворени наново. |
| B5 | Exact collection/display mapping за progressive school/profession/photo/Guidance | Одобреният принцип е optional, след първа стойност, explain/skip/edit, без public каталог. Препоръка: вторични controls през Ти, отделен Guidance signal; photo е trust, не ranking. Existing Lom school options не стават автоматично национален school registry. В минималния onboarding няма нови полета. Всеки използван сигнал получава allowlist за чужда видимост; при липса на одобрен display field не се връща raw profile. | Включването на съответния сигнал в реалния подбор/профилен preview; не блокира minimum onboarding. |
| B6 | Canonical locality source/version, worldwide Current resolution, Sofia human naming и Brussels identity | Технически кандидат за Bulgarian Root/municipality mapping е NSI EKATTE/НРНМ; виж §14. UI показва exact Root и отделна municipality Community. Sofia display е Owner naming решение; Brussels alias не се слива без entity verification. Worldwide resolver contract се фиксира преди интеграция; няма автоматичен GeoNames/km import. | Национално canonical onboarding/aggregate publication и съответните naming/entity cases. Не се замества с осемте demo IDs. |
| B7 | Screen 1 exact copy/hierarchy и финален visual freeze | Продължава се от `work/screen1-current` @ `6cce5f45a579265405b7bed8caabfb2a578ed9c0`; пазят се одобрените Сега/Корен + отделна Общност и reference icons. Не се рестартира и не се копира целият branch. | Public promotion/final D, а не isolated backend foundation. |
| B8 | Актуална backend baseline, изолирана test среда и разрешения за изпълнение | Най-напред отделно разрешен read-only inventory на известния project `mqilvavuzbsscsfhtuub`, без restore/SQL writes/настройки или извличане на лични записи. След това се назовава точната test среда, budget ако има и списъкът разрешени mutations. | Всякаква реална remote Auth/DB/RLS/Storage работа. Последната налична инфраструктурна проверка е 16.11, не текущ health факт. |

Това е краен текущ регистър, не обещание, че нов технически факт никога няма да изисква корекция. Нов въпрос се добавя само с конкретен засегнат сценарий/доказателство, не с нова поредица от общи одити. Future Services, push, human routing, mass geo/km и национална school база не се превръщат в launch blockers.

## 9. C — конкретна архитектура и повторно използване

**Статус:** техническо предложение за изпълнение след разрешена test среда. Това не е приложена schema или работещ backend.

Запазваме леките HTML/CSS/JS екрани и текущата свързана пътека. Реалната система заменя simulator state с server-authoritative snapshots/actions през един adapter. Browser не решава eligibility, permission, rate, age, staff role или валидността на request. `review/registered-review-state.js` остава fixture/oracle за сценарии, не security implementation. Няма нов framework или трети consumer prototype.

### Точни кодови граници

| Съществуващ файл/източник | Какво използваме | Какво заменяме или ограничаваме в бъдещия integration commit |
|---|---|---|
| Screen 1 working file от отделната линия | Одобреният map/context layout и реалните input/result/error states | Само pending-context/aggregate/registration adapter след source comparison; не whole-branch merge. Неговият session key е `rodeni-work-screen1-c2`; не е същият като registered demo key. |
| `prototype-registered-onboarding-review.html` | Canonical review/edit и explicit confirmation UX | Hardcoded demo choices → resolver; confirmation → authenticated idempotent API save; без forced `demo-a` login или demo redirect bypass. |
| `prototype-for-you-need-review.html`, `review/registered-review-ui.js`, CSS/map | Четири секции, presence/person разлика, status/action hierarchy | Model callbacks → async adapter, independent loading/error states и authoritative rerender; fixtures/scenario controls излизат от deployable runtime. |
| `review/registered-review-state.js` и двата scenario harness-а | Regression expectations и synthetic fixtures | Не се deploy-ват като продукционен authority или пълен people dataset. |
| `account.html` | Преглед на existing capabilities/fields, BG UX helpers | Legacy magic link, 14+ form, public row matching, auto-accept при reciprocal pending, delete-as-decline/unblock и директни connection mutations не се reuse-ват като V1 правила. |
| `razgovor.html` | Escaping, message dedup/display като helper code | Accepted проверката в browser и старият public-profile read не са достатъчни. Read/send/realtime authorization се заменят координирано; blocked/removed state спира достъпа на сървъра. |
| `photo-upload.js` | Чистото image compression logic може да се reuse-не | `getPublicUrl()` и upload към стария bucket не доказват разрешена видимост. Private avatar access/ownership/remove се реализират отделно; известен публичен URL не се третира като защитен с RLS. |
| `supabase-config.js` | Само наличието на browser-safe publishable key като pattern | V1 test runtime получава explicit allowlisted test URL/key; никога silent fallback към production project. Secret/service-role key не влиза в frontend. |
| `index.html`, `country.html`, public ticker/help lists | Единствено audit/integration inventory | Anonymous raw `public_registrations` reads и публичните конкретни хора се заменят с разрешени агрегати в същия coordinated promotion. Не ги променяме сега. |

Бъдещи файлове в **същия review клон**, само след необходимите разрешения: `runtime/community-api.js` (един adapter), `runtime/auth.js` (signup/login/confirmation/reset), `runtime/context-bridge.js` (private pending + canonical mapping), `runtime/app.js` (reuse на registered UI), `staff/index.html`/`runtime/staff.js` (отделна роля), `supabase/migrations/<timestamp>_v1_*.sql`, `supabase/tests/v1_*` и `tests/v1-e2e.*`. Това са предложени paths, не вече създадени/тествани модули. Final `index.html` promotion е отделният E gate. Не се прави замяна на файлове в main/live при подготовката.

### Предложен минимален data model

Точните ALTER/CREATE/grants се изписват след актуалния schema inventory. Не се изтриват/пресъздават legacy записи на сляпо.

| Граница | Полета/ключове и invariant |
|---|---|
| Canonical geography | `localities(source,source_id,country_code,municipality_id,label,version)`, reviewed aliases; Root е BG locality, Community е derived municipality. Stable IDs се мапват изрично от demo/legacy strings, не по label equality. |
| Identity/profile | Един owner на Auth identity; confirmed email, explicit 18+ confirmation/Terms versions, completed onboarding, canonical Root/Current + confirmed timestamps, account state. Не се изисква публична точна възраст. `age_consent=true` от legacy не се обявява за доказан 18+. |
| Permissions/capabilities | General inbound default false; отделен доброволен Guidance signal и отделни travel help categories. Progressive fields са private by default с approved contextual projections, не public row view. |
| Needs | Owner, type, canonical place/topic или explicit route/date interval, version, confirmation/expiry/status. Само Guidance има вече одобрен unique active-per-owner constraint; travel-search cardinality чака B1. |
| Personal trips | Owner, explicit route/date, optional return leg, help selection/confirmation, version/status. Не пише Current; няма втори legacy free-text active източник. |
| Connections/requests | Canonical unordered pair identity + direction на конкретния request, explicit lifecycle/reason origin/version/snapshot. Separate directional block records; decline history с 90 дни и проверка за нова реална причина след това; outbound ledger, който withdraw/edit/logout не изчиства. |
| Messages | Accepted relationship + current account/block authorization, sender ownership, client operation ID за dedup. Private body не е R.E. input. Read, send и reconnect/realtime се проверяват отделно. |
| Public snapshots | Approved cell/scope, band, snapshot ID/as-of/publishability; raw counts са private. Publisher филтрира eligibility преди threshold и проверява approved exact/broader family за small-group inference. Няма arbitrary subset/filter API. |
| Operations/recovery | Owner-scoped operation key + payload hash + authoritative result; context revision и scoped event/outbox за re-evaluation. Actor се извежда от verified session, не от body `user_id`. |
| Safety/staff | Reports/cases, DB-backed staff roles, restrictions, separate audit. Case reason/target/minimal scope е задължителен преди exceptional message access; няма browse-all-chats endpoint. Delete/retention wiring чака B4. |

Планирани integrity/index boundaries: unique Auth owner; canonical locality foreign keys; unique unordered pair identity и отделна request history; owner/status и expiry indexes за needs/trips; само Guidance unique active-per-owner; sender/time index върху outbound ledger; directional block keys; participant/connection/time за messages; snapshot scope/version indexes. Confirmed geometry/community mapping не се извежда чрез свободен текст. Query plan и RLS index coverage се проверяват след реалния schema diff, не се добавят произволно всички възможни индекси.

Need/trip expiry се проверява при всеки read/action със server time, а cleanup job само обслужва съхранението. Забавен job не прави expired контекст валиден. Current freshness е 12 календарни месеца от explicit confirmation; Root не изтича. Датите на travel са explicit calendar dates/periods, не implicit ±N или timestamps, променени от browser timezone.

## 10. C — bounded API, RLS и атомарни действия

### Минимален interface за adapter-а

Имената са предложение; реалните RPC signatures се фиксират с migration diff. Нито една функция не съществува по силата на тази таблица.

| Операция | Вход/изход и server проверки |
|---|---|
| Auth methods | Signup / password login / confirm email / request reset / reset / logout чрез одобрения provider flow. Provider errors се превеждат безопасно на BG; няма trusted профил преди confirmation/onboarding. |
| `bootstrap` | Връща authoritative account/onboarding/context/permissions и версии; guards за unverified/incomplete/restricted/session. Няма чужд draft или people dump. |
| `resolve_locality` | Canonical candidates + country/source/municipality identity; unresolved Root остава pending. Няма automatic equivalence за alias/entity съмнение. |
| `read_community` | Само approved fixed scope/snapshot; tagged `publishable` / `suppressed` / `unavailable`. Publishable: band/scope/place/snapshot; никога raw rows/count/contactable count. Грешка не връща fabricated suppressed. Pending контекст не е eligible запис. |
| `save_onboarding`, `save_context` | Canonical validation, actor/session/email/18+ gates, explicit revision/operation key; записът не променя отделна need/trip/relationship. |
| `read_for_you`, `read_people` | Independently tagged community/personal results; incoming → active context → relevant accepted → eligible stranger, с обяснима причина. People само accepted. Peer rows са минимална contextual projection; не цял `registrations` запис. |
| `save/finish_need`, `save/cancel_trip`, `save_permissions` | Ownership/revision/current eligibility и idempotency; invalid dependent pending стават obsolete, а accepted остава; route/date edit reconfirms help; general OFF не отменя travel permission. |
| `preview_request`, `send_request` | Preview показва само минималното за получател/причина/споделяне. Send отново изчислява authoritative eligibility/reason, permission, pair/block/decline/rate; preview не е трайно право за send. |
| `respond_request`, `withdraw`, `remove_relationship`, `block/unblock` | Един transaction, текущ state/revision, правилен actor и направление, същите safety gates. Няма reciprocal auto-accept или възстановяване на relationship чрез unblock. |
| `read/send_messages` | Sender/participant, accepted, account state, no block, valid session; authoritative message identity. Event delivery не е authorization за повторен read. |
| `save_progressive`, `avatar_*`, `submit_report`, `request_account_deletion` | Ownership/allowlist/consent и одобреният B4/B5 lifecycle; no public avatar list/URL shortcut, no inference от чужди reports. |
| `staff_queue`, `staff_case_action`, `exceptional_case_read` | Current DB role + staff auth gate, allowed target/action, case-specific scope, audit. Moderator няма role management/hard delete/общ chat access; личен block не се отменя от staff. |

Browser използва publishable key + verified user session. Данните са default-deny: собствен private profile/need/trip, scoped relationship/message reads и отделни public aggregate projections. Direct `registrations`/`connections`/`messages` mutations не могат да заобиколят invariant-а. За protected mutations: малки exposed SECURITY INVOKER wrappers → private server functions с фиксиран `search_path`, explicit actor/gates и ограничени grants; тези private helpers не са изложен Data API schema. Изборът и проверката на grants е част от migration review, не копиране на старите SECURITY DEFINER функции. Service credentials остават само в доверени backend задачи с explicit authorization; не заместват RLS proof.

### Един request transaction, не поредица от browser writes

1. Провери verified actor/session/account; operation key е scoped до actor и operation. Same key + различен payload е conflict. Same key + вече committed действие връща сверено текущо състояние, без нов send или нов rate debit.
2. Lock-вай засегнатите account/pair ресурси в един и същ ред във всички send/accept/block/restriction пътища. Serialize outbound budget за sender и unique unordered pair. Не се разчита на client debounce.
3. Re-read eligibility, reason origin/version/expiry, current permission и block, decline pause + реална нова причина, rolling 5/24h budget. Стар preview или client-supplied reason не е authority.
4. Commit на request + outbound ledger + operation receipt в един transaction. Reverse request race връща existing pair/pending state, не auto-accept.
5. При lost response клиентът първо reconciles operation receipt/current state след same-account login. Не replay-ва автоматично. Different account няма чужд draft/receipt. Стар receipt за вече blocked/obsolete действие не се показва като актуален success.

Block/restriction/expiry се проверяват при действие, дори UI да е отворен отпреди. ForYou/community read errors остават отделни: наличният общностен контекст не доказва, че personal lookup е приключил успешно. При technical failure се пази draft, retry-ва се само failed операцията и не се показва „няма хора/възможност“ като заместител.

## 11. C — изпълнителски ред с конкретни acceptance gates

Една пътека, един deployment candidate. Всяка порция завършва с работещ frontend ↔ server резултат в test средата. Няма нов независим consumer demo.

| Порция | Конкретна работа | Доказателство за завършване |
|---|---|---|
| C0 — разрешен read-only preflight | Сверка на current project/plan/auth/schema/migration ledger/policies/functions/buckets/realtime/redirects и налична изолирана среда; проверка на metadata без private row export или secret/config credential values. Backup/restore процедурата се описва; не се прави restore. | Датиран schema/config fingerprint + точен test target + разлика спрямо 16.11 + concrete mutation list за отделно разрешение. Няма current-health claim преди тази проверка. |
| C1 — test foundation + public boundary | Versioned additive migrations/RLS/grants в назованата среда; canonical IDs; public raw-profile access заместен с approved snapshot boundary; deployment config отказва production target. | Anonymous raw rows/файлове недостъпни; supported positive/suppressed/error aggregates; national Root contract, без pending/test включване. |
| C2 — real Auth → onboarding → same-context За теб | Registration/password/confirmation/reset; context bridge; minimum onboarding; server context save; simulator persistence заменена с bootstrap/revision flow. | Два тестови акаунта, два browser context-а; Ковачица остава Root, Лом Community; missing/unverified/different-device draft fallback и denied unconfirmed/under-18 states. |
| C3 — intents + scoped R.E. | Needs/trips/capabilities/permissions, expiry at read/write, scoped invalidation/outbox; approved reason tiers и peer projection; B1/B3/B5 choices заключени преди съответния feature. | Реални route/date overlaps, accepted preference, нуждите/пътуването независими от Context edit; community присъства и без contactable result. Без фиктивен fixture човек. |
| C4 — requests → accepted → chat | Атомарни request/respond/block/remove/decline/rate операции, message access/send/realtime, session reconciliation. | Same/reverse pair races, rate race, stale preview, lost response, duplicate retry и block-after-accept не могат да заобиколят правилата. |
| C5 — progressive + account/safety/Owner | Approved optional controls и private avatars; report/case/restriction/deletion path, staff boundary и exceptional access audit. | Ordinary/Moderator/Owner отрицателни и положителни тестове; deleted/restricted не се показва или свързва; няма general chat browsing. |
| D — coordinated integration + polish | Controlled Screen 1 integration от protected current candidate към същия adapter; всеки public/auth/registered state, 360/390/412, keyboard/focus/touch/contrast; privacy notice/consent copy спрямо approved scope. | Real end-to-end + отделни security/technical/visual evidence; известни ограничения и rollback rehearsal. |
| E — official merge/release | Един точен commit/build + schema/config version, deployment/rollback order и Owner разрешение. | Source merge, DB migration и hosting deployment са три различни операции. Нито една не е подразбираща се последица от другата. |

C0 е разрешен с Owner „Да“; след `@Supabase` DB metadata е проверен. Предходният access blocker е отпаднал. Findings/current gaps са в `review/supabase-v1-readiness.md` follow-up и catalog snapshot. Това не разрешава C1, repair mutations или нов test project. Местният executor в тази проверка няма открити `docker`/`supabase` CLI команди; не е стартиран local backend. Не се симулира server/security PASS и не се инсталират/създават среди по предположение. Изборът local stack или отделен hosted test project се прави след проверка на възможностите/разрешението; няма автоматичен paid upgrade или deployment в стария production project.

## 12. Единна матрица за реалните проверки

| ID | Сценарий | Очаквано доказателство на C/D, не от simulator |
|---|---|---|
| V01 | Anon/direct REST/RPC/Storage probes | Няма profile/message/photo row leak или execute bypass; само approved aggregates. |
| V02 | Signup/unconfirmed/under-18/incomplete onboarding | Не влиза в matching/counts/contact; password/reset/confirmation са реални provider операции. |
| V03 | Canonical Ковачица → Community Лом; Root Варна; unknown/Sofia/Brussels | No Root substitution; aliases доказани; pending не се повишава автоматично; national resolver не е demo list. |
| V04 | Current freshness / duplicate profile / suspended/deleted/banned/test | 12 месеца и eligibility се налагат server-side; one account/cell, threshold след филтъра. |
| V05 | exact/broader/suppressed/error/unavailable snapshot | Няма raw 0–4, arbitrary differencing или old result masquerading as fresh; public count ≠ contactability. |
| V06 | Same Root/municipality/strong outside reason; Guidance/Travel need | Approved reason tiers; no weak/random stranger, no score exposing internal profile data. |
| V07 | OFF/GUIDANCE ON/trip-help ON, pending/accepted/outbound | Трите permissions/context gates не се сливат; existing pending/accepted не се изтриват от general OFF. |
| V08 | Personal trip + two needs + incoming + pending outgoing | Три main cards, останалият собствен status достъпен; presence once; primary action не се губи; no generic repeated need prompt. |
| V09 | Dates/direction/optional return/edit/cancel/expiry | Explicit overlap без tolerance; route/date edit reconfirms help; obsolete ≠ decline; accepted relationship остава. |
| V10 | A→B и B→A едновременно, double send, parallel шест заявки | Най-много една active pair; explicit recipient accept; максимум пет успешно нови outbound в 24h. |
| V11 | Decline → edit/logout/expiry → retry, преди/след 90 дни | Няма reset на pause/rate; след 90 дни изисква нова реална причина, не само нов client ID. |
| V12 | Accept срещу block/expiry/account restriction | Authoritative result/consistent locks, no stale chat/read/send access. |
| V13 | Lost response след commit; same/different account; explicit logout | Receipt/state reconciliation без replay/duplicate; draft isolation; inactive intents не се възкресяват. |
| V14 | Message read/send/reconnect и role changes | Participant + accepted + no block + account/session gates за всяка surface; private body не е R.E. input. |
| V15 | Progressive skip/edit/remove + private avatar | Няма onboarding gate/photo rank; чуждо четене/overwrite/list/URL bypass се отхвърля; no national school assumption. |
| V16 | Report → queue → staff result; self-case; role escalation; exceptional read | Правилен actor/role/scope/audit; Moderator не назначава роли, не hard-delete, не чете всички chats; Owner read изисква конкретен case. |
| V17 | Delete/restrict и последващи public/personal reads | Approved retention/delete transition, immediate private eligibility/contact stop; snapshot publication се обновява по договора, не fake live decrement. |
| V18 | Mobile/keyboard/network failure + deploy/rollback | Един работещ flow на 360/390/412, stale sessions и retries; точен build/schema fingerprint преди и след rollback. |

Synthetic fixtures се създават САМО в изолираната test среда, никога като production users. Fixture ordinary-eligible и explicitly `test=true` профил са различни test cases: вторият задължително се изключва от counts/matching. Няма реални хора/имейли или private data exports в repo/test logs. Използването на привилегирован тестов setup не е доказателство, че същото действие е разрешено за anon/ordinary.

## 13. Migration / promotion / rollback граница

- Първо schema/config fingerprint и зависимости; няма blind replay на 26-те исторически миграции или на hotfix-а от 16.11. Repository SQL сега съдържа само historical public-view hotfix, не пълен schema dump.
- Migration draft stages: canonical/account projection → private intents/permissions → pair/block/decline/rate/operation receipts → snapshots/reads → messages/storage → staff/audit. За всяка: precondition, up/backward compatibility, test target, grants/RLS diff и rollback/roll-forward strategy.
- Additive schema + adapter cutover преди destructive cleanup. Existing legacy rows се запазват за mapping/confirmation; не се обявяват автоматично за 18+, canonical или onboarding-complete. Няма да се включват в public counts без eligibility proof.
- Source promotion и DB activation се координират: нов frontend не работи срещу несъвместима schema; старият public row UI не се включва отново за удобен rollback. При несигурност се спира засегнатата операция с честен unavailable state, не се възстановява leak.
- След истински writes няма обещание за беззагубен обратен destructive SQL. Reversible code/config switch и additive compatibility са първият rollback; backup restore/данни изискват отделно изрично действие и проверка.
- Final release packet: exact source commit + migration/config versions + V01–V18 evidence + mobile/Owner visual решение + operational ownership/incident route + известни ограничения. Main merge ≠ DB deploy ≠ production launch.

## 14. Проверени първични технически източници и граници на анализа

Проверени на 05.12.2026; това е документационна проверка, **не достъп до project `mqilvavuzbsscsfhtuub`**.

- [Supabase sessions](https://supabase.com/docs/guides/auth/sessions): lifetime/inactivity controls зависят от plan; provider checks при refresh не са обещание за незабавна забрана на всяко действие. Server session/account guards и test evidence остават необходими. Не е избран платен план или provider-default session policy.
- [Supabase RLS](https://supabase.com/docs/guides/database/postgres/row-level-security): secret/service credentials могат да заобикалят RLS; private helper security и grants/search_path се проверяват отделно. Browser publishable key не прави raw таблиците автоматично безопасни.
- [Supabase Storage buckets](https://supabase.com/docs/guides/storage/buckets/fundamentals): public URL download не се защитава от read RLS; private access и signed-link expiry са различни механизми. Не се обещава незабавно отнемане на вече свален/кеширан файл.
- [NSI EKATTE territorial units](https://www.nsi.bg/nrnm/ekatte/territorial-units): официалният списък съдържа locality код, име, транслитерация и municipality код/име; кандидат за national Root mapping без координатен/km проект. Release/version/licence и import diff се проверяват преди реално използване; няма извършен import.

**CURRENT NEXT за този пакет:** Owner разреши празния create; изолираният `rodeni-v-lom-v1-test` / `nomdvyuayltakypqpcrp`, Popitai Lom, eu-central-1 е ACTIVE_HEALTHY с празни public tables/migrations/Edge Functions и 0/month creation quote. Target guard е в `review/test-environment.json`; няма V1 DDL/data/Auth/Storage промяна. Следва конкретен локален versioned staging foundation/config diff + acceptance tests за Owner review, после отделно exact test-mutation approval. Production `mqilvavuzbsscsfhtuub` остава защитен; test PG17.12/production PG17.11 parity се сверява преди promotion. Full Auth config и B choices са pending; C1–C5/D/E не са изпълнени.
