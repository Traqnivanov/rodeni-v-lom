# PROJECT STATE — „Родени в Лом“

**Актуализирано:** 05.12.2026
**Документална работна линия:** `work/registered-onboarding-review`; `main` е отделният непроменен canonical/production baseline.
**Роля на този файл:** кратък текущ handoff. Не е пълна история и не заменя Master-а.  
**Единствен входен файл:** `START_HERE.md`.

## 1. Как започва следващ чат

Първо прочети `START_HERE.md`. Този файл е вторият и пази само текущото състояние.

След това продължи от **CURRENT NEXT**. Не започвай нов общ одит без конкретна причина.


## 1A. Continuity control — current

- Continuity системата е синхронизирана на **26.09.2026** без създаване на нов паралелен source of truth.
- Всеки нов чат започва от `START_HERE.md`, следва read order-а и прави краткия **STARTUP CONFIRMATION** преди съществена работа.
- Значимите етапи се записват **checkpoint-based**: не се пази стенограма на дискусията, а крайният валиден резултат.
- При затваряне на значим checkpoint се записва кой е дал посоката, кой е работил/анализирал, кой е одобрил, кой е записал, какво се заменя/уточнява, implementation/evidence при нужда и точният NEXT.
- След значим checkpoint се изпълнява **SYNC GATE**: State → Master → Dependency Map → WORK/Handoff/active tracker при нужда → проверка за стар конфликтен NEXT.
- Git history/Issues са evidence и operational history; не заменят каноничните решения.
- Историческият Screen 1 NEXT от 27.09 е **едно Owner решение за exact result human copy (§122)** преди ограничен mobile visual/flow QA на Screen 1 след Owner-approved §§117–120. §120 human-language и unverified Root result/CTA са реализирани само в review candidate; final mobile/Owner freeze още не са минати.


## 1B. ACTIVE ENVIRONMENT / WORK LANE — 05.12.2026

### CURRENT — последно Owner решение и проверено състояние

**Целта остава:** самостоятелна community полза и доверие; един R.E.; exact Root в България → derived municipality Community, Current по света → причина/момент → допустим човек/информация/помощ/действие. Лом е пилотът. След community доверие бъдещият Services слой и Иванов Ремонти запазват §113 стратегическата си роля; §89 не ги отменя, а ги изключва от текущия community prototype.

- **ROLE:** WORK CONTROLLER, втори след Owner; не избира сам нов продукт, политика, schema, live release или staff права.
- **ACTIVE registered review/doc:** `work/registered-onboarding-review`. Screen 1 остава отделно в `work/screen1-current`; frozen е reference. Не се започва Screen 1 отначало.
- **Логически одобрено:** §123 minimum onboarding; §§125–126 Travel/Guidance и Guidance lifecycle; §§127–129 първи За теб/registered Карта/Хора empty-relationship; §§130–134 context/permission/Travel/request transitions и явен date window; §135 recovery след прекъсване/повторен вход. Master пази точните договори. По-ранното handoff „Ок“ не е основание за §130; отделното „Ок така“ е.
- **PREVIOUS LOGICAL CHECKPOINT — 04.12.2026 / §135:** при expired session частното действие спира; след същия account се възстановява налична допустима чернова и се сверява state без auto replay; при друг account няма чужд draft; explicit logout чисти локалния draft; completed/expired need/trip/request не се възкресява; unverified email/incomplete onboarding водят към съответната стъпка. Session lifetime/„Запомни ме“ не са избрани.
- **IMPLEMENTATION PERMISSION — 05.12.2026:** след представения delivery plan и защитения handoff Owner каза „Сега вече имаш, вс за да продължиш“. WORK продължи с Package A в същата registered review линия. Това е разрешение за свързания локален simulator и частния review преглед; не е нов product contract, одобрение на B/C, backend или production release.
- **Реализирано в Package A:** наличните onboarding и За теб са свързани чрез един browser-local state; реални demo секции За теб/Карта/Хора/Ти; независими Guidance/travel need/лично Пътувам с optional return/help; request preview/pending/accept/decline/withdraw/obsolete; accepted-only пробен чат; context/permissions/expiry/recovery. Root Ковачица остава различен от Community Лом. Fixtures са изрично обозначени, не real R.E./Auth/DB/RLS. Evidence и граници: `review/package-a-verification.md`.
- **LATEST OWNER / ENGINE CHECKPOINT — 05.12.2026 / §136:** след доклада Owner разреши нужните bounded поправки. Community presence и допустима лична възможност са различни; safe community context остава при active need/no-person, без нови counts или inference за скрит човек. Лично Пътувам вече участва в За теб; generic повторното питане е заменено с ясно отделна need entry. Максимум три основни action cards, supporting context отделно. 13 state + 11 render scenario groups; browser evidence и QA limits са в `review/package-a-verification.md`. Нови backend/ranking/session правила не са одобрени.
- **CURRENT AUDIT — 04.12.2026:** `review/community-logical-completeness-audit.md` вече различава основната consumer пътека от пълното завършване. Проверени са всички 15 Markdown документа, техните статути/зависимости и Git diff спрямо началния checkpoint. Основната стратегическа посока е запазена. Реалното процесно отклонение е раздробяване на договорите/дублирани NEXT без implementation; Admin/Owner safety и progressive context не бива да изчезват от completion scope. Това е WORK finding, не нов Owner-approved продуктов договор.
- **REAL IMPLEMENTATION PACKAGE — 05.12.2026:** след Owner „Ок работи“ WORK свери approved/legacy capabilities и подготви единния B/C пакет в `review/community-implementation-plan.md` §§8–14: осем remaining groups, reuse/replacement map, proposed data/API boundaries, C0–C5/D/E slices, V01–V18 и promotion/rollback. Това е WORK предложение, не schema/session/Travel policy approval. 12-character password и role boundaries са вече затворени; travel-search cardinality е explicit remaining choice, не подразбиращ се simulator constraint. Public avatar helper/legacy auth/auto-accept/raw profile reads изискват координирана замяна. Няма външен Supabase достъп, нов runtime или deployment от този пакет.
- **C0 FOLLOW-UP — 05.12.2026 / след `@Supabase`:** connector SQL вече работи; current SQL 17.11 / control 17.11.0.003. Проверени са 3 public tables с RLS, 27 migrations, `security_invoker=true` hotfix, policies/grants/indexes/storage/realtime и complete advisor checks. Catalog snapshot: `review/c0-public-schema-metadata.json`; current findings/граници: `review/supabase-v1-readiness.md` follow-up. Първият 28P01/hibernated blocker е исторически; няма нужда от browser login за DB metadata. Ние не сме правили restore/upgrade/reset или writes. Основата е проверена, но V1/security PASS няма: широки grants, public photos, legacy 14+, incomplete pair/block/contact gates; full Auth config и isolated target още не са потвърдени.
- **TEST TARGET QUOTE — 05.12.2026:** Owner потвърди организация `Popitai Lom` / `wdhwmrdtancxhmnwdayv` само за availability/cost. Quote за project е amount 0/month; proposed `rodeni-v-lom-v1-test` не присъства в organization listing. Няма create/confirm_cost/upgrade/reservation или writes. Двата existing projects не са преизползвани; runtime capacity acceptance не е гарантирано от quote.
- **TEST PROJECT CREATED — 05.12.2026 / Owner „Да“:** празният `rodeni-v-lom-v1-test` / `nomdvyuayltakypqpcrp`, Popitai Lom / `wdhwmrdtancxhmnwdayv`, eu-central-1 е създаден след повторна 0/month quote. Отделен get_project потвърди ACTIVE_HEALTHY / reported PG17.12.0.002; public tables/migrations/Edge Functions са празни, organization остава free. `review/test-environment.json` пази target/production guard без credentials. Няма schema/data/Auth/Storage mutations, clone, paid upgrade или production промяна. Production PG17.11 и test PG17.12 не са обявени за идентични.
- **CURRENT NEXT:** подготви reviewable локален staging foundation migration/config diff и acceptance tests върху verified catalog: least privilege/private photos/canonical context/18+/pair-block-contact boundaries. Target е само `nomdvyuayltakypqpcrp`; protected production е `mqilvavuzbsscsfhtuub`, без fallback. След готов конкретен diff — отделно Owner execution approval за точните test mutations. Не искай отново разрешение за празния create, не създавай втори project и не приемай create approval за DDL/data/Auth/Storage approval. B1–B8/C/D/E остават със своите gates; main/live/Screen 1 не се пипат.

