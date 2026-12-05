# WORK audit — Supabase V1 readiness after restore

> **CURRENT C0 FOLLOW-UP — 05.12.2026:** след Owner `@Supabase` SQL/catalog достъпът вече работи през connector. Current SQL version е 17.11; 27 миграции, hotfix security_invoker и public/storage policy metadata са проверени. Първият C0 access blocker по-долу е исторически и вече не изисква browser login. **DB baseline verified; NOT V1/security PASS.** Full Auth settings и named isolated execution target остават непотвърдени. Snapshot: `c0-public-schema-metadata.json`; текущият follow-up е в края на този файл.


**Дата:** 16.11.2026  
**Проект:** `rodeni-v-lom` / `mqilvavuzbsscsfhtuub`  
**Обхват:** read-only catalog, migrations, policies and Supabase security/health advisors; последваща ограничена защитна миграция по изрично Owner одобрение.  
**Решение:** Owner разреши restore и точния hotfix; project е `ACTIVE_HEALTHY`. Няма approval за останалите V1 миграции или live UI release.

## Проверено състояние

- `public.registrations`, `public.connections`, `public.messages` имат RLS. Първият compact `list_tables` изведе приблизителни/остарели 0 реда; точен `count(*)` показа **2 registrations, 1 connection, 0 messages**, както и **3 Auth users, 0 Storage objects** към read-only проверката. Не са извеждани лични записи. В базата има 26 legacy migrations.
- `registrations_age_check` допуска `age IS NULL OR 14..120`. Това не налага одобреното 18+ правило. `age_consent = true` само по себе си не удостоверява 18+.
- Преди hotfix `public.public_registrations` беше view без `security_invoker`, с `SELECT` за `anon` и `authenticated`. Дефиницията включва `age`, `school`, `city_abroad`, `photo_url`, `profession`, `travel_status`, `open_to_strangers`, `willing_to_help` и други лични атрибути. Security advisor отчита `security_definer_view` с ниво ERROR: https://supabase.com/docs/guides/database/database-linter?lint=0010_security_definer_view . Точен read-only count показа **2 реда във view-а** и `anon_can_select = true`. Owner одобри и приложихме миграция `20261116190151` / `public_registrations_security_invoker_hotfix`: `security_invoker=true`. Security advisor ERROR изчезна. Grant към `anon` остава, но базовата `registrations` няма anon SELECT RLS policy; очакването е анонимният клиент да не вижда редове. Реален anon клиентски тест остава OPEN. Старият публичен списък/тикер вече не трябва да се приема за работещ; нужна е координирана privacy-safe UI замяна.
- `connections` INSERT RLS налага ownership на sender и липса на block, но не налага recipient inbound ON, 18+ за двамата, decline pause, unordered pair uniqueness, 5 outbound/24h и силна explainable причина. Unique constraint е само по подредената двойка `(from_registration_id,to_registration_id)`. Наличният status смесва `blocked` с connection state.
- `messages` има RLS за accepted connection, но при реализацията трябва да се тества дали block след accept прекъсва четене и изпращане. От catalog дефиницията се вижда само `status = 'accepted'`, без отделна block проверка.
- Security advisor има WARN за три `public` SECURITY DEFINER функции, callable от `authenticated`, и WARN за изключена leaked-password protection: https://supabase.com/docs/guides/database/database-linter?lint=0029_authenticated_security_definer_function_executable ; https://supabase.com/docs/guides/auth/password-security#password-strength-and-leaked-password-protection . Health advisor не върна findings.


## Сверка с текущия live frontend (read-only, `main`)

| Място | Реално поведение | V1 зависимост |
|---|---|---|
| `index.html:264–276` | Recent-activity ticker чете `public_registrations` с име и град. | Публичният pre-registration поток не трябва да издава конкретни хора; премахване/замяна при privacy closure. |
| `index.html:668–670` | `select('*')` тегли всички редове от public view и ги групира в браузъра. | Privacy-safe aggregate трябва да се изчислява и ограничава server-side; не се пращат сурови редове към anonymous client. |
| `index.html:507–539` | `willing_to_help` оформя публичен таб с конкретни хора. | §69 е доброволен Guidance signal, не публичен каталог или paid service. |
| `account.html:282` | Възрастта е незадължителна и `min="14"`. | 18+ gate и минималният onboarding са нов договор; HTML validation сама не стига. |
| `account.html:558–578` | Две насрещни pending заявки се приемат автоматично при зареждане на страницата. | §71 изисква получателят да реши изрично; и двете посоки се свеждат до една unordered pair identity. |
| `account.html:589, 634+` | Входящи/препоръчани хора се четат от public row view. | Замяната на view изисква едновременно нови разрешени recipient/relationship reads, иначе UI се чупи. |
| `account.html:762` | Browser client прави пряк `connections.insert`. | Всички V1 gates трябва да са атомарни server-side; UI само инициира explicit request. |
| `account.html:1029` | Входът използва `signInWithOtp` magic-link. | Одобреният registration contract трябва да се внедри отделно; не се включва старият flow като готов. |

