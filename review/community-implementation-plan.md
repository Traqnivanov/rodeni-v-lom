# WORK предложение — свързано довършване на community продукта

**Дата:** 04.12.2026
**Статус — 05.12.2026:** Package A е разрешен от Owner за review и реализиран като общ локален simulator върху наличните две демота; evidence: `review/package-a-verification.md`. B/C/D са delivery план с неизменени отделни decision/release gates, не blanket implementation/backend/production approval.
**Baseline:** `work/registered-onboarding-review` @ `8fda465c897d800c4b54bc0d3d2d3c7464f168b5`.
**Основа:** State §1B, Dependency Map, Master §§43/48/51–57/60–90/115–135 и `review/community-logical-completeness-audit.md`.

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

Проверени текущи прекъсвания: onboarding завършва с „Следва За теб“, без преход; второто демо има hardcoded Root Лом/Current Мюнхен и собствен state; четирите navigation елемента са `span`; waiting сценарият изрично не изпълнява accept/decline; личното „Пътувам“ и §§130–135 не са свързани в общ flow. Това са implementation gaps, не нови продуктови въпроси.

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

**Предложение за първо изпълнение:** пакет A като едно свързано review разширение по вече одобрените договори. Това не е разрешение за main/live/Supabase. Резултатът за Owner е една проходима demo пътека със scenario evidence и ясни оставащи B/C зависимости — не нов документ вместо реализация.