- **QA ПРЕДИ PROMOTION:** Screen 1 exact/broader/suppressed/unverified/registration и честен fallback без км; onboarding pending/missing/unverified/error/retry/blocked; всички registered transitions, no-result, OFF/block/decline/limit, concurrency/expiry/recovery; 360/390/412, first viewport/CTA, scroll/keyboard/focus/touch/contrast, човешки copy и end-to-end. Technical pass ≠ visual PASS ≠ Owner approval. Финален polish е след логически свързаната пътека; текущата QA задлъжнялост не е изтрита.
- **BACKEND / INFRA:** C0 follow-up има current DB catalog evidence, не само исторически 16.11 facts; hotfix е преудостоверен, exact user/data counts не са извличани или публикувани. Full Auth config/test target не са потвърдени. Advisor complete ≠ security/technical PASS. Read-only permission не е mutation approval.

- **DO NOT TOUCH:** main/production `index.html`, live, Supabase, frozen; новите review договори не са promoted в main. Историческият restore/hotfix не разрешава нови DB действия.

### SCREEN 1 HISTORICAL LANE (still open)

- **Canonical truth:** `main`
- **ACTIVE Screen 1 work + QA:** `work/screen1-current`
- **Product candidate source:** `review/ordinary-screen1-working` @ `e4401f1dce83208cd75d79bc825bcba7cfb481ab` → carried forward product blob `38544a930117fa1301d7dc6dbce1c7529cdd15cf`
- **QA/audit source:** `review/ordinary-screen1-postfreeze-work` @ `d7c760484fd780c7827c40eba644b6d1d3a39a48` → QA harness blob `dc4962a83705373b6d84eabb506f09e807605fa0`
- **Frozen rollback/reference:** `review/ordinary-screen1-frozen-for-work` @ `1c1551dc47faa249132394f019491373bc876f22`
- **Frozen product blob:** `a3334bfabd9d99d156a766ca094f2bd1cbf1822c`
- **Live / production:** untouched
- **Public review URL:** `https://rodeni-lom-screen1-review.ivanovremontibg.chatgpt.site/` е ръчно публикувано копие за преглед на кандидата (snapshot към момента на публикацията); НЕ е live production, не следва автоматично Git branch. Преди визуален review сравни публикувания build с текущия candidate blob и публикувай отново само при вече разрешена review промяна.
- **All other Screen 1 branches / Draft PR #1:** ARCHIVE / HISTORY ONLY
- **CURRENT WORK TYPE:** Screen 1 dependency revalidation върху **последния test/working product candidate**, не върху frozen UI. Inherited changes (mobile search/confirmation + accessibility/data fixes) се пазят като candidate behavior, но подлежат на новия Criteria Check; не се считат автоматично за final approval.
- **CURRENT SCREEN 1 CANDIDATE UPDATE:** municipality-aware result logic is implemented in `work/screen1-current` (`e7c14fbb...`; regression-test alignment `0ef1bb28...`). Initial national framing + explicit `Пилотна общност: Лом` is implemented at `f49abddf...`. Old `lomGroup` / `Лом и региона` are removed; Kovačitsa→Lom community works; Montana is separate; Sofia generic naming remains intentionally unresolved; suppressed state CTA = `Запази и продължи`; result exposes `Сега / Корен / Общност`. Initial-state checks: 9/9 PASS; inline JS PASS. **Not yet Owner visual/flow approved.**
- **LAST VALID OWNER DECISIONS / CLARIFICATION:** Master §122 пази човешкия механизъм преди/след регистрация и статуса на бъдещите идеи; §121 ограничава §118 само като разход, покритие и production изискване, без да изтрива наличните distance примери в демото; §§119–120 уреждат CTA и действащия клиентски текст. Точният нов exact result copy НЕ е одобрен/имплементиран само с този запис.
- **ACTIVE OVERRIDE:** всички по-стари `Виж какво има за теб`/`Точен сигнал`/`Защитена видимост` цитати по-долу са исторически; в Screen 1 review candidate действат §119 и §120. Unverified Root никога не става verified само от регистрация.
- **CURRENT QA FINDING (27.09):** Owner screenshot `Барселона ↔ Монтана` разкри липса на линия/км: Montana имаше SVG позиция, но не и географски координати. Поправено само в review candidate (`8ab8bcb...`) с GeoNames populated-place 729114; статичната проверка дава `≈ 1 740 км`. След четирите допълнителни места от ordinary commit `f4f4f9d2a43c50aa258211d331899b7050d2e3f0` текущият review blob е `f69466776a83c6bdd478d6cfe681353cb1f056f6`: 19 от 45 demo места имат geo, 26 остават без; `BE|Брюксел` се отчита отделно заради отворен alias/entity mismatch. Демо покритието на distance е непълно; §121 спира разширяването и не допуска това да е Screen 1 gate или production изискване. Няма актуален mobile visual PASS. Не се изчисляват км от SVG координати; няма production/DB промяна.
- **CURRENT NEXT (Owner 27.09, Master §§121–122):** първо покажи на Owner ЕДНО ограничено предложение за exact result copy/визуална йерархия: да изразява заедно разстоянието (само ако е налично), публичния диапазон и хората от общността в текущия град, без подвеждащо обещание за конкретни хора или дублиране, което товари mobile. Действащият §120 exact текст остава до отделно одобрение; не внедрявай примерния текст от §122 по предположение. Safe-broader пази exact Root и по-широката Community; провери 3-second test. След Owner решение: bounded промяна само ако е нужна → mobile visual/flow QA 360/390/412 px за exact/broader/suppressed/pending Root и registration boundary, включително честен fallback без км → WORK gate → Owner freeze. Не възлагай нови geo координати/GeoNames/production километри. Финален Owner visual approval няма.
- **BEST-OF BASELINE LOCK:** pre-§§115–116 Screen 1 product base = `prototype-screen1-map-interaction-lab.html` blob `38544a930117fa1301d7dc6dbce1c7529cdd15cf` in `work/screen1-current`; it already carries the valid frozen/C2 lineage plus later test/working mobile/accessibility improvements. Live contributes only the explicitly approved §91 reuse principles/resources, not the old people-directory UI.
- **BEST-OF RECONCILIATION COMPLETE:** no additional approved Screen 1 mechanism was found that is missing from the current candidate. C2 mobile strengths (compact/adaptive map, in-page suggestions, keyboard selection, readable mobile hierarchy), frozen locality/map work, later mobile search/confirmation and accessibility fixes are already represented. Known unresolved items are not silently merged: map keyboard-equivalent accessibility remains OPEN; Brussels alias/entity-scope mismatch remains OPEN; §§115–116 municipality/result changes are the current product delta.