**Извод за реда:** новите сървърни read/action boundaries и новият frontend се разработват и тестват заедно в изолирана среда. Public row view не се изключва самостоятелно върху сегашния live `index.html`, но не се пуска и регистрация на реални хора през стария път. Promotion е едно координирано, обратимо решение след Owner преглед.

## Предложен ред за implementation, без приложение сега

1. **Запази evidence/rollback:** експортирай schema и policy definitions; вече са потвърдени 3 Auth users, 2 registrations, 1 connection и 0 Storage objects. Провери реалната употреба на view/RPC и live traffic, без да извличаш лични данни в review артефакти.
2. **Продължи privacy closure:** security-invoker hotfix е приложен; замени стария public row flow с изрично privacy-safe aggregate boundary по §§84/88/115–122 и премахни anonymous row access. Прегледай SECURITY DEFINER helpers и grants за leak/recursion; не revoke-вай функция, използвана от RLS, без tests. Тествай с `anon`, различни authenticated users и service role поотделно.
3. **18+ и minimum onboarding:** въведи server-enforced 18+ eligibility и canonical confirmed Root/Current, pending boundary и idempotent save по §§68/85/123. Изключи старите 14+ и raw `travel_status` пътеки само след миграция и regression.
4. **Connection safety като една атомарна операция:** unordered pair identity; отделен block state; recipient inbound permission; 90-дневен decline cooldown с нова причина; 5 outbound/24h; account/18+/relationship gates; recheck at display and send. Пряко INSERT към legacy `connections` не бива да заобикаля операцията.
5. **Guidance и Travel:** versioned private need state/expiry, canonical locality, structured route/date, scoped re-evaluation и idempotent retry според §§73/125–126. Ако expiry/recovery не може да се гарантира, 30-дневният активен flow се връща за Owner решение, а не се пуска частично.
6. **Гейт за реални потребители:** отрицателни RLS тестове (cross-user, anon, OFF, blocked, declined, under-18, daily limit, duplicate/reverse pair, expired need), positive accepted chat, accessibility/mobile QA и повторен security advisor. Едва след доказателства WORK предлага отделно production approval.

## Review prototype boundary

`prototype-for-you-need-review.html` симулира UI клоновете без auth, база или реален match. Неговите demo имена и причини не доказват Supabase eligibility. JS syntax мина локално; визуален 360/390/412 PASS не е даден, понеже локалният браузър отказа file URL. Следва преглед през разрешен review адрес/среда.


## C0 read-only preflight — 05.12.2026

**Разрешение:** Owner „Да“ в отговор на точния read-only scope за `rodeni-v-lom` / `mqilvavuzbsscsfhtuub`. Няма ново разрешение за migrations, config/data writes, restore, reset-password, cost confirmation, project/branch creation или production.

**Резултат:** PARTIAL / BLOCKED. Извършена е metadata проверката по достъпните пътища, но няма пълен актуален schema/policy/auth-config/storage fingerprint или избран и разрешен isolated test target. Не се продължава към C1 чрез догадки.