**NO ENVIRONMENT JUMP:** Screen 1 work continues only in `work/screen1-current` until this checkpoint is explicitly closed or replaced.

## 2. Текущ етап

Проектът има достатъчна основа за следващия етап. **Не се започва от нулата.**

Запазват се:
- public world map / country discovery;
- Supabase проектът и текущият lightweight stack HTML/CSS/JS + Supabase;
- registrations baseline;
- photo upload;
- settlement / city / school / profession signals;
- willing_to_help / open_to_strangers / travel_status;
- connections / blocking;
- accepted private chat;
- privacy основата.

Следващото развитие е orchestration върху тази база чрез **R.E.**, чийто вътрешни части включват Context Engine, Root Graph, Opportunity logic/model и приложимите privacy/permission/safety gates, плюс progressive onboarding и Admin/Owner Operations.


## OWNER STRATEGIC END STATE — TRUST FIRST, SERVICES LATER

Owner потвърди следната стратегическа посока:

- първо се изгражда доверие чрез community продукта;
- „Иванов Ремонти“ НЕ влиза първоначално като реклама;
- services се появяват по-късно, тихо, само при реална нужда и трябва да се усещат като полза, не като marketing;
- първо Лом, после възможност за национално изпълнение чрез „Иванов Ремонти“ + подбрани подизпълнители;
- реални изпълнени услуги могат по-късно да създават доброволен social proof/status, но не fake/automatic reviews;
- community data ≠ automatic business lead;
- точният **Service Trust Mechanism е OPEN** и трябва да се проектира/stress-test-не отделно.

Следващ чат трябва първо да прочете новата секция 0 в `START_HERE.md`.

## 2A. HISTORICAL PRODUCT MODEL SNAPSHOT — 24.09.2026 — SUPERSEDED FOR CURRENT NEXT

**Важно:** този блок пази контекста от 24–25.09.2026. Неговите тогавашни „текущ checkpoint / NEXT“ формулировки са исторически. **§115 и §116 са затворени канонични checkpoints; посоченият по-долу NEXT е исторически. Текущият NEXT след §§117–119 е в §1B.**

Това е текущата рамка, от която следващ чат трябва да продължи:

- **R.E.** = единният вътрешен мотор на продукта.
- R.E. обединява съществуващите **Context Engine + Root Graph + Opportunity logic/model + privacy/permission/safety gates**; тези понятия не се изхвърлят, а са части на един мотор.
- R.E. не се дублира по градове и общности.
- **Лом = първа реална общност + пилот + отправна точка.**
- **Root V1 = всяко canonical населено място в България.**
- **Current Location = отделен глобален сигнал** (държава + населено място).
- **Context Bridge V1 = Root + Current Location (§85).** §104 Pending Action/Need Bridge е запазен като FUTURE / неактивен за V1 след Owner approval; pre-registration user-written need/action не е част от V1.
- Продуктовата логика не е Lom-only.
- **Публичната архитектура „Лом ↔ България“ е ОДОБРЕНА като стратегически принцип на 25.09.2026:** една стабилна продуктова идентичност + Лом като видим origin/pilot + national Root scope + dynamic local context според Root, без автоматично city rebrand. Това approval не избира ново национално име и не заключва финален public copy.
- Старият Lom-centric initial Screen 1 copy в Master §92 **НЕ трябва да се използва като окончателна национална branding истина**. Той изисква повторна проверка спрямо Master §§67, 82 и бъдещото архитектурно решение.
- Mobile Screen 1 prototype е работна лаборатория. Исторически той е бил замразен до low-density CTA / registration-motive test; този test вече е затворен в §114. Prototype implementation остава замразен по по-новата зависимост §115 → Community Identity Naming Contract → Screen 1 dependency revalidation.
- Одитът на клиентската пътека показа риск: при чистене на UI могат да се махнат не само излишни елементи, а и логическите мостове **„защо ме питаш → каква полза → какво ще стане след това“**. След архитектурното решение Screen 1 се преглежда end-to-end по тази логика, а не екран по екран изолирано.

### Историческа стратегическа тестова линия — checkpoint към 24–25.09.2026

Master §§101–112 пазят тестовата линия, която вече е преминала през R.E. TEST 001–015 и public architecture test. Вътрешният R.E. motor е synthesis PASS, а public architecture принципът от §112 е Owner-approved на 25.09.2026.

Исторически следващият незатворен тест е бил **low-density CTA / registration motive**. Той вече е затворен с Owner-approved §114 и **НЕ е текущ NEXT**.

### Исторически NEXT — SUPERSEDED

Следващият списък пази тестовата последователност, довела до §§112/114/115/116. **Не го използвай като CURRENT NEXT.** Текущият NEXT е в §1B по-горе.

1. **Без нов Screen 1 implementation.**
2. R.E. TEST 001–013 се запазват; резултатите им не се започват отначало.
3. Повторната проверка потвърди вече одобрения public boundary: **карта → Current → Root → privacy-safe preview → registration → onboarding → „За теб“**. Не го отваряме наново без нов конфликт на по-високо ниво.
4. Нерегистриран user не създава trusted human actions/content: няма responses, connection/contact действия, user-generated links към други users или влияние върху R.E. learning/routing като идентифициран човек.
5. Root + Current + privacy-safe preview остават допустими преди registration като временен/private preview context; не са trusted profile/matching/routing данни преди confirmation.
6. §104 Pending Action/Need Bridge беше повторно проверен; финалният V1 резултат е в т.8: pre-registration user-written need/action е FUTURE / неактивен.
7. **TEST 014A е завършен** като test result: R.E. може да създава network effect след registration, но не е самостоятелен acquisition/cold-start engine.
8. **OWNER APPROVED:** §104 pre-registration Pending Need/Action е FUTURE / неактивен за V1; Root + Current Context Bridge (§85) остава активен.
9. **TEST 014B е завършен:** confirmed node ≠ автоматично actionable node. Network effect-ът е permission-aware и по подразбиране асиметричен; `open_to_strangers=OFF` не се заобикаля.
10. **TEST 014C е завършен — PARTIAL PASS:** aggregate density + outbound value + contextual voluntary permission могат постепенно да усилват мрежата, но не bootstrap-ват почти нулева density. Permission не се иска за нуждите на системата.
11. **TEST 014D е завършен:** generic referral FAIL; privacy-safe public share е безопасен, но слаб; purpose-bound invite към лично познат външен човек е най-силен кандидат, но НЕ е одобрена функция.
12. **TEST 014E е завършен — FAIL за V1:** purpose-bound invite не решава надеждно identity binding преди registration и добавя privacy/abuse/token сложност. Кандидатът не влиза във V1.
13. **TEST 014 growth family е затворен като checkpoint:** R.E. усилва мрежата след registration, но не се превръща в acquisition/referral engine.
14. **TEST 015 е завършен — R.E. V1 MOTOR PASS:** четирите задължителни сценария са логически покрити без нов механизъм. Остават две външни зависимости: national public framing и честният registration motive при low density.
15. **Public architecture test е завършен:** Lom-only framing FAIL; dynamic `Родени в [Root]` rebrand е рисков; най-силната посока е stable product identity + Лом като origin/pilot + national Root scope + dynamic local context без автоматично rebrand.
16. **OWNER APPROVED — 25.09.2026:** stable product identity + Лом като origin/pilot + national Root scope + dynamic local context без автоматично city rebrand. Ново национално име и финален public copy остават нерешени.
17. **OWNER APPROVED — TEST 016 / 25.09.2026:** при privacy-suppressed low-density state registration boundary остава; CTA е `Запази и продължи`, без обещание за човек/незабавен резултат. Root + Current се пазят през Context Bridge; ако няма Opportunity, `За теб` продължава по одобрения no-result resolver. Историческият exact/safe-broader CTA `Виж какво има за теб` е заменен от Owner-approved §119; unverified Root е уточнен в §120.
18. **TEST 015 external dependencies са затворени на принципно ниво:** national public framing = §112 approved; low-density registration motive = §114 approved.
19. **Screen 1 dependency revalidation е ПАУЗИРАНА на стратегическа зависимост:** разговорът с Owner изясни, че municipality community semantics трябва да се затвори преди финалното Screen 1 wording.
20. **OWNER DIRECTION + AUDITED STRATEGIC CHECKPOINT — Master §115:** community membership в България = canonical община; exact Root = точно населено място/по-силен вътрешен signal. Normal people discovery: exact Root → same municipality → силна друга причина. Active need/moment relevance има приоритет над чистата Root близост.
21. **Public/privacy следствие:** exact public aggregate остава първи; при suppressed exact може да се провери canonical municipality aggregate, само ако самостоятелно покрива threshold. Municipality membership не разрешава person exposure.
22. **Canonical geography:** locality→municipality трябва да идва от versioned official mapping; frozen `lomGroup` е demo и не е source of truth. Няма production/DB import с този checkpoint.
23. **Brand boundary:** `Родени в Лом` не се заключва като финално национално име; municipality community identity + exact Root са отделен local layer. Final national brand остава OPEN.
24. **OWNER APPROVED — Master §116:** Community Identity Naming Contract е затворен за общия случай: exact Root identity + municipality Community identity са отделни човешки нива; community display може да има human label отделно от canonical ID/official name; national brand остава отделен; механично `Родени в + municipality_name` не се използва. Sofia/Столична община остава отделен mandatory research gate.
25. **OWNER HARD CONSTRAINT — СОФИЯ:** случаят „София / Столична община“ НЕ се решава автоматично по общия Naming Contract и НЕ подлежи на импровизирано обобщение. Когато работата стигне до конкретния Sofia case, първо се прави отделно специално проучване; едва след него се предлага решение. Това е директно Owner решение и не се отваря за обсъждане от WORK/ordinary чатове.
26. **HISTORICAL NEXT — SUPERSEDED:** Screen 1 dependency revalidation спрямо §§112, 114, 115, 116 → един end-to-end audit на frozen Screen 1 → едно конкретно предложение → Criteria Check → Owner approval. Без prototype implementation преди това.


## 2B. OWNER STRATEGIC END STATE — TRUST-FIRST SERVICE

- „Родени в Лом“ първо печели доверие чрез собствена community полезност; не стартира като канал за реклама на Ivanov Remonti.
- Service layer влиза тихо и само при реална потребителска нужда/ясна полза.
- Ivanov Remonti е първият реален operational provider, но дългосрочният модел трябва да може да се разрасне от Лом към цяла България чрез собствено изпълнение, координация и подбрани подизпълнители.
- Най-силният бъдещ social proof се търси в доброволни реални user резултати/status-и след действително извършена услуга, не в самореклама или fake reviews.
- Community data не става автоматично business lead.
- **Service Trust Mechanism е OPEN** и предстои отделен design/stress test; няма implementation преди Owner approval.

### Prototype / WORK continuity — current

- `review/work-screen1-approved-direction` = WORK review основа.
- `review/ordinary-screen1-frozen-for-work` = замразен ordinary Screen 1 candidate за независим WORK review.
- `review/ordinary-screen1-c2-mobile` = отделна ordinary mobile C2 линия.
- Не се започва Screen 1 отначало.
- Не се продължава prototype implementation само защото старият handoff го сочи; текущият `START_HERE` §0 + `PROJECT_STATE` имат приоритет за NEXT.
- При връщане към Screen 1: първо dependency revalidation спрямо North Star / national framing / текущите Owner решения, после ограничена prototype работа.


## 3. Текущи важни решения

- **Ново основно правило за човешка полза — одобрено 20.09.2026:** всеки механизъм трябва да носи конкретна полза за конкретния човек според неговия реален контекст — откъде е, къде е сега, какво търси или от какво има нужда в момента. Основният тест е „Каква конкретна полза получава този човек точно сега?“. Ако няма ясен отговор, механизмът не влиза в продукта. Лом остава първата реална общност и отправната точка, но продуктът не е технически или продуктово ограничен само до Лом при вече одобрения национален модел. Пълният OWNER approval checklist е в `START_HERE.md` и Master секция #82.

- **Критерий за отличителен собствен механизъм — одобрен 20.09.2026:** не е достатъчно функцията да е нова. Начинът, по който контекстът, сигналите, privacy, моментът и действието работят заедно, трябва да има разпознаваема собствена продуктова логика. Целта е механизмите на „Родени в Лом“ да са толкова смислено различими, че други продукти по-късно да се питат „Как са го измислили?“. Уникалност без човешка полза не се приема; собствен механизъм се развива само когато е естествено оправдан от ползата и контекста.

- **Уточнение към критерия за уникалност — одобрено от Owner:** уникалността е проверка, не квота за всеки екран. Не се измисля механизъм и не се добавя съдържание само за да има нещо уникално или за да се запълни екранът. Ако собствената продуктова логика не създава естествено оправдан уникален механизъм, избира се най-ясното и полезно стандартно решение.

- **Pre-prototype точка 1 — ОДОБРЕНА 20.09.2026:** публичният aggregate остава реален и включва community присъствието, включително users с `open_to_strangers=OFF`. CTA **„Виж кои са“** се заменя с **„Виж какво има за теб“**. До действието се обяснява: **„Конкретен човек се показва само когато имате ясна обща причина и той позволява нови заявки.“** След registration/onboarding се отваря „За теб“ и се показват само допустими contextual cards. OFF user остава aggregate-only за нови непознати, освен ако сам не изпрати заявка.