| Проверка | Реално наблюдение | Сила на доказателството |
|---|---|---|
| Project control API, повторен read | `rodeni-v-lom`, `mqilvavuzbsscsfhtuub`, eu-central-1, reported ACTIVE_HEALTHY, reported Postgres `17.6.1.166` | Control-plane metadata; не доказва SQL readiness, текущи patches или security PASS. |
| Organization | `wdhwmrdtancxhmnwdayv`, plan free / tier_free | Планът е потвърден; няма платен upgrade, друга организация или cost confirmation. |
| Development branches | Празен списък | Не е намерен съществуващ branch на този project; не е създавана среда. |
| Edge Functions | Празен списък | Няма listed deployed Edge Functions на този project. |
| Table/column inventory | `list_tables` → FATAL 28P01 за `supabase_read_only_user` | Схемата/колоните/RLS не могат да бъдат актуално потвърдени. |
| Migration inventory | `list_migrations` → FATAL 28P01 за `postgres` | Нито броят, нито актуалният ledger/hotfix са преудостоверени. |
| Една bounded catalog SELECT проверка | `current_database/current_user/server_version` + public table metadata count → същата 28P01 за `postgres` | Заявката не стигна до catalog result. Няма data mutation, private table reads или fingerprint от нея. |
| Issues/advisors | security/performance/health checks всички `unavailable`, reason hibernated/wake-on-supported-request; issues list е празен | Празният issues list НЕ е липса на findings. Няма security/health PASS. Не е изпълняван restore. |
| Публични Auth settings, HTTP GET | 200; email provider enabled, signup enabled, email autoconfirm false | Email provider/confirmation публични флагове са наблюдавани. Не доказва signup/confirmation/reset flow, password minimum, SMTP delivery, MFA или session settings. Няма изпратено писмо или създаден user. |
| Repo publishable key | Съвпада с enabled modern publishable key от project metadata; legacy anon е също listed enabled | Key values/JWTs не се записват в този отчет. Не е извличан secret/service-role key. |
| Anonymous OpenAPI metadata route | 401, message `Secret API key required` | Само schema-document endpoint refusal; не е тест за row-level защита и не доказва, че приложните REST endpoints са спрени. Не е добавян secret key или пробиван auth boundary. |
| Dashboard fallback | Redirect към sign-in; няма browser session | Не са проверени authenticated dashboard settings/status. Няма неуспешен password login, CAPTCHA или bot-block evidence. |

**Sanitized observation fingerprint (не DB schema hash):** `a8680c23497a97df8308b0cfe76913896d14acc6dbda121019becafb8dd7a516`. Покрива горните избрани metadata/status observations, без credentials, user rows или private object paths. `ACTIVE_HEALTHY` и hibernated/advisor/SQL errors са запазени като противоречиви сигнали; причината остава непотвърдена. Не се твърди нито „цялата база е спряна“, нито „проектът е готов“.

### Какво остава непроверено

Current schema/constraints/policies/grants/function bodies, deployed view security_invoker, exact migration ledger, Auth password/session/MFA/redirect configuration, Storage buckets/access, Realtime publication/policies, backup/restore capability и реален anon/ordinary authorization. Historical counts от 16.11 не се използват като днешни counts. Не са извличани profile/message/Auth user редове; не са правени SQL writes, role/password resets, restore/pause, project/branch creation или настройки.

### Точно продължаване

1. Owner влиза в Supabase dashboard през предоставения browser handoff; само вход, без Restore/Reset password/config changes. Browser/platform account login не е DB password repair.
2. WORK продължава вече разрешения C0 през authenticated dashboard: сверява project status и metadata/config allowlist без secret values. Ако достъпът действително се промени, има основание за една нова bounded read проверка; няма цикъл от същите SQL грешки без нов факт.
3. Ако е необходимо restore, DB credential reset или друго външно действие, описва конкретната причина/target/effect и иска отделно разрешение. Не поправя production за удобство на теста.
4. След достъпен актуален baseline: named isolated test target + конкретен migration/config/frontend diff за execution approval. Free plan и празен branch list сами не разрешават нов project, branch или разход. Local stack не е наличен като проверена runtime алтернатива в текущия executor.

Този C0 резултат не променя Master §§123/125–136, A/§136 демото или B1–B8 продуктови статути. Текущият blocker е operational access/baseline verification, не повод за нов общ продуктов одит.


## C0 follow-up след `@Supabase` — database metadata verified

**Обхватът остава read-only.** Първата bounded SELECT след избора на connector вече върна `postgres` / role `postgres` / SQL server_version `17.11`, след което table/migration/policy/advisor reads успяха. Control API reports `17.11.0.003`, вместо предишния `17.6.1.166`. Причината за възстановяването/промяната не е доказана. WORK не е правил restore, restart, upgrade, DB password reset или config change. Browser sign-in вече не е нужен за DB metadata частта; не се иска повторно същото C0 разрешение.

### Проверена текуща основа