- **Pre-prototype точка 2 — ОДОБРЕНА 20.09.2026:** минималният праг за всяка публична тясна комбинация/подгрупа е 5 души. При 0–4 се използва един и същ текст, без да се разкрива дали групата е празна или малка. При 5+ се показват реални размерни нива `5+`, `10+`, `25+`, `50+`, `100+`, не точни бройки. Допуска се безопасно разширяване към по-широк смислен контекст само ако той отделно покрива прага. Публичните филтри са предварително определени, а агрегатите не се обновяват в реално време. Прагът не разрешава показване на самоличност и не заменя Visibility Contract или `open_to_strangers`.

- **Pre-prototype точка 3 — ОДОБРЕНА 20.09.2026:** Root + Current Location от public preview се пренасят през registration/email confirmation като частен и непотвърден pending context. Пазят се само canonical IDs + време + version; не се поставят в URL/analytics/public table и не участват в aggregates, matching, RLS или eligibility. След email confirmation minimum onboarding показва стойностите за потвърждение/редакция с водещо действие **„Потвърди и продължи“**. Едва след това се валидират, записват като реален контекст и pending копието се изчиства. При липсваща/невалидна/изтекла чернова се задават отново само двата минимални въпроса, без блокиране.

- **Задължителна dependency проверка — OWNER DIRECTION 20.09.2026:** решенията не се вземат по памет или чрез изолиране на една функция. Преди предложение се проверява `PRODUCT_FUNCTION_DEPENDENCY_MAP.md` спрямо Master/State и всички комбинирани user states: waiting actions, active needs, Travel, accepted connections, permissions, block/decline, privacy, entry/exit и recovery. Картата се актуализира при всяко ново одобрено решение.

- **Задължителен screen-by-screen analysis protocol — ОДОБРЕН:** всеки екран се проверява последователно по контекст/зависимости → роля → конкретна човешка полза → вход и първи 3 секунди → водещо действие/изход → пълен flow → всички states → privacy/safety/security/законност → mobile UX/четимост → filler → естествена уникалност → техническа цена. WORK CONTROLLER дава един конкретен проблем и най-доброто решение с зависимости и ясни изключения, плюс отделен видим отчет за уникалност; ако няма естествена уникалност, това се казва ясно и нищо не се добавя насила. Следващ важен проблем идва само след Owner решение. Пълният протокол е в `START_HERE.md` §4B и Master §90.

- **Pre-prototype точка 4 — ОДОБРЕНА 20.09.2026:** post-registration no-result contract-ът важи само след registration, email confirmation и завършен minimum onboarding. „Няма допустим непознат“ не означава празно „За теб“. Редът е waiting actions → active need/Travel → релевантни accepted хора → допустими strangers → privacy-safe context → една човешка следваща стъпка. Активна нужда/Travel получава собствен status card и управление, без generic повторен въпрос. Нерелевантни accepted хора и слаби strangers не се използват като filler. Първото истинско no-result състояние обяснява разликата между общност и допустим човек и предлага **„Посочи нужда“**; при следващи влизания без ново действие се използва спокойно състояние, без повтаряне на registration hook-а.

- **Pre-prototype точка 5 — ОДОБРЕНА 20.09.2026:** public aggregate брои веднъж само confirmed-email, completed-onboarding, confirmed-18+, canonical и user-confirmed community profiles, които не са deleted/suspended/banned/test. Pending context и unresolved locality не участват. `open_to_strangers`, снимка, професия, guidance/help, connections, block и decline не влияят на community count. Travel не променя Current Location. Root не изтича; Current Location изтича за current-location aggregates 12 месеца след последното user потвърждение. Всички промени се отразяват при следващия стабилен snapshot, след което отново се прилагат threshold 5 и размерните нива.

- **Pre-prototype точка 6 — ОДОБРЕН SCOPE LOCK 20.09.2026:** текущият screen-by-screen contract и prototype са community-only. Няма Services tab, service request, automatic service opportunity, Ivanov Remonti transition, commercial recommendation или transfer към business layer. Community Guidance остава отделно. National-ready/local-activation Services архитектурата се пази само като future constraint. Старите Services въпроси са задължителни преди бъдещия Services prototype/implementation, не преди текущия community prototype.

- **Screen 1 — Точка 1 ОДОБРЕНА:** от сегашния публичен екран се запазват световната карта като водещ entry point, минималният header, map interaction и тъмносиньо-златистата посока без финален visual lock. Не се пренасят ticker, profile cards, public people tabs, exact counts/zero, direct people browse, country people panel, „Присъедини се, за да пишеш“, директният hook → auth преход или public `select('*')`. Одобреният flow е карта → два context въпроса → privacy-safe aggregate → „Виж какво има за теб“ → registration/confirmation/onboarding/„За теб“. Няма implementation.

- **Screen 1 — Точка 2 ОДОБРЕНА:** анонимният първи viewport съдържа `Родени в Лом`, едно ясно обяснение, world map с community signal само при privacy-safe aggregate 5+, водещо **„А ти къде си на картата?“**, privacy опора **„Показваме общности, не лични профили.“**, вторични `Вход` и `Поверителност`. Няма public identities, exact counts/zero или ticker. Първият изглед не се насилва да бъде уникален; той е вход към отличителния map → context → privacy → Context Bridge → „За теб“ механизъм. Няма implementation.

- **Screen 1 — Точка 3 ОДОБРЕНА:** hook-ът отваря mobile bottom sheet/desktop side panel върху същата видима карта, не registration. Стъпка 1 е **„Къде си сега?“** с privacy/benefit hint, canonical `Държава` → `Населено място`, controlled lookup fallback, без GPS/IP и без URL/analytics/public write. След валиден избор картата потвърждава чрез country focus/selected state, без public count; CTA **„Продължи към „Откъде си?““** отваря стъпка 2. Visual и uniqueness отчетите са затворени в Master §94. Няма implementation.

- **Screen 1 — Точка 4 ОДОБРЕНА:** стъпка 2 остава в същия panel и показва Current summary + `Промени`, **„Откъде си?“**, national canonical Root search, benefit/privacy hints и CTA **„Виж какво показва картата“**. Лом е priority, не hard limit. Unverified Root не създава exact result и не блокира по-широк допустим Current result. Картата показва различими `Сега`/`Откъде си` markers без подвеждаща route линия. Visual и uniqueness отчетите са в Master §95. Няма implementation.

- **Screen 1 — Точка 5 ОДОБРЕНА:** preview-ът остава върху видимата карта и показва context summary + един допустим result. Exact `Root + Current` се показва само при threshold 5 чрез bands `5+`, `10+`, `25+`, `50+`, `100+`; 0–4 използват едно общо privacy състояние. Допуска се само едно предварително определено смислено safe broadening ниво, което самостоятелно покрива прага; за пилота е „Лом и региона“. CTA винаги е **„Виж какво има за теб“** и не обещава конкретни хора. Visual и uniqueness отчетите са в Master §96. Няма implementation.

- **Screen 1 — Точка 6 ОДОБРЕНА; SCREEN 1 CONTRACT COMPLETE:** техническа грешка никога не се представя като `0–4`, zero или community result. Loading пази map/context; retry повтаря само failed операцията; draft-ът и валидното друго място се запазват. След повторен aggregate failure се допуска secondary **„Продължи без публичен резултат“** с private pending context, без измислена бройка. External lookup failure не означава, че мястото не съществува. Visual, accessibility и uniqueness отчетите са в Master §97. Няма implementation.

- **Screen 1 review prototype — РЕАЛИЗИРАН 20.09.2026; ОЧАКВА OWNER REVIEW:** `prototype-screen1.html` покрива одобрения contract от Master §§91–97 с demo data, mobile bottom sheet/desktop side panel, exact/safe-broader/suppressed резултати и error/retry recovery. Това е отделен review артефакт; `index.html`, Supabase и DB не са променяни. „Няма implementation“ в историческите Screen 1 approval записи означава, че няма production implementation; актуалният review-prototype status е този запис и Master §98.

- **Prototype Release Gate — ОДОБРЕН 20.09.2026:** първият Screen 1 candidate не минава mobile visual approval заради дребни текстове и слаба визуална тежест на главната кука. Вторият candidate също е отхвърлен: новият код е зареден, но Android/WebView продължава да активира desktop layout, което доказва недостатъчност на width-only breakpoint-а. Master §99 вече изисква mobile-base/desktop-opt-in архитектура, hard mobile floors, viewport/device diagnostics, state matrix, three-second test, visual evidence и независим controller pass. Текущият status е **DEVICE-AWARE CORRECTION CANDIDATE**, не „mobile verified“.

- Human-readability е основно UX правило: важният текст и действията са достатъчно големи, ясни и контрастни; mobile се проверява първо; не се жертва разбираемост заради по-голяма плътност.

- Mobile-first е основно продуктово правило: първо се проектира и проверява mobile; desktop може да е по-плътен и да използва повече пространство, но не променя логиката/йерархията. При конфликт mobile UX има приоритет.

- **Visual Hierarchy Contract — ОДОБРЕН:** всеки screen contract и prototype използва ясни mobile type роли (`26–30px` основно послание, `22–24px` въпрос, `18–20px` section title, минимум `16px` body/CTA, `14–15px` helper), семантични color roles, минимум `4.5:1` нормален и `3:1` голям текст, `48px` важни touch targets, видим focus и системни spacing нива. Подсказките обясняват полза/privacy/следващо действие и стоят до свързания елемент. Всяко предложение има отделен visual hierarchy report. Пълният contract е в `START_HERE.md` и Master §93.

- P0-6 ordinary-user registration V1: email + password, show/hide, минимум 12 знака с кратка подсказка, 18+, Terms/Privacy, email confirmation. Без profile/context полета в първата регистрационна форма.

- P0-6 auth direction: email + password е основният ordinary-user модел. Взема се доказаният password UX от Popitai.Lom (show/hide, confirm, inline BG validation, email confirmation, forgot/reset) и се доразвива специално за Rodeni; magic link не е основният login.

- Role matrix V1: Admin управлява системата; Moderator пази community/safety средата и не е „малък Admin“. Service/business, role management, infrastructure, hard delete и exceptional chat access са Admin/Owner scope.

- Owner access must remain technically possible: архитектурата не трябва необратимо да заключва Admin/Owner извън private messages при реален dispute/safety/security/legal case. Достъпът остава case-specific, минимален, прозрачно описан и audit-ван.

- Admin/Owner exceptional chat access: няма рутинно четене, но при конкретен report/dispute/safety/security/legal case Owner може да прегледа минимално необходимото съдържание; причината и достъпът се audit-ват. Moderator няма общ такъв достъп.

- Structured Travel V1: „Следващо прибиране в Лом“ = start/end date + optional settlement, максимум един active plan, exact dates само в 18+ community контекст, automatic expiry, без тежък travel planner.

- Performance/quality invariant: пазим сайта лек, но не жертваме видимо качество. Ако осезаемо по-добър вариант е умерено по-тежък, tradeoff-ът се докладва предварително и Admin/Owner решава на място.

- Connection pair integrity: максимум една active relationship за unordered pair A+B. Block е отделен safety механизъм; само blocker може да unblock. Atomic backend/RPC enforcement е задължително при implementation.

- `open_to_strangers` = разрешение за нов входящ contact. OFF спира нови входящи connection requests, но не прекратява accepted/pending state и не пречи user сам да изпрати заявка.

- V1 safety policy: регистрация/matching/contact/chat = **18+**. Текущото техническо `age >= 14` е старо поведение и трябва да се промени при implementation.

- Собственикът е **Admin/Owner — най-високата роля**.
- Moderator е бъдеща по-ниска оперативна роля.
- Admin/Owner има отделен защитен staff вход; URL или скрит бутон не са security.
- Staff role е DB-backed security identity и трябва да се налага и в backend/RLS/RPC.
- Формите следват общ BG UX стандарт: labels, hints, inline validation, loading, success/error state, next step, duplicate-submit protection, accessibility и backend enforcement.
- От Popitai.Lom се пренасят доказани security/form patterns, но не се копира продуктът 1:1.
- Ordinary-user auth посоката вече е заключена: email + password; текущият magic-link код е старо поведение до implementation.
- Законността и нормативното съответствие са hard constraint, не продуктова опция.
- За minors/safety първо се прилага задължителната правна рамка; само допълнителните ограничения над законовия минимум са продуктово/safety решение.

## 4. Supabase — historical verification, не текущ runtime статус

Последната разрешена проверка/промяна е от 16.11.2026, обобщена в §1B и `review/supabase-v1-readiness.md`. Предишният SECURITY DEFINER view ERROR е отстранен с Owner-approved `20261116190151`; не го възкресявай като непоправен проблем. Helper grants, leaked-password protection, anon client test, 18+, contact gates и privacy-safe aggregate/UI остават за implementation/security review. Историческите 2/1/0 counts и ACTIVE_HEALTHY не са нова проверка към 04.12.2026. Без ново Owner разрешение няма Supabase mutation.

## 5. Отворени P0 решения преди full implementation

End-to-end contract-ът **User Context Engine ↔ Admin/Owner Operations Engine е одобрен на 19.09.2026**.

Остават:
- security remediation plan;
- точните ranking/cooldown правила на Context Engine.

## 6. HISTORICAL APPROVED CONTRACTS — НЕ Е CURRENT NEXT

**Този раздел пази одобрени договори и pre-prototype история. Не започвай работа от заглавието му. Текущият NEXT е само в §1B; §2A, т.26 е историческа проверка.**

- **P0-7 Visibility contract — ОДОБРЕНО:** 3 нива: (1) нерегистриран вижда само карта + privacy-safe агрегати, без самоличности; (2) регистриран непознат вижда кратка contextual card само при силна обяснима причина, не пълен профил; (3) accepted connection отключва комуникация, не автоматично всички лични данни. Email/телефон/точна възраст/точен адрес не са автоматично публични. Travel се показва само когато е релевантно към конкретна нужда. `open_to_strangers=OFF` спира actionable inbound discovery, но user остава в aggregate counts и може сам да изпраща outbound заявки. Няма implementation още.