- Три public таблици: registrations, connections, messages; и трите имат RLS. Приблизителните `list_tables.rows` не са използвани като точни counts и не са запазени в snapshot.
- **27 migrations**, включително `20261116190151 / public_registrations_security_invoker_hotfix`; view reloptions потвърждават `security_invoker=true`. Няма ново прилагане на hotfix-а.
- `registrations_one_per_user` е unique index по `user_id`: one profile per Auth owner вече има техническа опора. Не се записва несъществуващ defect за липса на този index.
- Current Root е legacy Lom enum + other text; Current е `city_abroad` text. Няма canonical locality/municipality tables, confirmed context/version/expiry model, private needs/trips, separate block/decline/rate ledger, operation receipts или staff/report model в public schema.
- Realtime publication включва само messages. Три public SECURITY DEFINER helpers; current search_path е public. Public custom triggers: 0. Edge Functions/development branches: по последния metadata read няма listed такива.
- Security/performance/health checks вече са `complete`. Security има warnings, не clean pass: leaked-password protection е изключено; три public SECURITY DEFINER helpers са executable от authenticated. Performance има три unused-index INFO findings; това не е инструкция да се премахват полезни indexes след reset/ниска активност. Health check няма reported issue в този scan, но не е end-to-end availability test.

### Приоритети за промяна — findings, не изпълнени fixes

| Приоритет | Catalog доказателство | Нужна реализация/проверка в изолираната среда |
|---|---|---|
| P0 — grants | anon има широки registrations grants, включително TRUNCATE; authenticated има широки registrations/connections grants. `has_table_privilege` потвърди съответните TRUNCATE grants. | Least-privilege grants + explicit API boundary. RLS не защитава table-wide TRUNCATE; това не доказва достижим anonymous HTTP exploit и такъв не е опитван. Никакъв TRUNCATE/write не е изпълняван. |
| P0 — photos | `photos` bucket е public; objects SELECT policy допуска anon/authenticated за целия bucket. | Private/gated avatars и ownership rules с coordinated frontend adapter; няма public URL shortcut. Object names/URLs/снимки не са извличани. |
| P0 — block/pair integrity | Connections unique е ordered `(from,to)`. DELETE policy позволява pending/blocked row да се изтрие от която и да е страна. UPDATE predicate не заключва immutable pair columns/status transitions; няма custom trigger за това. | Separate directional block и unordered pair/atomic actions; тест другата страна да не може да свали чужд block или да пренапише pair IDs. Това е catalog risk, не production write exploit test. |
| P0 — eligibility/contact | Nullable age check е 14..120; age_consent true. Connection INSERT проверява sender ownership/block, но не всички V1 18+/confirmed/onboarded/inbound/decline/rate/reason gates. | Server-authoritative V1 eligibility/contact boundary; 5/24h и 90 дни + нова причина, без директни bypass mutations. |
| P0 — accepted access | Message policies и accepted helper гледат accepted status/participation; няма общ V1 account/session/отделен directional block contract. | Read/send/realtime/reconnect gate tests, включително противоположен blocked pair, restriction, removal и stale session. |
| P1 — helper surface/Auth | Трите public SECURITY DEFINER helpers са callable от authenticated; password leak protection disabled. | Dependency review и private helpers/controlled wrappers + provider security setup. Не се revoke-ват blind helpers, използвани от legacy RLS. |

Тези findings блокират official V1 release, но не означават доказан пробив или текущо четене на чужди records. Anonymous row-access security test и дву-account abuse tests не са изпълнявани. Public view SELECT grants сами не означават row leak, когато underlying RLS е deny; `security_invoker=true` е потвърден, но HTTP/role negative tests остават C/D.

### Възпроизводимо metadata evidence

`review/c0-public-schema-metadata.json` съдържа table/column/constraint/policy/view definitions, function body fingerprints/config/ACL, grants/indexes, storage bucket settings, publication, migration ledger и advisor results. Няма user/profile/message/Auth row values, object paths, keys или пароли.

SHA-256 на JSON с sorted keys / compact separators / UTF-8: `abea1399148ee71a94c93f0e5e80e2e1210dc64bf9d3d316e09fc7bcc4b25711`.

Това е **проверен catalog snapshot**, не complete Supabase project backup или Auth configuration fingerprint. Допълнително прочетените helper definitions не показват нова enforcement система; запазените body hashes служат за сверка при последващ diff.

### Оставащи C0 граници и конкретно продължаване