- **P0-7 Public hook / карта — ОДОБРЕНО:** публичната карта остава първи entry point с кука **„А ти къде си на картата?“**. Преди регистрация user дава „Къде си сега?“ + „Откъде си?“ и получава реален, privacy-safe агрегат. CTA след всеки допустим резултат, включително privacy-suppressed резултат: **„Виж какво има за теб“**; кратко обяснение: **„Конкретен човек се показва само когато имате ясна обща причина и той позволява нови заявки.“** Въведените Root + Current Location се пренасят в onboarding-а, без повторно попълване. Старото „Присъедини се, за да пишеш“ не е финалната hook логика. Няма implementation още.

- **P0-7 „Жив контекст“ — ОДОБРЕНО:** вътрешен Context Engine принцип: Root + Current Location + временен контекст + активна нужда + accepted връзки + „защо сега“. Не е нов раздел и не добавя UI сложност; само променя временно приоритета на релевантните възможности.

- **P0-7 „Ти“ — ОДОБРЕНО:** лек контролен център без претрупване. Първият екран показва само идентичност, Root, Current Location, активен временен контекст и ключови разрешения. Вторичните настройки са отделени. Уникалността идва от Context Engine, не от повече UI.

- **P0-7 „Твоите хора“ — ОДОБРЕНО:** спокоен списък с accepted връзки, търсене по име, кратки актуални статуси само когато има смисъл, индикатор за нови съобщения, без отделен ranking/feed. „Премахни от моите хора“ и „Блокирай“ са различни действия. Няма implementation още.

- **P0-7 „За теб“ — ОДОБРЕНО:** окончателният ред е „Чака теб“ → „Полезно точно сега“ → „Хора, които има смисъл да познаваш“. Слабите сигнали не заемат силни позиции сами. Известията са по-строги от in-product показването. Home показва максимум 3 актуални карти. Няма implementation още.

- **P0-7 Приети връзки — ОДОБРЕНО:** accepted хората стоят постоянно в „Твоите хора“. В „За теб“ се появяват само при нов релевантен статус/момент. При конкретна нужда и равна релевантност познатият има предимство пред непознат. CTA за accepted connection е „Пиши на [име]“, не „Свържи се“. Няма implementation още.

- **P0-7 Travel need UX — ОДОБРЕНА КОРЕКЦИЯ:** „Търся човек, който пътува“ събира само От → До → около коя дата. Не се иска публично какво точно трябва. След свързване хората уточняват всичко сами в чат, по телефон или по друг избран от тях начин. Системата само намира подходящия човек и не управлява подробностите по предаването/помощта.

- **P0-7 Двустранен travel matching — ОДОБРЕН:** „Пътувам“ се среща с „Търся човек, който пътува“. Първо се гледат маршрут → дата → вид помощ; Root се използва чак за подреждане между еднакво подходящи хора. Travel permission е само за конкретното пътуване и е отделно от общото разрешение за заявки. Не се включва превоз на хора засега. Няма implementation още.

- **P0-7 Личен временен статус „Пътувам“ — ОДОБРЕН:** user сам задава От → До → дата/период → по желание връщане. По желание отбелязва „Мога да помогна с:“ малък пакет, документи, предаване на нещо, информация за пътуването или друго малко нещо. Travel статусът изтича автоматично и не прави user-а куриер/превозвач/доставчик. Няма implementation още.

- **P0-7 Заявки за свързване — ОДОБРЕНО:** „Искаш ли подходящите хора да могат да се свързват с теб?“ / „Само когато имате реална обща връзка. Ти решаваш кого да приемеш.“ / „Да, позволявам заявки за свързване.“ Default OFF. ON допуска само релевантни inbound заявки; OFF не пречи на outbound. При отказ: 90 дни пауза за същата двойка и нова заявка след това само при нова реална причина. Block прекъсва discovery/contact. V1 лимит: до 5 нови outbound заявки за 24 часа. Няма implementation още.

- **Уточнение към Root matching hierarchy — ОДОБРЕНО:** областта остава наличен, но слаб резервен контекст. Не е сред основните Root нива и сама по себе си не е достатъчна за силна препоръка; използва се само заедно с друга добра обща причина.

- **P0-7 Root matching hierarchy — ОДОБРЕН:** първо точно същото населено място, после същата община, после силен non-Root контекст. Потребителят избира само населеното място; принадлежността към община се определя системно от canonical географски данни. Областта сама не е достатъчна за силна personal recommendation. Няма implementation още.

- **P0-7 Community Guidance Signal — ОДОБРЕН:** user-facing семантика „Информация, съвет и насока“. Въпрос: „Би ли споделил информация, съвет или насока, когато можеш?“ Това е community capability, не платена услуга, не каталог и никога не участва в Service Engine. Използва се само при реална обща причина/explicit need и не заобикаля `open_to_strangers`. Няма implementation още.

- **P0-7 Onboarding Block 3 — ОДОБРЕН:** „Къде си сега?“ + подсказка „Избери къде живееш в момента. Така можем да ти показваме хора наблизо.“ + полета Държава → Населено място. Root и Current Location са отделни сигнали. С това minimum onboarding V1 е затворен като 1 mobile-first екран: Име/прякор → Откъде си? → Къде си сега? Няма implementation още.

- **ОДОБРЕНО за бъдещия слой „Услуги“:** архитектурата е национално подготвена, но услугите се активират по населено място/район; първоначално само Лом е ON. Community и Services activation са независими. Няма implementation сега.




- Onboarding block 1 — Identity е одобрен: „Как да те виждат другите?“ + „Напиши името или прякора, с който искаш да се показваш в „Родени в Лом“.“ + поле „Име или прякор“.
- **P0-7 Onboarding Block 2 — ОДОБРЕН:** „Откъде си?“ → едно национално поле за населено място в България. Лом + населените места от общината могат да са priority choices за пилота, но Root не е ограничен до Лом. Context Engine трябва да работи с canonical root locality, без hardcoded Lom-only логика. Няма implementation сега.


**P0-7 approved:** Hybrid locality resolution е одобрено: запазват се local country/city lists; при липсващо място има explicit fallback към controlled external lookup; избраното място има canonical identity; last-resort ръчно добавено място остава pending/unverified и не създава A-level exact-locality match. Не е реализирано.

**P0-7 current checkpoint:** Explain-while-asking UX принципът е ОДОБРЕН. Minimum Context, visibility contract, canonical locality strategy, public continuity и pre-prototype privacy/flow blockers са затворени като продуктови решения. Photo/school/profession/help/travel идват адаптивно след първа стойност. Точните ranking/cooldown, notification delivery и DB/RLS механизми остават преди implementation, но не блокират screen-by-screen prototype contract-а.


**P0-7 post-confirmation onboarding е ЗАТВОРЕН като продуктов contract:** след email confirmation minimum onboarding е Име/прякор → Root → Current Location; pre-registration Root/Current се пренасят като private pending context и се потвърждават/редактират, без повторно попълване от нулата. Няма implementation още.


## 6A. PRE-PROTOTYPE CHECKPOINT — 20.09.2026

### Заключено преди прототипа

Вече са одобрени и не се отварят отначало без конкретен конфликт:
- minimum onboarding: Име/прякор → Откъде си? → Къде си сега?;
- Root hierarchy;
- „За теб“ priority model;
- „Твоите хора“;
- „Ти“ като лек control center;
- accepted-connection behavior;
- connection-request permission model;
- travel model;
- Community Guidance;
- „Жив контекст“;
- public hook върху картата: **„А ти къде си на картата?“**;
- pre-registration preview с Current Location + Root и реален privacy-safe aggregate;
- visibility contract с 3 нива: public aggregate → contextual stranger card → accepted relationship + communication.

### Важно: НЕ е още заключено

Следните точки НЕ трябва да се приемат автоматично само защото са предложени или присъстват в по-стари документи:
- окончателният визуален и screen-by-screen layout;
- точните DB/RLS/schema промени за новия contract.

### Logged-in architecture/navigation contract — ОДОБРЕНО 20.09.2026

Постоянните главни секции са:
- **За теб** — default след onboarding; какво има значение сега;
- **Карта** — свободно разглеждане на места, общности и privacy-safe агрегирани данни; конкретен непознат само при силна и ясна причина според Visibility Contract;
- **Хора** — само „Твоите хора“ / accepted connections; никога discovery на непознати;
- **Ти** — личен контекст и control center.

Travel не е постоянен tab:
- „Пътувам“ се управлява като временен личен контекст от „Ти“;
- „Търся човек, който пътува“ е активна нужда през „За теб“.

Chat не е постоянен tab:
- основно се отваря през „Хора“ → човек → „Пиши“;
- при релевантно действие в „За теб“ може да се отвори директно.

Public → registered continuity:
**карта → public hook → preview → registration → onboarding → „За теб“**.

### HISTORICAL NEXT — SUPERSEDED / НЕ ИЗПОЛЗВАЙ КАТО ТЕКУЩ NEXT

Този блок пази стария pre-prototype маршрут за audit trail. **Текущият NEXT е §2A, т.26: Screen 1 dependency revalidation по §§112/114/115/116.**

Допълнителните pre-prototype рискове са били затваряни **един по един** по OWNER approval criteria.

- Точка 1 — public aggregate → personal value contract: **ОДОБРЕНА**.
- Точка 2 — privacy праг и адаптивна публична видимост: **ОДОБРЕНА**.
- Точка 3 — „Контекстов мост“ през registration и email confirmation: **ОДОБРЕНА**.
- Преди точка 4 е създаден и задължително се използва `PRODUCT_FUNCTION_DEPENDENCY_MAP.md`; т.4 не се решава само като изолиран empty state.
- Точка 4 — post-registration no-result contract: **ОДОБРЕНА**.
- Точка 5 — Aggregate Eligibility Contract: **ОДОБРЕНА**.
- Точка 6 — Services scope lock за текущия community prototype: **ОДОБРЕНА**.
- Допълнителните pre-prototype blockers са **ЗАТВОРЕНИ**.
- Screen 1, Точка 1 — reuse boundary и основен flow: **ОДОБРЕНА**.
- Screen 1, Точка 2 — първоначално публично състояние и първите 3 секунди: **ОДОБРЕНА**.
- Screen 1, Точка 3 — context panel и „Къде си сега?“: **ОДОБРЕНА**.
- Screen 1, Точка 4 — „Откъде си?“ и Root selection: **ОДОБРЕНА**.
- Screen 1, Точка 5 — privacy-safe preview, 0–4 и safe broadening: **ОДОБРЕНА**.
- Screen 1, Точка 6 — loading/network/error, retry и recovery: **ОДОБРЕНА**.
- **Screen 1 contract: ЗАВЪРШЕН.**
- **Screen 1 interactive review prototype: ПУБЛИКУВАН, НО ПЪРВИЯТ MOBILE VISUAL PASS Е ОТХВЪРЛЕН.**
- Следва **initial mobile correction candidate → реална Owner phone проверка на Точка 1 → одобрение или конкретна корекция**. Без промяна на `index.html`, production/Supabase implementation или Screen 2 преди това.

След затварянето на тези ограничени точки се довършва **screen-by-screen contract** за вече одобрената архитектура:
- каква е ролята на всеки екран;
- кое е водещото действие;
- какви състояния трябва да има;
- как преминава user-ът между екраните;
- без финален визуален дизайн и без код.

След Owner одобрение на screen-by-screen contract-а се прави пълен интерактивен mobile-first prototype.

Не започвай prototype implementation преди това.

## 7. Source-of-truth правило

При голяма промяна на вече одобрена логика не се оставят два противоречащи варианта.

Задължително:
- актуализира се каноничният документ;
- записва се дата;
- записва се, че решението е одобрено от Admin/Owner;
- посочва се кое старо решение заменя;
- посочва се текущият implementation status;
- при реализация се добавя commit/migration/ref.

Дребни технически промени остават в Git history и се групират в checkpoint, вместо да се пълнят документите.

Текущият значим checkpoint е Master §99: Release Gate е одобрен, първите два mobile candidates са отхвърлени и initial state се коригира чрез mobile-base/desktop-opt-in архитектура с видим device report. Technical pass не означава mobile/Owner approval.

## 8. Исторически значим checkpoint — НЕ Е ТЕКУЩИЯТ CHECKPOINT

Текущият значим checkpoint е Master §115 / Municipality Community Graph и §2A, т.24 по-горе. Блокът отдолу се пази само като история.

На 19.09.2026 Admin/Owner одобри end-to-end operating contract-а:
**User Context Engine + Admin/Owner Operations Engine**.

Потвърдено е, че архитектурата стъпва върху текущата база, а не я заменя.

Открити са четири P0 несъответствия преди implementation:
`open_to_strangers`, minors/14+, connection pair integrity и structured travel.

**P0-1: 18+ — затворено. P0-2: inbound contact gate — затворено. P0-3: unordered pair + separate safety block — затворено. P0-4: structured travel — затворено. P0-5: role matrix — затворено. P0-6: registration V1 — затворено. Следва P0-7: post-confirmation onboarding.**


## 9. HISTORICAL SCREEN 1 DISTANCE CHECKPOINT — 26.09.2026 (NEXT SUPERSEDED)

**Current ↔ Root distance context — OWNER APPROVED и implemented in review candidate.**

- active implementation: `work/screen1-current` / `prototype-screen1-map-interaction-lab.html`;
- implementation commit: `0e9d4ee05f2aa0d0256a8237090353a41d7873ff`;
- latest bounded copy refinement: `c12b25cf96508b6f54e94c4333ba5cea14060b27`;
- когато има потвърдени Current + Root с canonical geo coordinates, картата показва лека връзка между тях и приблизително географско разстояние;
- това НЕ е route/flight distance и НЕ използва routing API;
- distance calculation е presentation/context layer, не R.E. logic;
- safe-broader пази exact Root; Community не става трета лична map точка;
- след registration километри не стоят постоянно — logged-in продуктът се води от текущия човешки контекст;
- историческият contract е Master §118; действащият override е §121. Production изискването и distance разширяването са спрени.

**HISTORICAL QA RESULT (преди §119 и последните текстови промени):** ограничен mobile visual run на exact 390, safe-broader 390, suppressed 390, registration boundary, exact 360 и exact 412 даде 6/6 PASS за тогавашния candidate. Този PASS не покрива по-новия текст и не е Owner freeze. Текущият NEXT е в §1B: човешки език/пътека → нов bounded mobile recheck → WORK review → Owner decision.