1. Public Auth flags са потвърдени по-рано; exact password/session/MFA/SMTP/redirect settings не могат да се обявят за проверени от schema/advisor scan. Пълните config allowlists остават отделна metadata задача, не permission за промяна.
2. Предложен cloud test target: **нов отделен project `rodeni-v-lom-v1-test`, eu-central-1**; не съществува по силата на този документ. Организацията се потвърждава от Owner преди organization-specific availability/cost quote. Не се обещава Free slot или цена, не е извършен cost confirmation/create/upgrade.
3. След confirmed organization и quote: точна среда/разход/ограничения за Owner approval. След това versioned staging foundation diff и V01–V18 proof, като B1–B8 остават със собствените си статути. Няма локална Docker/Supabase runtime, доказана в този executor; не се твърди local fallback PASS.
4. Main/live/production DB не се променят за удобство на теста. Най-напред least privilege/private photos/eligibility/pair access в изолираната среда; coordinated integration преди promotion. Browser takeover за стария access blocker е отпаднал; продължението е през connector.

Remediation references: [Supabase password protection](https://supabase.com/docs/guides/auth/password-security#password-strength-and-leaked-password-protection), [SECURITY DEFINER callable warning](https://supabase.com/docs/guides/database/database-linter?lint=0029_authenticated_security_definer_function_executable), [PostgreSQL 17 RLS / table-wide operations](https://www.postgresql.org/docs/17/ddl-rowsecurity.html). Нито една препоръка за grants/storage/Auth не е изпълнена в работещия project.


### Test-target availability/cost follow-up — organization confirmed

Owner отговори „Същата организация Popitai Lom“ на изричното предложение само за availability/cost проверка. Потвърденият target organization е `wdhwmrdtancxhmnwdayv`. `get_cost(type=project)` върна `{type: project, recurrence: monthly, amount: 0}`. Това е нулева посочена месечна цена за create-project, не разрешение за създаване, платен upgrade или гаранция за бъдеща цена/usage. `confirm_cost` и `create_project` не са извиквани.

Project listing, филтриран само до избраната организация: два existing projects със statuses ACTIVE_HEALTHY и INACTIVE; името `rodeni-v-lom-v1-test` не е заето в този списък. Другият project не е преизползван, възстановен или променян. Това не резервира slot и не доказва окончателен capacity acceptance преди create call.

**Готово за отделно Owner решение:** създаване само на нов празен `rodeni-v-lom-v1-test`, organization `wdhwmrdtancxhmnwdayv` / Popitai Lom, region eu-central-1, quoted amount 0/month. Ако услугата поиска ненулев разход, upgrade или несъвместима промяна — stop преди commitment. Няма data cloning/real users/production migration. След readiness на новия project следва reviewable staging migration/config diff; текущото разрешение все още е read-only и не разрешава DDL/auth/storage changes дори в бъдещия test project.


### Empty isolated test project — Owner approved and created, 05.12.2026

Owner „Да“ след точния въпрос за само празен test project в Popitai Lom, Франкфурт, quoted 0/month. Cost е проверен повторно: amount 0/month; matching test name не е съществувало преди create. `create_project` е извикан веднъж, без cost-confirmation ID, paid upgrade или production action.

| Поле | Проверен резултат |
|---|---|
| Име / reference | `rodeni-v-lom-v1-test` / `nomdvyuayltakypqpcrp` |
| Organization / region | Popitai Lom / `wdhwmrdtancxhmnwdayv` / eu-central-1 |
| Status | `ACTIVE_HEALTHY`, потвърден с отделен `get_project` след create |
| Version / plan | Reported Postgres `17.12.0.002`; organization все още free / tier_free |
| Empty application baseline | Public tables: няма; migration ledger: празен; Edge Functions: няма |
| Разрешение | Само създаване на празния project и read-only readiness verification; никаква V1 DDL/data/Auth/Storage конфигурация не е прилагана |
| Production guard | `mqilvavuzbsscsfhtuub` е отделен и защитен; няма fallback, clone или mutation към него |

`review/test-environment.json` пази target identity/guard metadata без ключове или пароли. Не е runtime credential, schema migration или permission token. Future execution трябва изрично да проверява test ref и да отказва protected production ref.

Version difference между new test `17.12.0.002` и проверения production `17.11.0.003` се пази като integration gate. Не е извършен production upgrade; не се обявява platform parity. Миграциите трябва да се проектират за проверената съвместима PG17 основа, а точната target/config разлика да се затвори преди promotion.

**CURRENT NEXT:** подготовка на конкретен versioned staging foundation migration/config diff по проверения catalog и одобрените правила: least privilege, private avatar boundary, canonical context/18+ eligibility, protected request/pair/block/read/action boundaries. Първо reviewable локален diff и acceptance tests; после отделно Owner разрешение за точните mutations в `nomdvyuayltakypqpcrp`. Самото create approval не разрешава DDL, real/test users, seeded data, Auth policy changes или release. B1–B8 решенията не са одобрени с този create checkpoint.
