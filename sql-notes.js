/* =====================================================================
   SQL · Zero to Hero — "SQL Notes" tab  (drop-in add-on)
   ---------------------------------------------------------------------
   HOW TO ADD IT TO THE EXISTING PAGE
   Paste this whole file inside a <script> … <\/script> tag placed just
   before </body> — i.e. AFTER the page's last existing <\/script>.
   (Or save it next to index.html and add:  <script src="sql-notes.js"><\/script>)

   What it adds, without changing any existing code:
   • "Course | SQL Notes" tabs in the top bar (+ a CTA button in the hero)
   • A full notes view: 25 topics, Basics → Intermediate → Advanced
   • Its own chapter list in the sidebar, search box and level filter
   • Runnable examples on the same 5 × 20 sample database
   • "Mark as read" per topic (shares the page's saved progress)
   • Links: #notes opens the tab, #n01 … #n25 open a topic
   ===================================================================== */
(function(){
'use strict';

/* ---------- content helpers (local names — no clash with the page) ---------- */
const P=c=>({t:'p',c}), H=c=>({t:'h',c}), U=items=>({t:'ul',items}), O=items=>({t:'ol',items});
const R=c=>({t:'code',c,run:true});                 // runs on the sample DB
const X=(c,lang)=>({t:'code',c,run:false,lang:lang||'Reference · other dialects'});
const N=c=>({t:'note',c}), TIP=c=>({t:'note',c,tip:true});
const T=(head,rows)=>({t:'tbl',head,rows});
const K=items=>({t:'keys',items});                  // key takeaways box
const c=s=>`<code class="ni">${s}</code>`;

/* ===================================================================== */
/*                                NOTES                                  */
/* ===================================================================== */
const NOTES=[
/* ============================== BASICS ============================== */
{level:'Basics',id:'n01',title:'Databases, tables & keys',
 tag:'The vocabulary every SQL conversation assumes you already know.',
 blocks:[
  P(`A <strong>database</strong> is an organised, persistent collection of data. A <strong>DBMS</strong> (Database Management System) is the software that stores it, enforces rules on it and answers queries. A <strong>relational</strong> DBMS (RDBMS) stores data in <strong>tables</strong> that relate to each other through <strong>keys</strong> — PostgreSQL, MySQL, SQL Server, Oracle, SQLite, and cloud warehouses such as BigQuery and Snowflake.`),
  T(['Term','Also called','Meaning'],[
   ['Table','Relation, entity','A set of rows describing one kind of thing (customers, orders)'],
   ['Row','Record, tuple','One instance — one customer, one order'],
   ['Column','Field, attribute','One property with one data type'],
   ['Schema','Database structure','The tables, columns, types and constraints (also: a namespace like sales.orders)'],
   ['Cardinality','—','Number of distinct values in a column; also 1:1 / 1:N / M:N between tables'],
   ['Grain','Granularity','What exactly one row represents — "one row per order line"']]),
  H('Types of keys'),
  T(['Key','What it is','Sample database example'],[
   ['Primary key (PK)','Uniquely identifies every row; never NULL; one per table','orders.order_id'],
   ['Foreign key (FK)','Column that references a PK in another (or the same) table','orders.customer_id → customers.customer_id'],
   ['Candidate key','Any column set that could serve as the PK','customers.email (if it were unique)'],
   ['Alternate key','A candidate key not chosen as PK; enforced with UNIQUE','—'],
   ['Composite key','A key made of 2+ columns','(order_id, product_id) on a line-items table'],
   ['Surrogate key','Meaningless system-generated id','employee_id 1, 2, 3 …'],
   ['Natural key','A real-world identifier','email, PAN, passport number'],
   ['Self-referencing FK','FK pointing to the same table','employees.manager_id → employees.employee_id']]),
  H('Relationships'),
  U([`<strong>One-to-one (1:1)</strong> — one row matches at most one row (employee ↔ employee_bank_details).`,
     `<strong>One-to-many (1:N)</strong> — the most common: one customer has many orders. The FK lives on the "many" side.`,
     `<strong>Many-to-many (M:N)</strong> — orders contain many products, products appear in many orders. Modelled with a <strong>junction / bridge table</strong> — here ${c('order_items')}.`]),
  P(`Ask the database to describe itself — every engine has a catalogue. In SQLite it is ${c('sqlite_master')} and ${c('PRAGMA')}; elsewhere it is ${c('information_schema')}.`),
  R(`-- Columns, types and PK flag of the orders table
PRAGMA table_info('orders');`),
  R(`-- Which foreign keys does order_items have?
PRAGMA foreign_key_list('order_items');`),
  X(`-- Standard (PostgreSQL, MySQL, SQL Server, Snowflake…)
SELECT column_name, data_type, is_nullable
FROM information_schema.columns
WHERE table_name = 'orders'
ORDER BY ordinal_position;`),
  H('OLTP vs OLAP'),
  T(['','OLTP (transactional)','OLAP (analytical)'],[
   ['Purpose','Run the business: place orders, update stock','Analyse the business: trends, KPIs, dashboards'],
   ['Typical query','Read/write a few rows by key','Scan & aggregate millions of rows'],
   ['Design','Normalised (3NF), many small tables','Denormalised star schema, wide tables'],
   ['Examples','PostgreSQL, MySQL, SQL Server','BigQuery, Snowflake, Redshift, Databricks'],
   ['Analyst touches','Source data, replicas','Most daily work']]),
  K(['Know your table\'s <strong>grain</strong> before writing any query — most wrong numbers come from misunderstanding it.','PK = unique + not null. FK = points at a PK.','M:N relationships always need a bridge table.'])
 ]},

{level:'Basics',id:'n02',title:'SQL command families',
 tag:'DDL, DML, DQL, DCL and TCL — what each group does and when you\'ll use it.',
 blocks:[
  T(['Family','Full form','Commands','Used for'],[
   ['DDL','Data Definition Language','CREATE, ALTER, DROP, TRUNCATE, RENAME','Define / change structure'],
   ['DML','Data Manipulation Language','INSERT, UPDATE, DELETE, MERGE','Change the data inside tables'],
   ['DQL','Data Query Language','SELECT','Read data — 90% of an analyst\'s day'],
   ['DCL','Data Control Language','GRANT, REVOKE','Permissions'],
   ['TCL','Transaction Control Language','BEGIN, COMMIT, ROLLBACK, SAVEPOINT','Group changes into all-or-nothing units']]),
  H('DELETE vs TRUNCATE vs DROP — a classic'),
  T(['','DELETE','TRUNCATE','DROP'],[
   ['Removes','Chosen rows (WHERE)','All rows','The whole table + structure'],
   ['Family','DML','DDL','DDL'],
   ['WHERE allowed','Yes','No','No'],
   ['Rollback-able','Yes (in a transaction)','Depends on engine (yes in Postgres/SQL Server, no in MySQL/Oracle)','Depends on engine'],
   ['Fires row triggers','Yes','No','No'],
   ['Resets identity counter','No','Usually yes','N/A'],
   ['Speed','Slow on big tables (row by row, logged)','Very fast (deallocates pages)','Fast']]),
  R(`-- DELETE with a WHERE, then count what is left
DELETE FROM orders WHERE status = 'cancelled';
SELECT status, COUNT(*) AS n FROM orders GROUP BY status;`),
  N(`SQLite has no TRUNCATE — ${c('DELETE FROM t;')} with no WHERE is optimised into a fast truncate.`),
  X(`-- DCL (server databases)
GRANT SELECT ON sales.orders TO analyst_role;
REVOKE INSERT, UPDATE ON sales.orders FROM intern_user;`),
  K(['Analysts mostly write DQL; DDL/DML show up in staging tables, temp tables and data fixes.','TRUNCATE is DDL — it is all-or-nothing and cannot filter.'])
 ]},

{level:'Basics',id:'n03',title:'Data types',
 tag:'Pick the right type and half your cleaning problems never happen.',
 blocks:[
  T(['Category','Common types','Notes'],[
   ['Whole numbers','SMALLINT, INT, BIGINT','BIGINT for ids and counts that may grow past 2.1 billion'],
   ['Exact decimals','DECIMAL(p,s), NUMERIC(p,s)','Use for money: DECIMAL(12,2) = 10 digits before, 2 after'],
   ['Approximate','REAL, FLOAT, DOUBLE','Fast but inexact (0.1 + 0.2 ≠ 0.3) — never for money'],
   ['Fixed text','CHAR(n)','Pads with spaces; good for codes like country ISO2'],
   ['Variable text','VARCHAR(n), TEXT, STRING','VARCHAR(n) limits length; TEXT/STRING is unbounded'],
   ['Date & time','DATE, TIME, TIMESTAMP, TIMESTAMPTZ, DATETIME','Store in UTC; TIMESTAMPTZ keeps the zone'],
   ['Boolean','BOOLEAN / BIT','SQLite & MySQL store it as 0/1'],
   ['Semi-structured','JSON, JSONB, VARIANT, ARRAY, STRUCT','Postgres JSONB, Snowflake VARIANT, BigQuery STRUCT/ARRAY'],
   ['Other','UUID, BLOB/BYTEA, ENUM, GEOGRAPHY','Engine-specific']]),
  H('SQLite is dynamically typed'),
  P(`SQLite stores every value in one of five <strong>storage classes</strong> — NULL, INTEGER, REAL, TEXT, BLOB — and a column only has a type <em>affinity</em>. Dates are kept as ISO text (${c("'2024-01-05'")}), which sorts and compares correctly because the format is year-month-day.`),
  R(`SELECT typeof(42)          AS int_val,
       typeof(4.2)         AS real_val,
       typeof('4.2')       AS text_val,
       typeof(NULL)        AS null_val,
       typeof(order_date)  AS date_col,
       typeof(amount)      AS amount_col
FROM orders LIMIT 1;`),
  H('Implicit vs explicit conversion'),
  R(`SELECT '10' + 5                    AS implicit_math,   -- text coerced to number
       CAST('2024' AS INTEGER) + 1   AS explicit_cast,
       CAST(7 AS REAL) / 2           AS real_division,
       '10' < '9'                    AS text_compare,    -- 1: compared as text!
       CAST('10' AS INTEGER) < 9     AS number_compare;`),
  N(`${c("'10' &lt; '9'")} is <strong>true</strong> as text because "1" sorts before "9". Numbers stored as text are a classic silent bug — cast them before comparing or sorting.`),
  K(['Money → DECIMAL. IDs → INT/BIGINT. Timestamps → TIMESTAMP in UTC.','Dates as text only work in ISO YYYY-MM-DD format.','Always CAST explicitly when types are mixed.'])
 ]},

{level:'Basics',id:'n04',title:'Anatomy of a SELECT',
 tag:'The six clauses, the order you write them, and the order the engine runs them.',
 blocks:[
  X(`SELECT    columns / expressions / aggregates      -- what to show
FROM      table(s) + JOINs                         -- where from
WHERE     row filter                               -- which rows
GROUP BY  bucket columns                           -- collapse into groups
HAVING    group filter                             -- which groups
ORDER BY  sort keys                                -- in what order
LIMIT     n  OFFSET m;                             -- how many`,'Written order'),
  T(['Step','Clause','Can it see SELECT aliases?'],[
   ['1','FROM / JOIN (incl. ON)','No'],['2','WHERE','No'],['3','GROUP BY','No (SQLite/MySQL/BigQuery allow it)'],
   ['4','HAVING','No (SQLite/MySQL allow it)'],['5','SELECT (then DISTINCT)','—'],['6','ORDER BY','Yes'],['7','LIMIT / OFFSET','—']]),
  P(`Window functions are computed during step 5, after WHERE/GROUP BY/HAVING — which is why you cannot filter on a window function in WHERE (you wrap it in a CTE instead).`),
  R(`-- Every clause in one query
SELECT   c.country,
         COUNT(*)            AS orders,
         SUM(o.amount)       AS revenue
FROM     orders o
JOIN     customers c ON c.customer_id = o.customer_id
WHERE    o.status <> 'cancelled'
GROUP BY c.country
HAVING   COUNT(*) >= 2
ORDER BY revenue DESC
LIMIT    3;`),
  H('Good SELECT habits'),
  U([`Name columns instead of ${c('SELECT *')} — the output documents itself and columnar warehouses bill per column read.`,
     `Alias every table in a join (${c('o')}, ${c('c')}) and prefix every column with it.`,
     `Alias every computed column with ${c('AS')} — reports and BI tools need stable names.`,
     `Use ${c('SELECT * … LIMIT 10')} only to peek at a new table.`]),
  K(['Logical order: FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY → LIMIT.','That order explains why aliases work in ORDER BY but not in WHERE.'])
 ]},

{level:'Basics',id:'n05',title:'Filtering in depth',
 tag:'Operators, precedence, pattern matching and the date-range trap.',
 blocks:[
  T(['Operator','Meaning','Example'],[
   ['= , <> , !=','Equal / not equal',"status <> 'cancelled'"],
   ['< > <= >=','Comparisons','amount >= 300'],
   ['BETWEEN a AND b','Inclusive range: >= a AND <= b','price BETWEEN 40 AND 100'],
   ['IN (…)','Matches any value in a list',"country IN ('India','Japan')"],
   ['LIKE','Pattern: % any run, _ one char',"email LIKE '%@gmail.com'"],
   ['IS NULL / IS NOT NULL','Missing / present','phone IS NULL'],
   ['AND, OR, NOT','Logical combination','a AND (b OR c)'],
   ['EXISTS (subquery)','Subquery returns ≥ 1 row','see Subqueries']]),
  H('Precedence: NOT → AND → OR'),
  R(`-- Without brackets AND binds first, so this means:
--   completed-and-big  OR  any shipped order
SELECT order_id, status, amount
FROM orders
WHERE status = 'completed' AND amount > 500 OR status = 'shipped';`),
  R(`-- With brackets: big orders that are completed or shipped
SELECT order_id, status, amount
FROM orders
WHERE amount > 200 AND (status = 'completed' OR status = 'shipped');`),
  H('LIKE patterns'),
  T(['Pattern','Matches'],[["'A%'",'starts with A'],["'%son'",'ends with son'],["'%ar%'",'contains ar'],["'_a%'",'second letter a'],["'____'",'exactly 4 characters'],["'%!%%' ESCAPE '!'",'contains a literal %']]),
  R(`-- Short usernames: a dot followed by exactly ONE character before the @
SELECT name, email FROM customers
WHERE email LIKE '%._@%'          -- emma.j@, hannah.s@, chloe.d@ …
  AND email NOT LIKE '%@gmail.com';`),
  N(`A <strong>leading wildcard</strong> (${c("LIKE '%abc'")}) cannot use a normal index — it forces a full scan. ${c("LIKE 'abc%'")} can.`),
  H('The date-range trap'),
  P(`With DATE values ${c("BETWEEN '2024-03-01' AND '2024-03-31'")} is fine. With <strong>timestamps</strong> it silently drops everything after midnight on the 31st. The safe, index-friendly pattern is a half-open range:`),
  R(`SELECT order_id, order_date
FROM orders
WHERE order_date >= '2024-03-01'
  AND order_date <  '2024-04-01';   -- start inclusive, end exclusive`),
  K(['Bracket every mix of AND and OR.','Prefer >= start AND < next-start for dates.','IN is shorthand for a chain of ORs; NOT IN has a NULL trap (next topic).'])
 ]},

{level:'Basics',id:'n06',title:'NULL & three-valued logic',
 tag:'NULL is "unknown", and unknown spreads. Learn the rules once.',
 blocks:[
  P(`SQL logic has three values: <strong>TRUE, FALSE and UNKNOWN</strong>. Any comparison with NULL (even ${c('NULL = NULL')}) is UNKNOWN, and WHERE keeps only rows that are TRUE — so UNKNOWN rows vanish silently.`),
  T(['A','B','A AND B','A OR B','NOT A'],[
   ['TRUE','UNKNOWN','UNKNOWN','TRUE','FALSE'],['FALSE','UNKNOWN','FALSE','UNKNOWN','TRUE'],['UNKNOWN','UNKNOWN','UNKNOWN','UNKNOWN','UNKNOWN']]),
  R(`SELECT NULL = NULL        AS eq,        -- NULL (unknown)
       NULL IS NULL       AS is_null,   -- 1
       1 + NULL           AS math,      -- NULL
       'a' || NULL        AS concat,    -- NULL
       NULL AND 0         AS and_false, -- 0  (FALSE wins)
       NULL OR 1          AS or_true;   -- 1  (TRUE wins)`),
  H('Where NULL shows up and how it behaves'),
  T(['Place','Behaviour'],[
   ['WHERE col = NULL','Never matches — use IS NULL'],
   ['COUNT(*)','Counts rows, NULLs included'],['COUNT(col), SUM, AVG, MIN, MAX','Skip NULLs (AVG divides by non-NULL count only)'],
   ['GROUP BY','All NULLs form one group'],['DISTINCT','NULLs count as one value'],
   ['ORDER BY','SQLite/MySQL/SQL Server: NULLs first ASC; Postgres/Oracle: last. Use NULLS FIRST/LAST'],
   ['UNIQUE constraint','Most engines allow many NULLs'],['NOT IN (… NULL …)','Returns no rows at all'],
   ['Joins','NULL keys never match each other']]),
  R(`-- AVG ignores NULLs; treat missing as 0 only if that is the business meaning
SELECT AVG(ship_days)              AS avg_of_shipped,
       AVG(COALESCE(ship_days, 0)) AS avg_missing_as_zero
FROM (SELECT julianday(ship_date) - julianday(order_date) AS ship_days FROM orders);`),
  H('NULL-handling toolkit'),
  T(['Function','What it does'],[
   ['COALESCE(a,b,c)','First non-NULL argument (standard, everywhere)'],
   ['IFNULL / ISNULL / NVL','Two-argument COALESCE (SQLite·MySQL / SQL Server / Oracle)'],
   ['NULLIF(a,b)','NULL when a = b — prevents divide-by-zero'],
   ['a IS DISTINCT FROM b','NULL-safe ≠ (Postgres, Snowflake, SQL Server 2022). SQLite: a IS NOT b'],
   ['a <=> b','NULL-safe = in MySQL']]),
  R(`-- NULL-safe comparison in SQLite: IS / IS NOT
SELECT name, phone
FROM customers
WHERE phone IS NOT '+91-9848011111';   -- keeps the NULL phones too`),
  K(['Never write = NULL. Write IS NULL.','COUNT(*) ≠ COUNT(col) whenever the column has NULLs.','Prefer NOT EXISTS over NOT IN when the subquery column can be NULL.'])
 ]},

{level:'Basics',id:'n07',title:'Sorting, limiting & de-duplicating',
 tag:'ORDER BY rules, Top-N, pagination and DISTINCT vs GROUP BY.',
 blocks:[
  U([`Without ORDER BY, row order is <strong>not guaranteed</strong> — even if it looks sorted today.`,
     `You can sort by a column, an alias, an expression, or a column position (${c('ORDER BY 2')} — avoid in production code).`,
     `Ties keep an arbitrary order; add a unique tie-breaker (usually the PK) to make results repeatable.`]),
  R(`SELECT name, department, salary
FROM employees
ORDER BY department ASC, salary DESC, employee_id;   -- tie-breaker last`),
  H('Top-N in each dialect'),
  T(['Engine','Syntax'],[['SQLite · Postgres · MySQL · BigQuery · Snowflake','LIMIT 10 OFFSET 20'],['SQL Server','SELECT TOP 10 … / OFFSET 20 ROWS FETCH NEXT 10 ROWS ONLY'],['Oracle 12c+ / standard','FETCH FIRST 10 ROWS ONLY'],['Ties included','FETCH FIRST 10 ROWS WITH TIES (Postgres 13+, Oracle, SQL Server TOP … WITH TIES)']]),
  H('Pagination: OFFSET vs keyset'),
  P(`OFFSET reads and throws away every skipped row, so page 5,000 is slow. <strong>Keyset (seek) pagination</strong> remembers the last key seen and filters past it — constant speed on any page.`),
  R(`-- Page after the last order_id we showed (1010)
SELECT order_id, order_date, amount
FROM orders
WHERE order_id > 1010
ORDER BY order_id
LIMIT 5;`),
  H('DISTINCT vs GROUP BY'),
  R(`SELECT DISTINCT country FROM customers ORDER BY country;
-- same rows, but GROUP BY can also aggregate:
SELECT country, COUNT(*) AS n FROM customers GROUP BY country ORDER BY country;`),
  N(`Reaching for ${c('DISTINCT')} to "fix" duplicate rows after a join usually hides a wrong join. Find out <em>why</em> rows multiplied first.`),
  K(['No ORDER BY = no guaranteed order.','Always add a unique tie-breaker for stable Top-N.','DISTINCT is not a join fix.'])
 ]},

/* =========================== INTERMEDIATE =========================== */
{level:'Intermediate',id:'n08',title:'Aggregation & grouping',
 tag:'Aggregates, GROUP BY rules, HAVING, conditional aggregation and the average-of-averages trap.',
 blocks:[
  T(['Function','Returns','NULLs'],[['COUNT(*)','Rows','Counted'],['COUNT(col)','Non-NULL values','Skipped'],['COUNT(DISTINCT col)','Unique non-NULL values','Skipped'],['SUM / AVG','Total / mean','Skipped'],['MIN / MAX','Smallest / largest (works on text & dates too)','Skipped'],['GROUP_CONCAT / STRING_AGG / LISTAGG','Values joined into one string','Skipped']]),
  H('The GROUP BY rule'),
  P(`Every column in SELECT must either be in GROUP BY or be inside an aggregate. Postgres, SQL Server and Oracle raise an error otherwise; SQLite and older MySQL quietly pick an arbitrary value — a silent bug.`),
  R(`SELECT department,
       COUNT(*)              AS headcount,
       ROUND(AVG(salary))    AS avg_salary,
       MAX(salary)           AS top_salary,
       MIN(hire_date)        AS first_hire
FROM employees
GROUP BY department
ORDER BY headcount DESC;`),
  H('WHERE vs HAVING'),
  T(['','WHERE','HAVING'],[['Filters','Rows','Groups'],['Runs','Before GROUP BY','After GROUP BY'],['Aggregates allowed','No','Yes'],['Performance','Cheaper — reduces data early','Use only for aggregate conditions']]),
  H('Conditional aggregation'),
  R(`SELECT strftime('%Y-%m', order_date)                       AS month,
       COUNT(*)                                             AS orders,
       SUM(CASE WHEN status = 'completed' THEN amount END)  AS completed_rev,
       SUM(status = 'cancelled')                            AS cancelled,  -- SQLite: TRUE = 1
       ROUND(100.0 * AVG(status = 'completed'), 1)          AS completion_pct
FROM orders
GROUP BY month
ORDER BY month;`),
  H('Trap: averaging averages'),
  R(`-- Wrong: the average of department averages gives every dept equal weight
SELECT ROUND(AVG(dept_avg)) AS avg_of_avgs
FROM (SELECT AVG(salary) AS dept_avg FROM employees GROUP BY department);

-- Right: the true company average
SELECT ROUND(AVG(salary)) AS true_avg FROM employees;`),
  N(`The same trap applies to percentages and ratios: sum the numerators and denominators, then divide once.`),
  X(`-- Subtotals in one pass (Postgres, SQL Server, Oracle, Snowflake, BigQuery)
SELECT department, job_title, SUM(salary)
FROM employees
GROUP BY ROLLUP (department, job_title);        -- dept subtotals + grand total
-- GROUP BY CUBE (a, b)            -> every combination
-- GROUP BY GROUPING SETS ((a), (b), ())   -> exactly the sets you list
-- GROUPING(col) = 1 marks a subtotal row`),
  K(['Non-aggregated SELECT columns must be in GROUP BY.','Filter rows in WHERE, groups in HAVING.','Ratios: aggregate first, divide last.'])
 ]},

{level:'Intermediate',id:'n09',title:'Joins in depth',
 tag:'How joins really work, every join type, ON vs WHERE, non-equi joins and the fan-out trap.',
 blocks:[
  P(`Conceptually a join takes every combination of rows from both tables (a Cartesian product) and keeps the pairs where the ${c('ON')} condition is TRUE. Outer joins then add back unmatched rows, padded with NULLs.`),
  T(['Join','Result','Rows returned'],[
   ['INNER JOIN','Only matching pairs','≤ matching combinations'],
   ['LEFT [OUTER] JOIN','All left rows + matches (NULL if none)','≥ left table rows'],
   ['RIGHT [OUTER] JOIN','All right rows + matches','≥ right table rows'],
   ['FULL [OUTER] JOIN','All rows from both sides','≥ max of both'],
   ['CROSS JOIN','Every combination','left × right'],
   ['SELF JOIN','A table joined to itself (with two aliases)','—'],
   ['SEMI JOIN (EXISTS / IN)','Left rows that have a match — no duplication','≤ left'],
   ['ANTI JOIN (NOT EXISTS / LEFT … IS NULL)','Left rows with no match','≤ left']]),
  H('ON vs WHERE in a LEFT JOIN'),
  R(`-- Condition in ON: every customer stays, only cancelled orders attach
SELECT c.name, o.order_id
FROM customers c
LEFT JOIN orders o
       ON o.customer_id = c.customer_id AND o.status = 'cancelled'
WHERE c.country = 'India';`),
  R(`-- Same condition moved to WHERE: unmatched customers are filtered out
-- (o.status is NULL for them) — the LEFT JOIN became an INNER JOIN
SELECT c.name, o.order_id
FROM customers c
LEFT JOIN orders o ON o.customer_id = c.customer_id
WHERE c.country = 'India' AND o.status = 'cancelled';`),
  H('The fan-out (row multiplication) trap'),
  P(`Joining a "one" side to a "many" side repeats the "one" side's values. Summing them afterwards over-counts.`),
  R(`-- LENGTH(c.name) stands in for any customer-level value (credit limit,
-- target…). After joining to orders it repeats once per order, so its SUM
-- is inflated 2-3x for repeat buyers — while SUM(o.amount) stays correct.
SELECT c.name,
       COUNT(*)            AS joined_rows,
       SUM(o.amount)       AS revenue,
       SUM(LENGTH(c.name)) AS customer_value_summed   -- repeated per order!
FROM customers c
JOIN orders o ON o.customer_id = c.customer_id
GROUP BY c.customer_id, c.name
HAVING COUNT(*) > 1;`),
  TIP(`Fix: <strong>aggregate each "many" table to the join key first</strong> (in a CTE), then join the small summaries. Before trusting a join, compare ${c('COUNT(*)')} before and after it.`),
  H('Non-equi (range) joins'),
  R(`-- Match each order to a tier band using a range condition
WITH tiers(tier, lo, hi) AS (
    VALUES ('Bronze', 0, 150), ('Silver', 150, 400), ('Gold', 400, 100000)
)
SELECT o.order_id, o.amount, t.tier
FROM orders o
JOIN tiers t ON o.amount >= t.lo AND o.amount < t.hi
ORDER BY o.amount DESC;`),
  H('USING and NATURAL'),
  P(`${c('JOIN orders USING (customer_id)')} is shorthand for an equality on a same-named column. ${c('NATURAL JOIN')} joins on <em>every</em> same-named column automatically — dangerous, because adding a column (say ${c('name')}) changes the join. Avoid it.`),
  H('How engines execute joins'),
  T(['Algorithm','Best when'],[['Nested loop','One side is small, or the inner side has an index on the join key'],['Hash join','Large unsorted inputs, equality joins (most common in warehouses)'],['Merge join','Both inputs already sorted on the join key']]),
  K(['Know the grain of both sides before joining.','Filters on the right table of a LEFT JOIN belong in ON.','Row count jumped after a join? You have a fan-out.'])
 ]},

{level:'Intermediate',id:'n10',title:'Set operations',
 tag:'UNION, UNION ALL, INTERSECT, EXCEPT — combining result sets vertically.',
 blocks:[
  U([`Each SELECT must return the <strong>same number of columns</strong> with compatible types; names come from the first SELECT.`,
     `${c('ORDER BY')} / ${c('LIMIT')} apply to the combined result and go at the very end.`,
     `UNION, INTERSECT and EXCEPT remove duplicates; UNION ALL keeps them and is faster.`,
     `Set operators compare whole rows and treat NULLs as equal (unlike joins).`]),
  T(['Operator','Returns','Like…'],[['UNION ALL','Everything from both','Stacking two reports'],['UNION','Everything, de-duplicated','Distinct union'],['INTERSECT','Rows in both','Semi-join on all columns'],['EXCEPT / MINUS','Rows in the first but not the second','Anti-join on all columns']]),
  R(`-- Reconcile two lists: who appears in customers but never ordered, and vice versa
SELECT 'never ordered' AS issue, customer_id FROM customers
EXCEPT
SELECT 'never ordered', customer_id FROM orders
UNION ALL
SELECT 'unknown customer', customer_id FROM orders
WHERE customer_id NOT IN (SELECT customer_id FROM customers)
ORDER BY issue, customer_id;`),
  R(`-- Data-quality check: are two queries identical? Empty result = yes
SELECT customer_id, SUM(amount) FROM orders GROUP BY customer_id
EXCEPT
SELECT o.customer_id, SUM(oi.quantity * p.price)
FROM orders o
JOIN order_items oi ON oi.order_id = o.order_id
JOIN products p     ON p.product_id = oi.product_id
GROUP BY o.customer_id;`),
  TIP(`The EXCEPT trick (A EXCEPT B, then B EXCEPT A) is the fastest way to prove a rewritten query returns exactly the same rows as the old one.`),
  K(['Default to UNION ALL; use UNION only when you need de-duplication.','Same column count and compatible types, ordered by position.'])
 ]},

{level:'Intermediate',id:'n11',title:'Subqueries',
 tag:'Scalar, multi-row, correlated, EXISTS — and when to prefer a join or CTE.',
 blocks:[
  T(['Kind','Returns','Where it goes','Example use'],[
   ['Scalar','One value','SELECT, WHERE, HAVING','Compare to an overall average'],
   ['Multi-row','One column, many rows','IN / NOT IN / ANY / ALL','Customers who bought X'],
   ['Table (derived table / inline view)','A whole result','FROM','Aggregate, then filter or join'],
   ['Correlated','Re-evaluated per outer row','SELECT, WHERE','Latest order per customer'],
   ['EXISTS','TRUE / FALSE','WHERE','Has at least one match']]),
  R(`-- Correlated: orders above THAT customer's own average
SELECT o.customer_id, o.order_id, o.amount
FROM orders o
WHERE o.amount > (SELECT AVG(o2.amount)
                  FROM orders o2
                  WHERE o2.customer_id = o.customer_id)
ORDER BY o.customer_id;`),
  H('IN vs EXISTS vs JOIN'),
  T(['','IN (subquery)','EXISTS','JOIN'],[
   ['Duplicates in output','Never','Never','Can multiply rows'],
   ['NULL in the list','NOT IN breaks','Safe','Safe'],
   ['Stops at first match','Optimiser-dependent','Yes','No'],
   ['Columns from the other table','No','No','Yes']]),
  R(`-- Semi-join: products sold at least once (no duplicates even if sold many times)
SELECT product_name FROM products p
WHERE EXISTS (SELECT 1 FROM order_items oi WHERE oi.product_id = p.product_id)
ORDER BY product_name;`),
  R(`-- ANY / ALL (SQLite lacks them — rewrite with MIN/MAX)
-- "salary greater than ALL Sales salaries" = greater than the Sales MAX
SELECT name, department, salary
FROM employees
WHERE salary > (SELECT MAX(salary) FROM employees WHERE department = 'Sales');`),
  X(`-- Postgres / MySQL / SQL Server
WHERE salary > ALL (SELECT salary FROM employees WHERE department = 'Sales')
WHERE salary > ANY (SELECT salary FROM employees WHERE department = 'Sales')`),
  N(`A correlated subquery in SELECT runs once per row. On millions of rows, rewrite it as a join to a pre-aggregated CTE or as a window function.`),
  K(['Scalar subqueries must return exactly one row (or none → NULL).','EXISTS / NOT EXISTS are the safest semi/anti joins.','Nested three deep? Turn it into CTEs.'])
 ]},

{level:'Intermediate',id:'n12',title:'CTEs & recursion',
 tag:'WITH clauses for readable pipelines, and recursive CTEs for hierarchies and series.',
 blocks:[
  X(`WITH step_1 AS (  ...  ),          -- each CTE can use the ones above it
     step_2 AS (  SELECT … FROM step_1 … )
SELECT … FROM step_2;`,'Syntax'),
  U([`A CTE exists only for the one statement that follows it.`,
     `Read top to bottom like a pipeline: clean → enrich → aggregate → present.`,
     `A CTE referenced twice may be computed twice (engine-dependent). Postgres 12+ inlines CTEs unless you write ${c('AS MATERIALIZED')}.`]),
  T(['Tool','Lives for','Reusable','Indexed','Best for'],[['Subquery','One clause','No','No','Small one-off filter'],['CTE','One statement','Within the statement','No','Readable multi-step logic'],['Temp table','The session','Yes','Can be','Heavy intermediate results reused by many queries'],['View','Permanent','Yes','No (materialized view: yes)','Shared definitions']]),
  H('Recursive CTE anatomy'),
  O([`<strong>Anchor</strong> — the starting rows.`,`${c('UNION ALL')}.`,`<strong>Recursive member</strong> — joins back to the CTE itself to produce the next level.`,`<strong>Termination</strong> — stops when the recursive member returns no rows. Always have a stop condition (a WHERE or a depth limit).`]),
  R(`-- A number series 1 … 10 (the backbone of calendars and gap-filling)
WITH RECURSIVE n(i) AS (
    SELECT 1
    UNION ALL
    SELECT i + 1 FROM n WHERE i < 10
)
SELECT i, i * i AS square FROM n;`),
  R(`-- Everyone under the Head of Analytics, at any depth
WITH RECURSIVE team AS (
    SELECT employee_id, name, job_title, 0 AS depth
    FROM employees WHERE name = 'Meera Iyer'
    UNION ALL
    SELECT e.employee_id, e.name, e.job_title, t.depth + 1
    FROM employees e
    JOIN team t ON e.manager_id = t.employee_id
    WHERE t.depth < 10                       -- safety stop
)
SELECT depth, name, job_title FROM team ORDER BY depth, name;`),
  R(`-- Every date in a range, then LEFT JOIN the facts to show zero days
WITH RECURSIVE d(day) AS (
    SELECT '2024-05-01'
    UNION ALL
    SELECT date(day, '+1 day') FROM d WHERE day < '2024-05-10'
)
SELECT d.day, COUNT(o.order_id) AS orders
FROM d LEFT JOIN orders o ON o.order_date = d.day
GROUP BY d.day;`),
  X(`-- Postgres: generate_series('2024-05-01'::date, '2024-05-10', '1 day')
-- BigQuery:  UNNEST(GENERATE_DATE_ARRAY('2024-05-01', '2024-05-10'))
-- Snowflake: TABLE(GENERATOR(ROWCOUNT => 10)) + DATEADD
-- SQL Server: WITH cte AS (...) ... OPTION (MAXRECURSION 1000)`),
  K(['CTEs are for readability first; check plans for performance.','Recursive CTEs: anchor + UNION ALL + recursive part + stop condition.'])
 ]},

{level:'Intermediate',id:'n13',title:'CASE & conditional logic',
 tag:'Bucketing, flags, custom sorts and pivots — SQL\'s if/else.',
 blocks:[
  X(`-- Searched CASE (most flexible)
CASE WHEN cond1 THEN r1
     WHEN cond2 THEN r2
     ELSE r_default END
-- Simple CASE (equality on one expression)
CASE status WHEN 'completed' THEN 1 WHEN 'shipped' THEN 2 ELSE 9 END`,'Two forms'),
  U([`Conditions are checked <strong>top to bottom</strong>; the first TRUE wins — order bands from most to least specific.`,
     `No ELSE → NULL for unmatched rows.`,
     `All branches should return the same type.`,
     `CASE can appear in SELECT, WHERE, GROUP BY, ORDER BY, inside aggregates and in UPDATE … SET.`,
     `Simple CASE can't test NULL (${c('WHEN NULL')} never matches) — use a searched ${c('WHEN col IS NULL')}.`]),
  R(`SELECT name, salary,
       CASE WHEN salary >= 200000 THEN 'Leadership'
            WHEN salary >= 120000 THEN 'Senior'
            WHEN salary >= 90000  THEN 'Mid'
            ELSE 'Junior' END                       AS band,
       CASE WHEN manager_id IS NULL THEN 'top' ELSE 'reports up' END AS position
FROM employees
ORDER BY salary DESC;`),
  R(`-- Grouping BY a CASE (a computed bucket)
SELECT CASE WHEN price < 50  THEN '1. under 50'
            WHEN price < 200 THEN '2. 50-199'
            ELSE '3. 200+' END        AS price_band,
       COUNT(*)                      AS products,
       ROUND(AVG(price - cost), 1)   AS avg_profit
FROM products
GROUP BY price_band
ORDER BY price_band;`),
  T(['Shortcut','Dialect','Equivalent'],[['IIF(c, a, b)','SQLite, SQL Server','CASE WHEN c THEN a ELSE b END'],['IF(c, a, b)','MySQL, BigQuery','same'],['DECODE(x, v1, r1, …)','Oracle','simple CASE'],['GREATEST / LEAST','Most engines (SQLite: multi-arg MAX / MIN)','largest / smallest of a list']]),
  K(['First matching WHEN wins.','Always include ELSE so you decide what "other" means.','SUM(CASE WHEN … THEN 1 ELSE 0 END) counts conditionally anywhere.'])
 ]},

{level:'Intermediate',id:'n14',title:'Functions cheat sheet',
 tag:'Strings, numbers and dates — with the name each engine uses.',
 blocks:[
  H('String functions'),
  T(['Task','SQLite','PostgreSQL','MySQL','SQL Server'],[
   ['Concatenate','a || b','a || b, CONCAT','CONCAT(a,b)','a + b, CONCAT'],
   ['Length','LENGTH','LENGTH','CHAR_LENGTH','LEN'],
   ['Substring','SUBSTR(s,1,3)','SUBSTRING(s,1,3)','SUBSTRING(s,1,3)','SUBSTRING(s,1,3)'],
   ['Find position','INSTR(s,x)','POSITION(x IN s)','INSTR / LOCATE','CHARINDEX(x,s)'],
   ['Upper / lower','UPPER / LOWER','UPPER / LOWER','UPPER / LOWER','UPPER / LOWER'],
   ['Trim','TRIM / LTRIM / RTRIM','TRIM / BTRIM','TRIM','TRIM (2017+)'],
   ['Replace','REPLACE','REPLACE','REPLACE','REPLACE'],
   ['Split part','SUBSTR + INSTR','SPLIT_PART(s,@,2)','SUBSTRING_INDEX','STRING_SPLIT'],
   ['Left / right n chars','SUBSTR(s,1,n) / SUBSTR(s,-n)','LEFT / RIGHT','LEFT / RIGHT','LEFT / RIGHT'],
   ['Regex','REGEXP (extension)','~ , REGEXP_REPLACE','REGEXP, REGEXP_REPLACE','LIKE patterns only']]),
  R(`SELECT name,
       SUBSTR(name, -5)                       AS last_5_chars,
       UPPER(SUBSTR(name,1,1)) || '.'         AS initial,
       LENGTH(name) - LENGTH(REPLACE(name,'a','')) AS count_of_a,
       printf('%-15s|', city)                 AS padded_city
FROM customers LIMIT 6;`),
  H('Numeric functions'),
  T(['Function','Purpose'],[['ROUND(x, d)','Round to d decimals'],['CEIL / CEILING, FLOOR','Round up / down to integer'],['TRUNC / TRUNCATE','Cut decimals without rounding'],['ABS, SIGN','Absolute value, -1/0/1'],['MOD(a,b) or a % b','Remainder'],['POWER, SQRT, EXP, LN, LOG','Maths'],['RANDOM() / RAND()','Random number (sampling)']]),
  H('Date functions'),
  T(['Task','SQLite','PostgreSQL','SQL Server','BigQuery'],[
   ['Today','date(\'now\')','CURRENT_DATE','CAST(GETDATE() AS date)','CURRENT_DATE()'],
   ['Year part','strftime(\'%Y\', d)','EXTRACT(YEAR FROM d)','YEAR(d)','EXTRACT(YEAR FROM d)'],
   ['First of month','date(d,\'start of month\')','DATE_TRUNC(\'month\', d)','DATETRUNC(month, d)','DATE_TRUNC(d, MONTH)'],
   ['Add 7 days','date(d,\'+7 days\')','d + INTERVAL \'7 days\'','DATEADD(day,7,d)','DATE_ADD(d, INTERVAL 7 DAY)'],
   ['Days between','julianday(b)-julianday(a)','b - a','DATEDIFF(day,a,b)','DATE_DIFF(b,a,DAY)'],
   ['Format','strftime(\'%d-%m-%Y\', d)','TO_CHAR(d,\'DD-MM-YYYY\')','FORMAT(d,\'dd-MM-yyyy\')','FORMAT_DATE(\'%d-%m-%Y\', d)']]),
  R(`SELECT order_date,
       date(order_date, 'start of month', '+1 month', '-1 day') AS month_end,
       date(order_date, 'weekday 1')                           AS next_monday,
       strftime('%W', order_date)                              AS week_of_year,
       CASE CAST(strftime('%w', order_date) AS INTEGER)
            WHEN 0 THEN 'weekend' WHEN 6 THEN 'weekend' ELSE 'weekday' END AS day_type
FROM orders LIMIT 6;`),
  N(`Time zones: store UTC, convert at the edge (${c("AT TIME ZONE 'Asia/Kolkata'")} in Postgres/SQL Server, ${c('CONVERT_TZ')} in MySQL). A day boundary in IST is not the same as in UTC — daily reports can shift by 5½ hours of data.`),
  K(['Learn the concept once; look up the dialect name when needed.','Dates: truncate for grouping, add intervals for windows, diff for durations.'])
 ]},

/* ============================= ADVANCED ============================= */
{level:'Advanced',id:'n15',title:'Window functions — the complete picture',
 tag:'OVER, PARTITION BY, ORDER BY and frames — calculations across rows without collapsing them.',
 blocks:[
  X(`function(args) OVER (
    PARTITION BY  col, …                 -- restart per group   (optional)
    ORDER BY      col, …                 -- order inside group   (optional)
    ROWS | RANGE | GROUPS BETWEEN start AND end   -- the frame   (optional)
)`,'Anatomy'),
  T(['Family','Functions','Needs ORDER BY?'],[
   ['Ranking','ROW_NUMBER, RANK, DENSE_RANK, NTILE(n), PERCENT_RANK, CUME_DIST','Yes'],
   ['Offset / value','LAG, LEAD, FIRST_VALUE, LAST_VALUE, NTH_VALUE','Yes'],
   ['Aggregate','SUM, AVG, COUNT, MIN, MAX OVER (…)','Only for running/moving versions']]),
  H('Frames'),
  T(['Frame keyword','Counts by','Example'],[['ROWS','Physical rows','ROWS BETWEEN 2 PRECEDING AND CURRENT ROW (3-row moving avg)'],['RANGE','Value distance from current row; ties share a frame','RANGE BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW'],['GROUPS','Peer groups of tied values','GROUPS BETWEEN 1 PRECEDING AND CURRENT ROW']]),
  N(`<strong>Default frame gotcha:</strong> with ORDER BY and no frame, the default is ${c('RANGE BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW')}. Tied rows then get the same running total, and ${c('LAST_VALUE')} returns the current row. Without ORDER BY the frame is the whole partition.`),
  R(`-- Running total per customer + share of each customer's total
SELECT customer_id, order_id, order_date, amount,
       SUM(amount) OVER (PARTITION BY customer_id ORDER BY order_date
                         ROWS UNBOUNDED PRECEDING)                 AS running_spend,
       ROUND(100.0 * amount / SUM(amount) OVER (PARTITION BY customer_id), 1) AS pct_of_customer,
       COUNT(*) OVER (PARTITION BY customer_id)                    AS customer_orders
FROM orders
WHERE customer_id IN (1, 2, 7)
ORDER BY customer_id, order_date;`),
  H('Filtering on a window function'),
  P(`Window functions run after WHERE, so ${c('WHERE ROW_NUMBER() OVER (…) = 1')} is an error. Wrap it in a CTE/subquery — or use ${c('QUALIFY')} in Snowflake, BigQuery, Databricks and DuckDB.`),
  R(`-- Each customer's latest order (dedup "latest record" pattern)
WITH ranked AS (
    SELECT o.*,
           ROW_NUMBER() OVER (PARTITION BY customer_id
                              ORDER BY order_date DESC, order_id DESC) AS rn
    FROM orders o
)
SELECT customer_id, order_id, order_date, amount
FROM ranked
WHERE rn = 1
ORDER BY customer_id;`),
  X(`-- Snowflake / BigQuery / Databricks
SELECT * FROM orders
QUALIFY ROW_NUMBER() OVER (PARTITION BY customer_id ORDER BY order_date DESC) = 1;`),
  R(`-- ROWS vs RANGE vs GROUPS on tied salaries
SELECT name, salary,
  SUM(salary) OVER (ORDER BY salary ROWS   BETWEEN 1 PRECEDING AND CURRENT ROW) AS rows_2,
  SUM(salary) OVER (ORDER BY salary RANGE  BETWEEN 1 PRECEDING AND CURRENT ROW) AS range_peers,
  SUM(salary) OVER (ORDER BY salary GROUPS BETWEEN 1 PRECEDING AND CURRENT ROW) AS groups_2
FROM employees
WHERE department IN ('Engineering','Analytics')
ORDER BY salary;`),
  H('Window vs GROUP BY'),
  T(['','GROUP BY','Window function'],[['Rows out','One per group','Same as rows in'],['Detail columns available','Only grouped ones','All'],['Typical use','Totals, summaries','Ranks, running totals, comparisons to group stats']]),
  K(['PARTITION BY = "per", ORDER BY = "in sequence", frame = "how far back/forward".','Specify the frame explicitly for running totals and LAST_VALUE.','Filter windows via CTE or QUALIFY.'])
 ]},

{level:'Advanced',id:'n16',title:'Advanced analytics patterns',
 tag:'Reusable templates: Top-N per group, YoY, gaps & islands, sessions, retention, percentiles.',
 blocks:[
  T(['Business question','Pattern'],[
   ['Top 3 products per category','ROW_NUMBER/RANK OVER (PARTITION BY category ORDER BY revenue DESC) ≤ 3'],
   ['Month-over-month / YoY change','LAG(metric, 1 or 12) OVER (ORDER BY month)'],
   ['Running / cumulative total','SUM() OVER (ORDER BY date ROWS UNBOUNDED PRECEDING)'],
   ['7-day moving average','AVG() OVER (ORDER BY day ROWS 6 PRECEDING) on a gap-filled calendar'],
   ['Consecutive streaks','Gaps & islands: value − ROW_NUMBER() is constant within a streak'],
   ['Sessions (30-min idle rule)','LAG(ts) → flag gap > 30 min → SUM(flag) OVER (…) = session id'],
   ['Retention / cohorts','First-activity month per user → join activity → months since first'],
   ['Funnel','COUNT(DISTINCT user) per step, or MIN(step time) per user then compare'],
   ['Pareto / ABC','Cumulative share via SUM() OVER (ORDER BY value DESC) / SUM() OVER ()'],
   ['Median / percentiles','PERCENTILE_CONT(0.5) WITHIN GROUP, or ROW_NUMBER middle rows'],
   ['De-duplicate','ROW_NUMBER() OVER (PARTITION BY natural_key ORDER BY updated_at DESC) = 1']]),
  H('Sessionisation'),
  R(`-- Treat a gap of more than 30 days between a customer's orders as a new "session"
WITH g AS (
    SELECT customer_id, order_id, order_date,
           CASE WHEN julianday(order_date)
                   - julianday(LAG(order_date) OVER (PARTITION BY customer_id ORDER BY order_date)) <= 30
                THEN 0 ELSE 1 END AS new_session
    FROM orders
)
SELECT customer_id, order_id, order_date,
       SUM(new_session) OVER (PARTITION BY customer_id ORDER BY order_date
                              ROWS UNBOUNDED PRECEDING) AS session_no
FROM g
WHERE customer_id IN (1, 2, 7)
ORDER BY customer_id, order_date;`),
  H('Cohort retention matrix'),
  R(`WITH firsts AS (
    SELECT customer_id, MIN(strftime('%Y-%m', order_date)) AS cohort
    FROM orders GROUP BY customer_id
),
activity AS (
    SELECT DISTINCT o.customer_id, f.cohort,
           (CAST(strftime('%Y', o.order_date) AS INTEGER) * 12 + CAST(strftime('%m', o.order_date) AS INTEGER))
         - (CAST(substr(f.cohort,1,4) AS INTEGER) * 12 + CAST(substr(f.cohort,6,2) AS INTEGER)) AS month_n
    FROM orders o JOIN firsts f ON f.customer_id = o.customer_id
)
SELECT cohort,
       COUNT(DISTINCT CASE WHEN month_n = 0 THEN customer_id END) AS m0,
       COUNT(DISTINCT CASE WHEN month_n = 1 THEN customer_id END) AS m1,
       COUNT(DISTINCT CASE WHEN month_n = 2 THEN customer_id END) AS m2,
       COUNT(DISTINCT CASE WHEN month_n = 3 THEN customer_id END) AS m3
FROM activity
GROUP BY cohort
ORDER BY cohort;`),
  H('Year-over-year with a self-join on period'),
  X(`WITH m AS (
    SELECT DATE_TRUNC('month', order_date) AS mth, SUM(amount) AS rev
    FROM orders GROUP BY 1
)
SELECT cur.mth, cur.rev, prev.rev AS rev_last_year,
       ROUND(100.0 * (cur.rev - prev.rev) / NULLIF(prev.rev, 0), 1) AS yoy_pct
FROM m cur
LEFT JOIN m prev ON prev.mth = cur.mth - INTERVAL '1 year';   -- PostgreSQL`),
  TIP(`Join on the period (as above) rather than ${c('LAG(rev, 12)')} when months can be missing — LAG counts rows, not calendar months.`),
  K(['Most analytics questions are a window function plus a CTE.','Gap-fill dates before moving averages and LAG-based comparisons.'])
 ]},

{level:'Advanced',id:'n17',title:'Data modelling & normalisation',
 tag:'Normal forms, anomalies, star schemas and slowly changing dimensions.',
 blocks:[
  P(`<strong>Normalisation</strong> organises tables so each fact is stored once. It prevents three <strong>anomalies</strong>: <em>update</em> (change a city in one row but not another), <em>insert</em> (can't add a product until someone orders it), and <em>delete</em> (deleting the last order erases the customer).`),
  T(['Normal form','Rule','Violation example → fix'],[
   ['1NF','Atomic values, no repeating groups, each row unique','phones = "98480…, 99000…" → one phone per row or a phones table'],
   ['2NF','1NF + every non-key column depends on the WHOLE composite key','order_items(order_id, product_id, product_name) → product_name depends only on product_id → move to products'],
   ['3NF','2NF + no transitive dependency (non-key → non-key)','customers(city, country): country depends on city → cities table'],
   ['BCNF','Every determinant is a candidate key','Rare edge cases of 3NF'],
   ['4NF / 5NF','No multi-valued / join dependencies','Mostly academic for analysts']]),
  P(`Memory line: <em>"every non-key column depends on the key (1NF), the whole key (2NF), and nothing but the key (3NF)."</em>`),
  H('Denormalisation'),
  P(`Analytics systems deliberately denormalise — fewer joins, faster scans — accepting duplication because data is loaded in controlled batches rather than edited row by row.`),
  H('Star schema (dimensional modelling)'),
  T(['Piece','Holds','Example'],[['Fact table','Measurable events at a declared grain; FKs + numeric measures','fact_sales: date_key, customer_key, product_key, quantity, amount'],['Dimension table','Descriptive attributes to slice by','dim_customer, dim_product, dim_date'],['Star','Facts surrounded by denormalised dimensions','One join hop to any attribute'],['Snowflake','Dimensions normalised into sub-dimensions','dim_product → dim_category'],['Conformed dimension','Shared across fact tables','One dim_date for sales and support facts']]),
  T(['Fact type','Grain','Example'],[['Transaction','One row per event','Each order line'],['Periodic snapshot','One row per entity per period','Account balance each day'],['Accumulating snapshot','One row per process instance, updated as it moves','Order with placed/shipped/delivered dates'],['Factless','Events with no measure','Student attended class']]),
  H('Slowly Changing Dimensions (SCD)'),
  T(['Type','What happens when an attribute changes','History?'],[['Type 0','Never changes (original value kept)','—'],['Type 1','Overwrite the old value','No'],['Type 2','Insert a new row; valid_from, valid_to, is_current','Full'],['Type 3','Add a "previous value" column','One step'],['Type 6','1 + 2 + 3 combined','Full + current']]),
  X(`-- SCD Type 2: the customer's city at the time of each order
SELECT f.order_id, d.city
FROM fact_orders f
JOIN dim_customer d
  ON d.customer_id = f.customer_id
 AND f.order_date >= d.valid_from
 AND f.order_date <  COALESCE(d.valid_to, '9999-12-31');`),
  K(['OLTP: normalise (3NF). OLAP: star schema.','Always state the grain of a fact table in one sentence.','SCD2 joins need the date-range condition, or you double-count.'])
 ]},

{level:'Advanced',id:'n18',title:'Constraints & data integrity',
 tag:'Rules the database enforces for you — and referential actions on delete/update.',
 blocks:[
  T(['Constraint','Guarantees'],[['NOT NULL','A value must be present'],['UNIQUE','No two rows share the value(s)'],['PRIMARY KEY','UNIQUE + NOT NULL, the row identity'],['FOREIGN KEY','Value exists in the referenced table'],['CHECK','A boolean rule holds (rating BETWEEN 1 AND 5)'],['DEFAULT','Value used when none is given']]),
  H('Referential actions'),
  T(['ON DELETE / ON UPDATE','Effect on child rows'],[['NO ACTION / RESTRICT (default)','Block the parent change'],['CASCADE','Delete/update the children too'],['SET NULL','Set the FK to NULL'],['SET DEFAULT','Set the FK to its default']]),
  R(`PRAGMA foreign_keys = ON;            -- SQLite enforces FKs only when asked
CREATE TABLE dept (id INTEGER PRIMARY KEY, name TEXT NOT NULL UNIQUE);
CREATE TABLE staff (
    id      INTEGER PRIMARY KEY,
    name    TEXT NOT NULL,
    dept_id INTEGER REFERENCES dept(id) ON DELETE CASCADE,
    salary  REAL CHECK (salary > 0)
);
INSERT INTO dept  VALUES (1,'Data'), (2,'Ops');
INSERT INTO staff VALUES (1,'Asha',1,90000), (2,'Ben',1,80000), (3,'Chen',2,70000);

DELETE FROM dept WHERE id = 1;        -- cascades to Asha and Ben
SELECT * FROM staff;`),
  R(`PRAGMA foreign_keys = ON;
CREATE TABLE dept (id INTEGER PRIMARY KEY);
CREATE TABLE staff (id INTEGER PRIMARY KEY, dept_id INTEGER REFERENCES dept(id));
INSERT INTO staff VALUES (1, 99);     -- fails on purpose: dept 99 does not exist`),
  TIP(`Warehouses (BigQuery, Snowflake, Redshift) accept PK/FK declarations but mostly <strong>don't enforce them</strong>. Your pipeline must test uniqueness and referential integrity itself — e.g. ${c('SELECT key, COUNT(*) … HAVING COUNT(*) > 1')}.`),
  K(['Constraints are documentation that the database checks.','In warehouses, test the constraints you can\'t enforce.'])
 ]},

{level:'Advanced',id:'n19',title:'Indexes & sargability',
 tag:'How indexes make lookups fast, which ones to create and how queries accidentally ignore them.',
 blocks:[
  P(`An index is a separate, sorted structure (usually a <strong>B-tree</strong>) of column values pointing to rows — like a book's index. Lookups become O(log n) instead of scanning every row. The cost: extra storage and slower INSERT/UPDATE/DELETE, because every index must be maintained.`),
  T(['Index type','Notes'],[['Clustered','The table itself is stored in index order; one per table (SQL Server, MySQL InnoDB PK)'],['Non-clustered / secondary','Separate structure pointing back to rows; many per table'],['Composite','Several columns; usable left-to-right (leftmost prefix rule)'],['Covering','Contains every column a query needs → no table lookup'],['Unique','Also enforces uniqueness'],['Partial / filtered','Only rows matching a WHERE (e.g. status = \'pending\')'],['Hash, GIN, GiST, BRIN','Postgres special-purpose types'],['Clustering keys / partitions','Warehouse equivalents: prune blocks instead of seeking rows']]),
  H('Leftmost-prefix rule for composite indexes'),
  P(`An index on ${c('(status, order_date)')} helps ${c("WHERE status = 'x'")} and ${c("WHERE status = 'x' AND order_date > …")}, but not ${c("WHERE order_date > …")} alone. Put equality columns first, range columns last.`),
  R(`CREATE INDEX idx_status_date ON orders (status, order_date);

EXPLAIN QUERY PLAN SELECT * FROM orders WHERE status = 'completed' AND order_date >= '2024-03-01';
EXPLAIN QUERY PLAN SELECT * FROM orders WHERE order_date >= '2024-03-01';`),
  R(`-- Covering index: the query is answered from the index alone
CREATE INDEX idx_cust_amount ON orders (customer_id, amount);
EXPLAIN QUERY PLAN
SELECT customer_id, SUM(amount) FROM orders GROUP BY customer_id;`),
  H('Sargable vs non-sargable'),
  P(`<strong>SARGable</strong> (Search-ARGument-able) means the engine can seek the index. Wrapping the column breaks it.`),
  T(['Non-sargable (scan)','Sargable rewrite (seek)'],[
   ["WHERE YEAR(order_date) = 2024","WHERE order_date >= '2024-01-01' AND order_date < '2025-01-01'"],
   ["WHERE amount * 1.18 > 500","WHERE amount > 500 / 1.18"],
   ["WHERE UPPER(email) = 'A@B.COM'","Store emails lower-case, or index the expression"],
   ["WHERE name LIKE '%sharma'","WHERE name LIKE 'Aarav%' (or full-text search)"],
   ["WHERE COALESCE(phone,'') = ''","WHERE phone IS NULL OR phone = ''"],
   ["WHERE id_text = 123 (implicit cast)","WHERE id_text = '123' — match the column type"]]),
  H('When to index'),
  U([`Columns in frequent WHERE, JOIN ON, ORDER BY and GROUP BY.`,`High-selectivity columns (many distinct values). A boolean column alone rarely helps.`,`FK columns — joins and cascading deletes use them.`,`Not tiny tables, and not tables with heavy write load unless reads justify it.`]),
  K(['Equality columns first, range column last in a composite index.','Never wrap an indexed column in a function in WHERE.','Read EXPLAIN: SCAN = every row, SEARCH/SEEK = index used.'])
 ]},

{level:'Advanced',id:'n20',title:'Transactions, ACID & concurrency',
 tag:'All-or-nothing changes, isolation levels, the anomalies they prevent, and locking.',
 blocks:[
  T(['Property','Meaning'],[['Atomicity','All statements in the transaction succeed, or none do'],['Consistency','Constraints hold before and after'],['Isolation','Concurrent transactions don\'t see each other\'s half-done work'],['Durability','Once committed, it survives crashes']]),
  R(`BEGIN;
UPDATE products SET price = price * 1.10 WHERE category = 'Software';
SAVEPOINT after_software;
UPDATE products SET price = 0;                 -- oops: every product
ROLLBACK TO after_software;                    -- undo just the mistake
COMMIT;
SELECT category, ROUND(AVG(price), 2) AS avg_price FROM products GROUP BY category;`),
  H('Read anomalies'),
  T(['Anomaly','What happens'],[['Dirty read','You read another transaction\'s uncommitted change, which is then rolled back'],['Non-repeatable read','Re-reading the same row gives a different value (someone committed an UPDATE)'],['Phantom read','Re-running the same range query returns new rows (someone committed an INSERT)'],['Lost update','Two transactions read, both write; one overwrites the other']]),
  H('Isolation levels'),
  T(['Level','Dirty','Non-repeatable','Phantom','Default in'],[['READ UNCOMMITTED','Possible','Possible','Possible','—'],['READ COMMITTED','Prevented','Possible','Possible','PostgreSQL, SQL Server, Oracle, Snowflake'],['REPEATABLE READ','Prevented','Prevented','Possible*','MySQL InnoDB'],['SERIALIZABLE','Prevented','Prevented','Prevented','SQLite (effectively)']]),
  P(`* Postgres and InnoDB prevent most phantoms at REPEATABLE READ thanks to snapshots.`),
  H('Locking & MVCC'),
  U([`<strong>Pessimistic locking</strong>: lock rows while working (${c('SELECT … FOR UPDATE')}). Safe, but blocks others.`,
     `<strong>Optimistic locking</strong>: keep a version column; ${c('UPDATE … WHERE id = ? AND version = ?')} and retry if 0 rows changed.`,
     `<strong>MVCC</strong> (Postgres, Oracle, MySQL, Snowflake): readers see a snapshot, so reads never block writes.`,
     `<strong>Deadlock</strong>: two transactions each wait for the other's lock; the engine kills one. Prevent by always locking tables/rows in the same order and keeping transactions short.`]),
  K(['Wrap every multi-statement fix in BEGIN … COMMIT and check counts before committing.','READ COMMITTED is the common default — reports spanning several queries can see moving data.'])
 ]},

{level:'Advanced',id:'n21',title:'Views, procedures, functions & triggers',
 tag:'Database objects that package logic for reuse and automation.',
 blocks:[
  T(['Object','What it is','Analyst use'],[
   ['View','A saved SELECT, run each time it is queried','One trusted definition of "active customer"'],
   ['Materialized view','A saved SELECT whose result is stored and refreshed','Fast dashboards on heavy aggregations'],
   ['Stored procedure','Named block of SQL statements with parameters, control flow, transactions','Nightly loads, data fixes'],
   ['User-defined function (UDF)','Returns a value (scalar) or table; usable inside SELECT','Reusable business logic, e.g. fiscal_quarter(d)'],
   ['Trigger','Runs automatically on INSERT/UPDATE/DELETE','Audit logs, derived columns'],
   ['Sequence / identity','Auto-generates numbers','Surrogate keys']]),
  T(['','Stored procedure','Function'],[['Returns','0..n result sets / OUT params','Exactly one value or table'],['Callable in SELECT','No (CALL / EXEC)','Yes'],['Can change data','Yes','Usually no (side-effect free)'],['Transactions inside','Yes','No']]),
  R(`-- A view, then query it like a table
CREATE VIEW v_customer_revenue AS
SELECT c.customer_id, c.name, c.country,
       COUNT(o.order_id)          AS orders,
       COALESCE(SUM(o.amount), 0) AS revenue
FROM customers c
LEFT JOIN orders o ON o.customer_id = c.customer_id AND o.status <> 'cancelled'
GROUP BY c.customer_id, c.name, c.country;

SELECT country, SUM(revenue) AS revenue
FROM v_customer_revenue GROUP BY country ORDER BY revenue DESC;`),
  R(`-- A trigger that keeps an audit trail of price changes
CREATE TABLE price_audit (product_id INT, old_price REAL, new_price REAL, changed_at TEXT);

CREATE TRIGGER trg_price_audit
AFTER UPDATE OF price ON products
WHEN OLD.price <> NEW.price
BEGIN
    INSERT INTO price_audit VALUES (OLD.product_id, OLD.price, NEW.price, datetime('now'));
END;

UPDATE products SET price = price - 5 WHERE category = 'Accessories';
SELECT a.product_id, p.product_name, a.old_price, a.new_price
FROM price_audit a JOIN products p ON p.product_id = a.product_id;`),
  X(`-- PostgreSQL function + procedure
CREATE FUNCTION fiscal_quarter(d date) RETURNS int AS $$
  SELECT ((EXTRACT(MONTH FROM d)::int + 8) % 12) / 3 + 1;   -- April-start FY (India)
$$ LANGUAGE sql IMMUTABLE;

CREATE PROCEDURE archive_orders(cutoff date) LANGUAGE plpgsql AS $$
BEGIN
  INSERT INTO orders_archive SELECT * FROM orders WHERE order_date < cutoff;
  DELETE FROM orders WHERE order_date < cutoff;
END $$;
CALL archive_orders('2024-01-01');

-- Materialized view
CREATE MATERIALIZED VIEW mv_daily_sales AS
SELECT order_date, SUM(amount) AS revenue FROM orders GROUP BY order_date;
REFRESH MATERIALIZED VIEW mv_daily_sales;`,'Reference · PostgreSQL'),
  K(['Views centralise definitions; materialized views trade freshness for speed.','Triggers are invisible logic — document them.'])
 ]},

{level:'Advanced',id:'n22',title:'Query performance & execution plans',
 tag:'Reading a plan, and the checklist that fixes most slow analyst queries.',
 blocks:[
  P(`The <strong>optimiser</strong> turns your declarative SQL into a physical plan — choosing scan vs index seek, join order and join algorithm — using table <strong>statistics</strong> (row counts, distinct values). ${c('EXPLAIN')} shows the plan; ${c('EXPLAIN ANALYZE')} (Postgres/MySQL) runs it and shows real timings.`),
  T(['In the plan','Meaning','Usual fix'],[
   ['Seq Scan / SCAN / Table Scan','Reads every row','Index the filter, make it sargable'],
   ['Index Seek / SEARCH … USING INDEX','Jumps to matching rows','—'],
   ['Key/bookmark lookup','Index found rows, then fetched the table','Covering index'],
   ['Sort / USE TEMP B-TREE','Sorting in memory or on disk','Index in ORDER BY / GROUP BY order, or sort less data'],
   ['Hash join spill','Not enough memory','Filter/aggregate before joining'],
   ['Estimated rows ≠ actual rows','Stale statistics','ANALYZE / UPDATE STATISTICS']]),
  R(`EXPLAIN QUERY PLAN
SELECT c.name, SUM(o.amount)
FROM orders o
JOIN customers c ON c.customer_id = o.customer_id
WHERE o.status = 'completed'
GROUP BY c.name
ORDER BY 2 DESC;`),
  H('The performance checklist'),
  O([`Select only the columns you need — no ${c('SELECT *')}, especially in warehouses that bill per column.`,
     `Filter as early as possible and on partition / clustering / indexed columns.`,
     `Keep filters sargable — no functions on the filtered column.`,
     `Aggregate before you join; join small to big.`,
     `Use ${c('UNION ALL')} instead of ${c('UNION')}, ${c('EXISTS')} instead of ${c('IN')} with large correlated lists.`,
     `Replace correlated subqueries in SELECT with joins or window functions.`,
     `Avoid ${c('DISTINCT')} as a fix for duplicate joins; fix the join.`,
     `Avoid ${c('OR')} across different columns in joins — split into UNION ALL.`,
     `Check row counts at every step of a CTE pipeline.`,
     `Use approximate functions for exploration (${c('APPROX_COUNT_DISTINCT')} in BigQuery/Snowflake).`,
     `Materialise heavy, reused intermediate results (temp table / materialized view).`,
     `In warehouses, ${c('LIMIT')} does not reduce bytes scanned — use the table preview or a partition filter.`]),
  K(['Read the plan before guessing.','Most slow queries read too much data — filter, prune and pre-aggregate.'])
 ]},

{level:'Advanced',id:'n23',title:'Dialect differences at a glance',
 tag:'The same idea, six spellings — keep this table open when switching engines.',
 blocks:[
  T(['Feature','SQLite','PostgreSQL','MySQL 8','SQL Server','BigQuery','Snowflake'],[
   ['Limit rows','LIMIT n','LIMIT n','LIMIT n','TOP n / FETCH','LIMIT n','LIMIT n'],
   ['String concat','||','|| / CONCAT','CONCAT','+ / CONCAT','|| / CONCAT','|| / CONCAT'],
   ['Case-insensitive LIKE','LIKE (ASCII)','ILIKE','LIKE (collation)','LIKE (collation)','LOWER() + LIKE','ILIKE'],
   ['Current date','date(\'now\')','CURRENT_DATE','CURDATE()','GETDATE()','CURRENT_DATE()','CURRENT_DATE'],
   ['Truncate date','strftime / date()','DATE_TRUNC','DATE_FORMAT','DATETRUNC','DATE_TRUNC','DATE_TRUNC'],
   ['Date difference','julianday()','a - b / AGE','DATEDIFF','DATEDIFF','DATE_DIFF','DATEDIFF'],
   ['String aggregate','GROUP_CONCAT','STRING_AGG','GROUP_CONCAT','STRING_AGG','STRING_AGG','LISTAGG'],
   ['If / null','IIF, IFNULL','CASE, COALESCE','IF, IFNULL','IIF, ISNULL','IF, IFNULL','IFF, NVL'],
   ['Upsert','ON CONFLICT','ON CONFLICT','ON DUPLICATE KEY','MERGE','MERGE','MERGE'],
   ['Full outer join','Yes (3.39+)','Yes','No (emulate)','Yes','Yes','Yes'],
   ['QUALIFY','No','No','No','No','Yes','Yes'],
   ['Auto id','INTEGER PRIMARY KEY','SERIAL / IDENTITY','AUTO_INCREMENT','IDENTITY(1,1)','GENERATE_UUID()','AUTOINCREMENT / IDENTITY'],
   ['Identifier quotes','"col"','"col"','`col`','[col]','`col`','"col"'],
   ['Safe division','NULLIF','NULLIF','NULLIF','NULLIF','SAFE_DIVIDE','DIV0 / NULLIF']]),
  N(`Integer division: ${c('7/2')} returns 3 in SQLite, PostgreSQL and SQL Server, but 3.5 in MySQL, BigQuery and Snowflake. Multiply by ${c('1.0')} when you need a decimal.`),
  K(['Write standard SQL first (COALESCE, CASE, CAST, FETCH/LIMIT); reach for dialect functions only when needed.'])
 ]},

{level:'Advanced',id:'n24',title:'Best practices & data-quality checks',
 tag:'Habits that make your SQL readable, correct and trusted.',
 blocks:[
  H('Style'),
  U([`Keywords UPPERCASE, identifiers snake_case, one clause per line, commas leading or trailing — but consistent.`,
     `Meaningful aliases (${c('o')} for orders, ${c('c')} for customers), never ${c('a, b, c')} by position.`,
     `CTE names describe the result: ${c('completed_orders')}, ${c('customer_ltv')}.`,
     `Comment the <em>why</em> (business rule), not the what.`,
     `Explicit ${c('JOIN … ON')}, never comma joins with conditions in WHERE.`,
     `Explicit column lists in INSERT.`]),
  H('Correctness checks before you share a number'),
  O([`<strong>Grain check</strong> — is the key unique? ${c('SELECT key, COUNT(*) FROM t GROUP BY key HAVING COUNT(*) > 1')}`,
     `<strong>Row counts</strong> before and after each join and filter.`,
     `<strong>NULL check</strong> on every join key and measure.`,
     `<strong>Reconcile</strong> a total against a trusted source (finance, dashboard).`,
     `<strong>Edge cases</strong>: empty periods, cancelled/test records, time zones, duplicates.`,
     `<strong>Sanity</strong>: does the order of magnitude make sense?`]),
  R(`-- One-query data profile of a table
SELECT COUNT(*)                                  AS row_count,
       COUNT(DISTINCT order_id)                  AS distinct_ids,
       COUNT(*) - COUNT(ship_date)               AS null_ship_dates,
       MIN(order_date)                           AS first_date,
       MAX(order_date)                           AS last_date,
       ROUND(AVG(amount), 2)                     AS avg_amount,
       SUM(amount < 0)                           AS negative_amounts,
       COUNT(DISTINCT status)                    AS status_values
FROM orders;`),
  R(`-- Referential integrity: order_items pointing to missing orders/products
SELECT 'orphan order'   AS problem, COUNT(*) AS n FROM order_items oi
WHERE NOT EXISTS (SELECT 1 FROM orders o WHERE o.order_id = oi.order_id)
UNION ALL
SELECT 'orphan product', COUNT(*) FROM order_items oi
WHERE NOT EXISTS (SELECT 1 FROM products p WHERE p.product_id = oi.product_id)
UNION ALL
SELECT 'amount mismatch', COUNT(*) FROM orders o
JOIN order_items oi ON oi.order_id = o.order_id
JOIN products p     ON p.product_id = oi.product_id
WHERE o.amount <> oi.quantity * p.price;`),
  H('Safety for data changes'),
  U([`Run the ${c('SELECT')} with the same WHERE first and check the count.`,`Wrap in ${c('BEGIN … COMMIT')}; keep a ${c('ROLLBACK')} ready.`,`Back up the table (${c('CREATE TABLE t_backup AS SELECT * FROM t')}) before bulk fixes.`,`Never run UPDATE/DELETE without WHERE on production.`]),
  K(['Trust comes from checks, not from the query running without errors.'])
 ]},

{level:'Advanced',id:'n25',title:'Rapid-fire concept revision',
 tag:'Thirty one-line answers to the theory questions interviewers love.',
 blocks:[
  T(['Question','Short answer'],[
   ['WHERE vs HAVING?','WHERE filters rows before grouping; HAVING filters groups after aggregation.'],
   ['DELETE vs TRUNCATE vs DROP?','Rows (filterable, logged) vs all rows (fast DDL) vs the whole table.'],
   ['UNION vs UNION ALL?','UNION removes duplicates (sort/hash cost); UNION ALL keeps all rows.'],
   ['RANK vs DENSE_RANK vs ROW_NUMBER?','Ties: 1,1,3 vs 1,1,2 vs always unique 1,2,3.'],
   ['Primary key vs unique key?','PK: one per table, NOT NULL. UNIQUE: many per table, usually allows NULLs.'],
   ['Clustered vs non-clustered index?','Clustered orders the table data itself (one); non-clustered is a separate pointer structure (many).'],
   ['INNER vs LEFT JOIN?','Matches only vs all left rows with NULLs for missing matches.'],
   ['What is a self join?','A table joined to itself with two aliases — e.g. employee to manager.'],
   ['Correlated vs non-correlated subquery?','Correlated references the outer row and re-runs per row; non-correlated runs once.'],
   ['EXISTS vs IN?','EXISTS stops at first match and is NULL-safe; NOT IN fails when the list contains NULL.'],
   ['CTE vs temp table?','CTE lives for one statement; temp table lives for the session and can be indexed.'],
   ['View vs materialized view?','View re-runs its query; materialized view stores the result and must be refreshed.'],
   ['COUNT(*) vs COUNT(col) vs COUNT(DISTINCT col)?','All rows vs non-NULL values vs unique non-NULL values.'],
   ['Why does an alias fail in WHERE?','WHERE runs before SELECT in logical order.'],
   ['What is normalization?','Organising tables so each fact is stored once, removing update/insert/delete anomalies.'],
   ['1NF, 2NF, 3NF?','Atomic values; full-key dependency; no transitive dependency.'],
   ['Fact vs dimension table?','Facts hold measurable events; dimensions hold descriptive attributes.'],
   ['Star vs snowflake schema?','Denormalised dimensions vs dimensions normalised into sub-tables.'],
   ['SCD Type 1 vs Type 2?','Overwrite (no history) vs new row with validity dates (full history).'],
   ['What is ACID?','Atomicity, Consistency, Isolation, Durability.'],
   ['Isolation levels?','Read uncommitted, read committed, repeatable read, serializable.'],
   ['What is a deadlock?','Two transactions each waiting on the other\'s lock; the engine aborts one.'],
   ['What makes a query sargable?','Filters the raw column without wrapping it in functions, so indexes can be used.'],
   ['Composite index (a,b) — does WHERE b = 1 use it?','Generally no — leftmost-prefix rule.'],
   ['What is a window frame?','The subset of partition rows a window function sees: ROWS/RANGE/GROUPS BETWEEN …'],
   ['How to find duplicates?','GROUP BY the key columns HAVING COUNT(*) > 1.'],
   ['How to delete duplicates?','Keep ROW_NUMBER() = 1 per key, delete the rest (or keep MIN(id)).'],
   ['Nth highest salary?','DENSE_RANK() OVER (ORDER BY salary DESC) = N.'],
   ['NULL = NULL?','UNKNOWN (not TRUE) — use IS NULL or IS NOT DISTINCT FROM.'],
   ['OLTP vs OLAP?','Many small transactional reads/writes vs large analytical scans and aggregations.']]),
  TIP(`For each answer, be ready to write a two-line query on the sample tables — interviewers almost always follow theory with "show me".`)
 ]}
];

/* ===================================================================== */
/*                     TREE DIAGRAMS (one or more per topic)             */
/*  Format: two spaces per level · "Label :: short description"          */
/* ===================================================================== */
const TREES={
 n01:[{title:'Keys & relationships',open:3,text:`
Keys :: identify and link rows
  Primary key (PK) :: unique + NOT NULL · one per table
    Natural key :: real-world value — email, PAN
    Surrogate key :: system id — 1, 2, 3 …
    Composite key :: two or more columns together
  Candidate key :: any column set that could be the PK
    Alternate key :: candidate not chosen → enforce with UNIQUE
  Foreign key (FK) :: points to a PK in another table
    Self-referencing FK :: employees.manager_id → employees.employee_id
Relationships :: how tables connect
  One-to-one (1:1) :: employee ↔ bank details
  One-to-many (1:N) :: customer → many orders · FK on the "many" side
  Many-to-many (M:N) :: orders ↔ products via bridge table order_items`},
  {title:'Where tables live — object hierarchy',open:4,text:`
Database server :: PostgreSQL / MySQL / SQL Server instance
  Database :: e.g. frugal_analytics
    Schema :: namespace — sales, hr, staging
      Table :: stores rows
        Column :: name + data type + constraints
        Index :: fast lookup structure
        Constraint :: PK, FK, UNIQUE, CHECK, NOT NULL
        Trigger :: runs on INSERT / UPDATE / DELETE
      View :: saved SELECT
      Function / Procedure :: saved logic
      Sequence :: number generator`}],

 n02:[{title:'SQL command tree',open:3,at:0,text:`
SQL :: Structured Query Language
  DDL — Data Definition Language :: defines structure · auto-commits in most engines
    CREATE :: TABLE, VIEW, INDEX, SCHEMA, FUNCTION, TRIGGER
    ALTER :: ADD / DROP / RENAME COLUMN, change type or constraint
    DROP :: remove an object completely
    TRUNCATE :: empty a table instantly (no WHERE)
    RENAME :: rename a table or object
    COMMENT :: attach documentation to an object
  DML — Data Manipulation Language :: changes rows
    INSERT :: add rows — INSERT … VALUES / INSERT … SELECT
    UPDATE :: change values — UPDATE … SET … WHERE
    DELETE :: remove rows — DELETE FROM … WHERE
    MERGE / UPSERT :: insert-or-update in one statement
  DQL — Data Query Language :: reads data
    SELECT :: the only DQL command
      FROM / JOIN :: where the rows come from
      WHERE :: filter rows
      GROUP BY :: make buckets
      HAVING :: filter buckets
      ORDER BY :: sort
      LIMIT / OFFSET :: cut the result
  DCL — Data Control Language :: permissions
    GRANT :: give a privilege — SELECT, INSERT, ALL
    REVOKE :: take a privilege back
  TCL — Transaction Control Language :: units of work
    BEGIN / START TRANSACTION :: open a transaction
    COMMIT :: make changes permanent
    ROLLBACK :: undo everything since BEGIN
    SAVEPOINT :: marker for a partial undo
    ROLLBACK TO :: undo back to a savepoint
    SET TRANSACTION :: choose the isolation level`},
  {title:'Removing data — which command?',open:3,text:`
Remove something :: what exactly?
  Some rows :: DELETE … WHERE — logged, rollback-able, fires triggers
  All rows, keep the table :: TRUNCATE — fastest, resets identity
  The whole table :: DROP TABLE — structure, data, indexes gone
  A column :: ALTER TABLE … DROP COLUMN`}],

 n03:[{title:'Data type tree',open:3,text:`
Data types
  Numeric
    Exact integers :: SMALLINT · INT · BIGINT
    Exact decimals :: DECIMAL(p,s) · NUMERIC — money
    Approximate :: REAL · FLOAT · DOUBLE — science, not money
  Character
    Fixed length :: CHAR(n) — padded with spaces
    Variable length :: VARCHAR(n) · TEXT · STRING
  Date & time
    DATE :: calendar day
    TIME :: time of day
    TIMESTAMP / DATETIME :: day + time
    TIMESTAMPTZ :: day + time + zone
    INTERVAL :: a duration
  Boolean :: BOOLEAN · BIT · 0/1
  Semi-structured :: JSON · JSONB · VARIANT · ARRAY · STRUCT
  Binary & other :: BLOB · BYTEA · UUID · ENUM · GEOGRAPHY
SQLite storage classes :: what SQLite actually stores
  NULL
  INTEGER
  REAL
  TEXT :: dates live here as 'YYYY-MM-DD'
  BLOB`}],

 n04:[{title:'SELECT statement tree',open:2,text:`
SELECT statement
  SELECT :: what to show
    Columns :: name, city
    Expressions :: price - cost
    Aggregates :: SUM(amount), COUNT(*)
    Window functions :: RANK() OVER (…)
    Aliases :: AS profit
    DISTINCT :: remove duplicate rows
  FROM :: where from
    Table / View
    Subquery (derived table)
    CTE :: defined earlier with WITH
    JOINs :: INNER, LEFT, RIGHT, FULL, CROSS
  WHERE :: which rows
    Comparison :: = <> < > <= >=
    Logical :: AND · OR · NOT
    Range & set :: BETWEEN · IN
    Pattern :: LIKE
    NULL test :: IS NULL
    Subquery test :: EXISTS
  GROUP BY :: bucket rows
    Columns / expressions
    ROLLUP · CUBE · GROUPING SETS :: subtotals
  HAVING :: which buckets — aggregate conditions
  ORDER BY :: sort
    ASC / DESC
    NULLS FIRST / LAST
  LIMIT / OFFSET :: how many`}],

 n05:[{title:'Operator tree',open:3,text:`
Operators
  Comparison :: = · <> / != · < · > · <= · >=
  Logical :: NOT → AND → OR (precedence order)
  Range :: BETWEEN a AND b — inclusive
  Membership :: IN (…) · NOT IN (…)
  Pattern :: LIKE · ILIKE · GLOB · REGEXP
    % :: any run of characters
    _ :: exactly one character
    ESCAPE :: match a literal % or _
  NULL tests :: IS NULL · IS NOT NULL · IS DISTINCT FROM
  Subquery tests :: EXISTS · ANY · ALL
  Arithmetic :: + · - · * · / · %
  Concatenation :: || · CONCAT() · +`}],

 n06:[{title:'How NULL behaves',open:3,text:`
NULL :: unknown / missing
  Comparisons → UNKNOWN :: = NULL, <> NULL never TRUE
    Fix :: IS NULL · IS NOT NULL · IS DISTINCT FROM
  Arithmetic & strings → NULL :: 1 + NULL · 'a' || NULL
  Aggregates skip NULL :: SUM, AVG, MIN, MAX, COUNT(col)
    Exception :: COUNT(*) counts every row
  Grouping & DISTINCT :: all NULLs form one group
  Sorting :: first or last depending on engine
  Joins :: NULL keys never match
  NOT IN with a NULL :: returns no rows
  Replace / create NULLs
    COALESCE :: first non-NULL
    IFNULL / ISNULL / NVL :: two-argument versions
    NULLIF(a,b) :: NULL when equal — safe division`}],

 n07:[{title:'Sorting & limiting tree',open:3,text:`
Shape the output
  ORDER BY
    By column / alias / expression
    Direction :: ASC (default) · DESC
    NULL position :: NULLS FIRST · NULLS LAST
    Tie-breaker :: add the PK for stable order
  Limit rows
    LIMIT n :: SQLite, Postgres, MySQL, BigQuery
    TOP n :: SQL Server
    FETCH FIRST n ROWS :: standard / Oracle
  Pagination
    OFFSET :: simple, slow on deep pages
    Keyset (seek) :: WHERE id > last_id — fast
  De-duplicate
    DISTINCT :: unique rows
    GROUP BY :: unique rows + aggregates
    ROW_NUMBER() = 1 :: keep one row per key`}],

 n08:[{title:'Aggregation tree',open:3,text:`
Aggregation
  Aggregate functions
    Counting :: COUNT(*) · COUNT(col) · COUNT(DISTINCT col)
    Totals & averages :: SUM · AVG
    Extremes :: MIN · MAX
    Lists :: GROUP_CONCAT · STRING_AGG · LISTAGG
    Statistics :: STDDEV · VARIANCE · PERCENTILE_CONT · MEDIAN
  Grouping
    GROUP BY :: one row per bucket
    ROLLUP :: hierarchical subtotals + grand total
    CUBE :: every combination of subtotals
    GROUPING SETS :: exactly the groupings you list
  Filtering
    WHERE :: rows, before grouping
    HAVING :: groups, after grouping
  Conditional aggregation
    SUM(CASE WHEN … THEN … END) :: works everywhere
    FILTER (WHERE …) :: Postgres, SQLite`}],

 n09:[{title:'Join family tree',open:3,text:`
Joins :: combine tables side by side
  INNER JOIN :: matching rows only
    Equi-join :: ON a.id = b.id
    Non-equi join :: ON a.amount BETWEEN b.lo AND b.hi
  OUTER JOINs :: keep unmatched rows, fill NULLs
    LEFT JOIN :: all rows from the left
    RIGHT JOIN :: all rows from the right
    FULL OUTER JOIN :: all rows from both
  CROSS JOIN :: every combination (left × right)
  SELF JOIN :: table joined to itself — employee → manager
  Filtering joins :: return left rows only, never duplicate them
    SEMI JOIN :: has a match — EXISTS / IN
    ANTI JOIN :: has no match — NOT EXISTS / LEFT … IS NULL
  Syntax shortcuts
    USING (col) :: same-named key columns
    NATURAL JOIN :: all same-named columns — avoid
  Engine algorithms
    Nested loop :: small input or indexed inner side
    Hash join :: big unsorted equality joins
    Merge join :: inputs already sorted`}],

 n10:[{title:'Set operation tree',open:3,text:`
Set operations :: combine results top to bottom
  UNION ALL :: everything, keeps duplicates — fastest
  UNION :: everything, removes duplicates
  INTERSECT :: rows present in both
  EXCEPT / MINUS :: rows in the first, not in the second
  Rules
    Same number of columns
    Compatible types, matched by position
    Column names from the first SELECT
    One ORDER BY at the very end`}],

 n11:[{title:'Subquery tree',open:2,text:`
Subqueries
  By result shape
    Scalar :: one value — WHERE x > (SELECT AVG …)
    Column (multi-row) :: one column — IN (SELECT id …)
    Row :: one row, several columns
    Table :: full result — FROM (SELECT …) t
  By dependency
    Non-correlated :: runs once
    Correlated :: refers to the outer row, runs per row
  By location
    SELECT list :: computed column
    FROM :: derived table / inline view
    WHERE / HAVING :: filter
  By operator
    IN / NOT IN
    EXISTS / NOT EXISTS
    ANY / SOME / ALL
    Comparison :: = < > with a scalar subquery`}],

 n12:[{title:'CTE tree',open:3,text:`
WITH clause (CTE)
  Non-recursive
    Single CTE :: name a subquery
    Chained CTEs :: each uses the ones above — a pipeline
  Recursive (WITH RECURSIVE)
    Anchor member :: starting rows
    UNION ALL
    Recursive member :: joins back to the CTE
    Termination :: stops when no new rows — add a depth limit
    Uses :: hierarchies, number & date series, graph walks
  Alternatives
    Subquery :: one-off, inline
    Temp table :: session-long, indexable
    View :: permanent, shared`}],

 n13:[{title:'Conditional logic tree',open:3,text:`
Conditional logic
  CASE
    Searched CASE :: CASE WHEN condition THEN …
    Simple CASE :: CASE column WHEN value THEN …
    Used in :: SELECT · WHERE · GROUP BY · ORDER BY · aggregates · UPDATE
  Shortcuts
    IIF / IF :: two-way choice
    DECODE :: Oracle simple CASE
    GREATEST / LEAST :: max / min of a list
  NULL helpers
    COALESCE · IFNULL :: default values
    NULLIF :: turn a value into NULL`}],

 n14:[{title:'Function tree',open:2,text:`
Built-in functions
  String
    Case :: UPPER · LOWER · INITCAP
    Size :: LENGTH · LEN
    Cut :: SUBSTR · LEFT · RIGHT
    Search :: INSTR · POSITION · CHARINDEX
    Clean :: TRIM · LTRIM · RTRIM · REPLACE
    Build :: || · CONCAT · printf / FORMAT · LPAD
    Split :: SPLIT_PART · SUBSTRING_INDEX · STRING_SPLIT
    Regex :: REGEXP_LIKE · REGEXP_REPLACE · REGEXP_EXTRACT
  Numeric
    Rounding :: ROUND · CEIL · FLOOR · TRUNC
    Maths :: ABS · POWER · SQRT · MOD · LOG · EXP
    Random :: RANDOM · RAND
  Date & time
    Now :: CURRENT_DATE · CURRENT_TIMESTAMP · date('now')
    Extract :: EXTRACT · strftime · YEAR · MONTH
    Truncate :: DATE_TRUNC · date(d, 'start of month')
    Shift :: + INTERVAL · DATEADD · date(d, '+7 days')
    Difference :: DATEDIFF · julianday · AGE
    Format :: TO_CHAR · FORMAT · strftime
  Conversion :: CAST · CONVERT · TRY_CAST · typeof
  NULL handling :: COALESCE · NULLIF · IFNULL`}],

 n15:[{title:'Window function tree',open:2,text:`
Window function :: function() OVER (…)
  Functions
    Ranking
      ROW_NUMBER :: 1,2,3,4 — always unique
      RANK :: 1,1,3 — gaps after ties
      DENSE_RANK :: 1,1,2 — no gaps
      NTILE(n) :: split into n buckets
      PERCENT_RANK · CUME_DIST :: relative position
    Value / offset
      LAG · LEAD :: previous / next row
      FIRST_VALUE · LAST_VALUE · NTH_VALUE :: pick from the frame
    Aggregate
      SUM · AVG · COUNT · MIN · MAX :: running, moving or per-group
  OVER clause
    PARTITION BY :: restart per group
    ORDER BY :: sequence inside the group
    Frame :: how many rows around the current one
      ROWS :: physical rows
      RANGE :: value range — ties together
      GROUPS :: peer groups
      Bounds :: UNBOUNDED PRECEDING · n PRECEDING · CURRENT ROW · n FOLLOWING · UNBOUNDED FOLLOWING
  Filtering a window result
    CTE / subquery :: WHERE rn = 1 outside
    QUALIFY :: Snowflake, BigQuery, Databricks`}],

 n16:[{title:'Analytics pattern tree',open:2,text:`
Analytics patterns
  Ranking
    Top-N per group :: ROW_NUMBER / RANK ≤ N
    Nth highest :: DENSE_RANK = N
    De-duplicate latest :: ROW_NUMBER = 1 by key
  Time comparison
    Running total :: SUM() OVER (ORDER BY …)
    Moving average :: AVG() OVER (ROWS n PRECEDING)
    MoM / YoY :: LAG or a self-join on the period
    Gap-filled calendar :: recursive CTE + LEFT JOIN
  Sequences
    Gaps & islands :: value − ROW_NUMBER = streak id
    Sessionisation :: LAG gap flag → running SUM
  Customers
    Cohort retention :: first month → months since first
    Funnel :: users reaching each step
    New vs returning :: compare to first purchase
  Distribution
    Pareto / ABC :: cumulative share
    Median & percentiles :: PERCENTILE_CONT / middle rows
    Outliers :: z-score, IQR`}],

 n17:[{title:'Data modelling tree',open:2,text:`
Data modelling
  Normalisation (OLTP)
    1NF :: atomic values, no repeating groups
    2NF :: no partial dependency on a composite key
    3NF :: no transitive dependency
    BCNF :: every determinant is a candidate key
    Prevents :: update · insert · delete anomalies
  Dimensional modelling (OLAP)
    Fact tables :: measures at a declared grain
      Transaction :: one row per event
      Periodic snapshot :: one row per entity per period
      Accumulating snapshot :: one row per process, updated
      Factless :: events without measures
    Dimension tables :: descriptive attributes
      Conformed :: shared by many facts — dim_date
      Slowly changing (SCD)
        Type 0 :: never changes
        Type 1 :: overwrite
        Type 2 :: new row + valid_from / valid_to
        Type 3 :: previous-value column
        Type 6 :: 1 + 2 + 3
    Schemas
      Star :: denormalised dimensions
      Snowflake :: normalised dimensions
      Galaxy :: several facts share dimensions`}],

 n18:[{title:'Constraint tree',open:3,text:`
Constraints
  Column rules
    NOT NULL :: value required
    DEFAULT :: value when none given
    CHECK :: custom rule — rating BETWEEN 1 AND 5
  Uniqueness
    UNIQUE :: no duplicates (NULLs usually allowed)
    PRIMARY KEY :: UNIQUE + NOT NULL
  Relationships
    FOREIGN KEY :: must exist in parent
      ON DELETE / ON UPDATE
        NO ACTION / RESTRICT :: block the change
        CASCADE :: change the children too
        SET NULL :: orphan to NULL
        SET DEFAULT :: orphan to default`}],

 n19:[{title:'Index tree',open:2,text:`
Indexes
  By storage
    Clustered :: table stored in index order — one per table
    Non-clustered :: separate structure with pointers — many
  By columns
    Single-column
    Composite :: leftmost-prefix rule — equality first, range last
    Covering :: has every column the query needs
    Expression / functional :: index on LOWER(email)
  By rule
    Unique :: also enforces uniqueness
    Partial / filtered :: only rows matching a WHERE
  By structure
    B-tree :: default — equality, ranges, sorting
    Hash :: equality only
    GIN / GiST :: arrays, JSON, full-text, geo
    BRIN :: huge naturally ordered tables
  Warehouse equivalents
    Partitioning :: prune by date
    Clustering keys :: co-locate similar rows
  Sargability
    Seekable :: col = x · col > x · col LIKE 'abc%'
    Not seekable :: f(col) = x · LIKE '%abc' · implicit casts`}],

 n20:[{title:'Transactions & concurrency tree',open:2,text:`
Transactions
  ACID
    Atomicity :: all or nothing
    Consistency :: constraints always hold
    Isolation :: no half-done work visible
    Durability :: committed = permanent
  Control
    BEGIN → COMMIT
    ROLLBACK · SAVEPOINT · ROLLBACK TO
  Isolation levels (weak → strong)
    READ UNCOMMITTED :: allows dirty reads
    READ COMMITTED :: common default
    REPEATABLE READ :: same row, same value
    SERIALIZABLE :: as if one at a time
  Anomalies
    Dirty read
    Non-repeatable read
    Phantom read
    Lost update
  Concurrency control
    Pessimistic locking :: SELECT … FOR UPDATE
    Optimistic locking :: version column check
    MVCC :: snapshots — readers never block writers
    Deadlock :: circular wait — engine kills one`}],

 n21:[{title:'Database object tree',open:3,text:`
Programmable objects
  Views
    View :: stored query, always fresh
    Materialized view :: stored result, refresh needed
  Routines
    Stored procedure :: CALL / EXEC · can change data · transactions
    Function (UDF)
      Scalar :: returns one value
      Table-valued :: returns rows
  Automation
    Trigger
      BEFORE / AFTER / INSTEAD OF
      INSERT · UPDATE · DELETE
      Row-level / statement-level
  Keys & numbering
    Sequence · IDENTITY · AUTO_INCREMENT`}],

 n22:[{title:'Execution plan tree',open:2,text:`
Query execution
  Parser :: checks syntax
  Optimiser :: picks the cheapest plan using statistics
  Plan operators
    Access
      Full / sequential scan :: reads every row
      Index seek :: jumps to matches
      Index scan :: reads the whole index
      Key lookup :: index → table fetch
    Join
      Nested loop
      Hash join
      Merge join
    Other
      Sort :: ORDER BY, GROUP BY, DISTINCT
      Aggregate :: hash or stream
      Filter :: residual WHERE
  Tuning levers
    Read less :: columns, partitions, filters
    Index well :: sargable predicates, covering
    Join smart :: aggregate first, small to big
    Refresh statistics :: ANALYZE`}],

 n24:[{title:'Query QA tree',open:3,text:`
Before sharing a number
  Structure
    Grain :: is the key unique?
    Row counts :: before / after each join
  Values
    NULLs :: in keys and measures
    Ranges :: negatives, future dates, outliers
    Duplicates :: GROUP BY key HAVING COUNT(*) > 1
  Logic
    Join type :: LEFT vs INNER intended?
    Filters :: cancelled / test records excluded?
    Time zones & date boundaries
  Reconcile
    Against finance or a trusted dashboard
    Totals = sum of parts`}]
};
/* insert each topic's trees right after its first paragraph/table */
NOTES.forEach(n=>{const t=TREES[n.id];if(!t)return;
  t.forEach((x,k)=>{const at=x.at!==undefined?x.at:Math.min(1,n.blocks.length);
    n.blocks.splice(at+(x.at!==undefined?0:k),0,{t:'tree',title:x.title,text:x.text.trim(),open:x.open||2});});});

const EXAMPLES={"n01": [{"name": "PRIMARY KEY", "sql": "CREATE TABLE city (city_id INTEGER PRIMARY KEY, name TEXT);\nINSERT INTO city (name) VALUES ('Hyderabad'), ('Pune');\nSELECT * FROM city;", "note": "The PK is filled in automatically", "res": {"c": ["city_id", "name"], "v": [[1, "Hyderabad"], [2, "Pune"]], "more": 0}}, {"name": "Composite key", "sql": "CREATE TABLE enrol (student_id INT, course_id INT,\n  PRIMARY KEY (student_id, course_id));\nINSERT INTO enrol VALUES (1, 10), (1, 11);\nSELECT COUNT(*) AS rows FROM enrol;", "note": "Same student, two courses — allowed", "res": {"c": ["rows"], "v": [[2]], "more": 0}}, {"name": "FOREIGN KEY join", "sql": "SELECT o.order_id, c.name\nFROM orders o\nJOIN customers c ON c.customer_id = o.customer_id\nLIMIT 2;", "note": "FK orders.customer_id → PK customers.customer_id", "res": {"c": ["order_id", "name"], "v": [[1001, "Aarav Sharma"], [1002, "Emma Johnson"]], "more": 0}}, {"name": "Self-referencing FK", "sql": "SELECT e.name, m.name AS manager\nFROM employees e\nJOIN employees m ON m.employee_id = e.manager_id\nWHERE e.employee_id = 17;", "note": "manager_id points back to the same table", "res": {"c": ["name", "manager"], "v": [["Sanjay Verma", "Aditya Bose"]], "more": 0}}, {"name": "Is it a candidate key?", "sql": "SELECT COUNT(*) = COUNT(DISTINCT email) AS email_unique\nFROM customers;", "note": "0 = duplicates exist, so email can't be a key", "res": {"c": ["email_unique"], "v": [[0]], "more": 0}}, {"name": "List the tables", "sql": "SELECT name FROM sqlite_master\nWHERE type = 'table' ORDER BY name;", "note": "Every database has a catalogue", "res": {"c": ["name"], "v": [["customers"], ["employees"], ["order_items"], ["orders"]], "more": 1}}], "n02": [{"name": "CREATE", "sql": "CREATE TABLE notes (id INTEGER PRIMARY KEY, txt TEXT);\nSELECT name FROM sqlite_master WHERE name = 'notes';", "note": "DDL — new table", "res": {"c": ["name"], "v": [["notes"]], "more": 0}}, {"name": "INSERT", "sql": "INSERT INTO products (product_name, category, price, cost)\nVALUES ('Mouse Pad', 'Accessories', 9, 3);\nSELECT COUNT(*) AS products FROM products;", "note": "DML — 20 → 21 rows", "res": {"c": ["products"], "v": [[21]], "more": 0}}, {"name": "UPDATE", "sql": "UPDATE orders SET status = 'completed' WHERE order_id = 1007;\nSELECT order_id, status FROM orders WHERE order_id = 1007;", "note": "DML — change a value", "res": {"c": ["order_id", "status"], "v": [[1007, "completed"]], "more": 0}}, {"name": "DELETE", "sql": "DELETE FROM orders WHERE status = 'pending';\nSELECT COUNT(*) AS left_over FROM orders;", "note": "DML — 2 pending rows removed", "res": {"c": ["left_over"], "v": [[18]], "more": 0}}, {"name": "ALTER", "sql": "ALTER TABLE customers ADD COLUMN tier TEXT DEFAULT 'basic';\nSELECT name, tier FROM customers LIMIT 2;", "note": "DDL — add a column", "res": {"c": ["name", "tier"], "v": [["Aarav Sharma", "basic"], ["Emma Johnson", "basic"]], "more": 0}}, {"name": "DROP", "sql": "DROP TABLE order_items;\nSELECT COUNT(*) AS still_there\nFROM sqlite_master WHERE name = 'order_items';", "note": "DDL — table gone", "res": {"c": ["still_there"], "v": [[0]], "more": 0}}, {"name": "TRUNCATE (SQLite style)", "sql": "DELETE FROM order_items;\nSELECT COUNT(*) AS rows FROM order_items;", "note": "No WHERE = empty the table", "res": {"c": ["rows"], "v": [[0]], "more": 0}}, {"name": "ROLLBACK", "sql": "BEGIN;\nDELETE FROM orders;\nROLLBACK;\nSELECT COUNT(*) AS rows FROM orders;", "note": "TCL — the delete is undone", "res": {"c": ["rows"], "v": [[20]], "more": 0}}, {"name": "GRANT / REVOKE", "sql": "GRANT SELECT ON orders TO analyst;\nREVOKE SELECT ON orders FROM analyst;", "note": "DCL — permissions", "dialect": "PostgreSQL", "res": {"c": ["result"], "v": [["analyst can read orders, then cannot"]]}}], "n03": [{"name": "CAST → INTEGER", "sql": "SELECT CAST('42' AS INTEGER) + 8 AS total;", "note": "Text to number", "res": {"c": ["total"], "v": [[50]], "more": 0}}, {"name": "CAST → REAL", "sql": "SELECT CAST(7 AS REAL) / 2 AS half;", "note": "Avoids integer division", "res": {"c": ["half"], "v": [[3.5]], "more": 0}}, {"name": "typeof()", "sql": "SELECT typeof(3.14) AS a, typeof(7) AS b, typeof('7') AS c;", "note": "SQLite storage class", "res": {"c": ["a", "b", "c"], "v": [["real", "integer", "text"]], "more": 0}}, {"name": "ROUND money", "sql": "SELECT ROUND(19.999, 2) AS price;", "note": "Round to 2 decimals", "res": {"c": ["price"], "v": [[20]], "more": 0}}, {"name": "Dates as ISO text", "sql": "SELECT '2024-01-05' < '2024-02-01' AS earlier;", "note": "YYYY-MM-DD sorts correctly", "res": {"c": ["earlier"], "v": [[1]], "more": 0}}, {"name": "Booleans are 0 / 1", "sql": "SELECT (5 > 3) AS yes, (5 < 3) AS no;", "note": "TRUE = 1, FALSE = 0", "res": {"c": ["yes", "no"], "v": [[1, 0]], "more": 0}}, {"name": "Float surprise", "sql": "SELECT 0.1 + 0.2 = 0.3 AS equal;", "note": "Why money needs DECIMAL", "res": {"c": ["equal"], "v": [[0]], "more": 0}}, {"name": "DECIMAL(p,s)", "sql": "SELECT CAST(10.555 AS DECIMAL(10,2));", "note": "Exact numeric", "dialect": "PostgreSQL", "res": {"c": ["result"], "v": [["10.56"]]}}], "n04": [{"name": "SELECT *", "sql": "SELECT * FROM products LIMIT 1;", "note": "Every column", "res": {"c": ["product_id", "product_name", "category", "price", "cost"], "v": [[1, "Wireless Mouse", "Accessories", 25, 11]], "more": 0}}, {"name": "Pick columns", "sql": "SELECT product_name, price FROM products LIMIT 2;", "note": "Only what you need", "res": {"c": ["product_name", "price"], "v": [["Wireless Mouse", 25], ["Mechanical Keyboard", 80]], "more": 0}}, {"name": "Alias with AS", "sql": "SELECT product_name AS item, price AS mrp\nFROM products LIMIT 2;", "note": "Rename output columns", "res": {"c": ["item", "mrp"], "v": [["Wireless Mouse", 25], ["Mechanical Keyboard", 80]], "more": 0}}, {"name": "Calculated column", "sql": "SELECT product_name, price - cost AS profit\nFROM products WHERE product_id = 9;", "note": "Maths on columns", "res": {"c": ["product_name", "profit"], "v": [["Analytics Suite License", 439]], "more": 0}}, {"name": "DISTINCT", "sql": "SELECT DISTINCT category FROM products;", "note": "Unique values", "res": {"c": ["category"], "v": [["Accessories"], ["Electronics"], ["Software"], ["Furniture"]], "more": 0}}, {"name": "No FROM needed", "sql": "SELECT 2 * 3 AS six, 'hi' AS word;", "note": "Quick calculator", "res": {"c": ["six", "word"], "v": [[6, "hi"]], "more": 0}}, {"name": "Concatenate", "sql": "SELECT name || ' (' || city || ')' AS label\nFROM customers LIMIT 2;", "note": "Join text with ||", "res": {"c": ["label"], "v": [["Aarav Sharma (Hyderabad)"], ["Emma Johnson (San Francisco)"]], "more": 0}}], "n05": [{"name": "= equal", "sql": "SELECT COUNT(*) AS completed FROM orders WHERE status = 'completed';", "note": "", "res": {"c": ["completed"], "v": [[14]], "more": 0}}, {"name": "<> not equal", "sql": "SELECT COUNT(*) AS others FROM orders WHERE status <> 'completed';", "note": "", "res": {"c": ["others"], "v": [[6]], "more": 0}}, {"name": "> greater than", "sql": "SELECT order_id, amount FROM orders WHERE amount > 600;", "note": "", "res": {"c": ["order_id", "amount"], "v": [[1013, 640], [1018, 998]], "more": 0}}, {"name": "BETWEEN", "sql": "SELECT product_name, price FROM products\nWHERE price BETWEEN 40 AND 45;", "note": "Both ends included", "res": {"c": ["product_name", "price"], "v": [["USB-C Hub", 45], ["Desk Lamp", 40], ["Password Manager (1 yr)", 40]], "more": 0}}, {"name": "IN", "sql": "SELECT name, city FROM customers WHERE city IN ('Paris', 'Lyon');", "note": "Any value in the list", "res": {"c": ["name", "city"], "v": [["Sophie Martin", "Paris"], ["Chloe Dubois", "Lyon"]], "more": 0}}, {"name": "NOT IN", "sql": "SELECT COUNT(*) AS n FROM customers\nWHERE country NOT IN ('India', 'United States');", "note": "", "res": {"c": ["n"], "v": [[12]], "more": 0}}, {"name": "LIKE 'A%'", "sql": "SELECT name FROM customers WHERE name LIKE 'A%';", "note": "Starts with A", "res": {"c": ["name"], "v": [["Aarav Sharma"], ["Aiko Sato"], ["Arjun Reddy"], ["Aarav Sharma"]], "more": 0}}, {"name": "LIKE '_i%'", "sql": "SELECT name FROM customers WHERE name LIKE '_i%';", "note": "Second letter i", "res": {"c": ["name"], "v": [["Liam Müller"], ["Mia Davis"], ["Aiko Sato"]], "more": 0}}, {"name": "AND + OR", "sql": "SELECT order_id, status, amount FROM orders\nWHERE amount > 200 AND (status = 'shipped' OR status = 'pending');", "note": "Brackets matter", "res": {"c": ["order_id", "status", "amount"], "v": [[1007, "shipped", 280]], "more": 0}}, {"name": "NOT", "sql": "SELECT COUNT(*) AS n FROM customers WHERE NOT country = 'India';", "note": "", "res": {"c": ["n"], "v": [[15]], "more": 0}}], "n06": [{"name": "IS NULL", "sql": "SELECT name FROM customers WHERE phone IS NULL LIMIT 3;", "note": "Never use = NULL", "res": {"c": ["name"], "v": [["Liam Müller"], ["Noah Wilson"], ["Lucas Silva"]], "more": 0}}, {"name": "IS NOT NULL", "sql": "SELECT COUNT(*) AS shipped FROM orders WHERE ship_date IS NOT NULL;", "note": "", "res": {"c": ["shipped"], "v": [[16]], "more": 0}}, {"name": "COALESCE", "sql": "SELECT name, COALESCE(phone, 'no phone') AS phone\nFROM customers WHERE customer_id IN (2, 3);", "note": "First non-NULL", "res": {"c": ["name", "phone"], "v": [["Emma Johnson", "+1-415-555-0102"], ["Liam Müller", "no phone"]], "more": 0}}, {"name": "IFNULL", "sql": "SELECT IFNULL(NULL, 'default') AS v;", "note": "Two-argument COALESCE", "res": {"c": ["v"], "v": [["default"]], "more": 0}}, {"name": "NULLIF", "sql": "SELECT 100 / NULLIF(0, 0) AS safe;", "note": "Avoids divide-by-zero", "res": {"c": ["safe"], "v": [[null]], "more": 0}}, {"name": "COUNT(*) vs COUNT(col)", "sql": "SELECT COUNT(*) AS rows, COUNT(phone) AS with_phone\nFROM customers;", "note": "COUNT(col) skips NULLs", "res": {"c": ["rows", "with_phone"], "v": [[20, 14]], "more": 0}}, {"name": "NULL in maths", "sql": "SELECT 10 + NULL AS sum, 'a' || NULL AS text;", "note": "NULL spreads", "res": {"c": ["sum", "text"], "v": [[null, null]], "more": 0}}, {"name": "IS / IS NOT", "sql": "SELECT NULL IS NULL AS a, NULL = NULL AS b;", "note": "Only IS gives a real answer", "res": {"c": ["a", "b"], "v": [[1, null]], "more": 0}}], "n07": [{"name": "ORDER BY", "sql": "SELECT product_name, price FROM products\nORDER BY price LIMIT 3;", "note": "Ascending by default", "res": {"c": ["product_name", "price"], "v": [["Wireless Mouse", 25], ["Laptop Stand", 35], ["Desk Lamp", 40]], "more": 0}}, {"name": "DESC", "sql": "SELECT product_name, price FROM products\nORDER BY price DESC LIMIT 3;", "note": "Largest first", "res": {"c": ["product_name", "price"], "v": [["Standing Desk", 600], ["Analytics Suite License", 499], ["Ergonomic Chair", 450]], "more": 0}}, {"name": "Two sort keys", "sql": "SELECT name, department, salary FROM employees\nORDER BY department, salary DESC LIMIT 3;", "note": "Tie-break left to right", "res": {"c": ["name", "department", "salary"], "v": [["Meera Iyer", "Analytics", 175000], ["Aditya Bose", "Analytics", 130000], ["Lena Fischer", "Analytics", 105000]], "more": 0}}, {"name": "LIMIT", "sql": "SELECT order_id FROM orders ORDER BY order_id LIMIT 3;", "note": "Top N", "res": {"c": ["order_id"], "v": [[1001], [1002], [1003]], "more": 0}}, {"name": "OFFSET", "sql": "SELECT order_id FROM orders ORDER BY order_id LIMIT 3 OFFSET 3;", "note": "Page 2", "res": {"c": ["order_id"], "v": [[1004], [1005], [1006]], "more": 0}}, {"name": "NULLS LAST", "sql": "SELECT name, signup_date FROM customers\nORDER BY signup_date NULLS LAST LIMIT 2;", "note": "Push NULLs to the end", "res": {"c": ["name", "signup_date"], "v": [["Aarav Sharma", "2023-01-15"], ["Emma Johnson", "2023-02-03"]], "more": 0}}, {"name": "ORDER BY expression", "sql": "SELECT product_name, price - cost AS profit\nFROM products ORDER BY price - cost DESC LIMIT 2;", "note": "", "res": {"c": ["product_name", "profit"], "v": [["Analytics Suite License", 439], ["Standing Desk", 220]], "more": 0}}, {"name": "TOP", "sql": "SELECT TOP 3 product_name FROM products ORDER BY price DESC;", "note": "SQL Server", "dialect": "SQL Server", "res": {"c": ["result"], "v": [["Standing Desk"], ["Analytics Suite License"], ["Ergonomic Chair"]]}}], "n08": [{"name": "COUNT", "sql": "SELECT COUNT(*) AS orders FROM orders;", "note": "", "res": {"c": ["orders"], "v": [[20]], "more": 0}}, {"name": "SUM", "sql": "SELECT SUM(amount) AS revenue FROM orders;", "note": "", "res": {"c": ["revenue"], "v": [[5777]], "more": 0}}, {"name": "AVG", "sql": "SELECT ROUND(AVG(salary)) AS avg_salary FROM employees;", "note": "", "res": {"c": ["avg_salary"], "v": [[134750]], "more": 0}}, {"name": "MIN / MAX", "sql": "SELECT MIN(price) AS cheapest, MAX(price) AS dearest FROM products;", "note": "", "res": {"c": ["cheapest", "dearest"], "v": [[25, 600]], "more": 0}}, {"name": "COUNT(DISTINCT)", "sql": "SELECT COUNT(DISTINCT country) AS countries FROM customers;", "note": "", "res": {"c": ["countries"], "v": [[9]], "more": 0}}, {"name": "GROUP_CONCAT", "sql": "SELECT category, GROUP_CONCAT(product_name, ', ') AS items\nFROM products WHERE price > 300 GROUP BY category;", "note": "Values into one string", "res": {"c": ["category", "items"], "v": [["Electronics", "27in 4K Monitor"], ["Furniture", "Ergonomic Chair, Standing Desk"], ["Software", "Analytics Suite License"]], "more": 0}}, {"name": "GROUP BY", "sql": "SELECT status, COUNT(*) AS n FROM orders GROUP BY status;", "note": "One row per status", "res": {"c": ["status", "n"], "v": [["cancelled", 2], ["completed", 14], ["pending", 2], ["shipped", 2]], "more": 0}}, {"name": "HAVING", "sql": "SELECT department, COUNT(*) AS staff FROM employees\nGROUP BY department HAVING COUNT(*) >= 5;", "note": "Filter groups", "res": {"c": ["department", "staff"], "v": [["Analytics", 5], ["Engineering", 6], ["Sales", 5]], "more": 0}}, {"name": "Conditional SUM", "sql": "SELECT SUM(CASE WHEN status = 'cancelled' THEN amount ELSE 0 END) AS lost\nFROM orders;", "note": "Count only what matches", "res": {"c": ["lost"], "v": [[390]], "more": 0}}, {"name": "STRING_AGG", "sql": "SELECT STRING_AGG(product_name, ', ') FROM products;", "note": "Postgres / SQL Server name", "dialect": "PostgreSQL", "res": {"c": ["result"], "v": [["Wireless Mouse, Mechanical Keyboard, …"]]}}], "n09": [{"name": "INNER JOIN", "sql": "SELECT o.order_id, c.name FROM orders o\nINNER JOIN customers c ON c.customer_id = o.customer_id\nLIMIT 3;", "note": "Matches only", "res": {"c": ["order_id", "name"], "v": [[1001, "Aarav Sharma"], [1002, "Emma Johnson"], [1003, "Yuki Tanaka"]], "more": 0}}, {"name": "LEFT JOIN", "sql": "SELECT c.name, o.order_id FROM customers c\nLEFT JOIN orders o ON o.customer_id = c.customer_id\nWHERE c.customer_id IN (6, 7);", "note": "Noah has no orders → NULL", "res": {"c": ["name", "order_id"], "v": [["Noah Wilson", null], ["Priya Menon", 1004], ["Priya Menon", 1013]], "more": 0}}, {"name": "RIGHT JOIN", "sql": "SELECT p.product_name, oi.order_id FROM order_items oi\nRIGHT JOIN products p ON p.product_id = oi.product_id\nWHERE oi.order_id IS NULL;", "note": "Products never ordered", "res": {"c": ["product_name", "order_id"], "v": [["Monitor Arm", null], ["Password Manager (1 yr)", null], ["Bookshelf", null]], "more": 0}}, {"name": "FULL OUTER JOIN", "sql": "SELECT c.customer_id, o.order_id FROM customers c\nFULL JOIN orders o ON o.customer_id = c.customer_id\nWHERE o.order_id IS NULL;", "note": "Unmatched from both sides", "res": {"c": ["customer_id", "order_id"], "v": [[6, null], [13, null], [17, null], [19, null]], "more": 1}}, {"name": "CROSS JOIN", "sql": "SELECT COUNT(*) AS combos FROM\n(SELECT DISTINCT category FROM products)\nCROSS JOIN (SELECT DISTINCT status FROM orders);", "note": "4 × 4 = 16", "res": {"c": ["combos"], "v": [[16]], "more": 0}}, {"name": "SELF JOIN", "sql": "SELECT e.name, m.name AS boss FROM employees e\nJOIN employees m ON m.employee_id = e.manager_id\nWHERE e.department = 'Marketing';", "note": "Same table twice", "res": {"c": ["name", "boss"], "v": [["Chen Wei", "Rajesh Kumar"], ["Kavya Reddy", "Chen Wei"], ["Ishaan Malhotra", "Kavya Reddy"]], "more": 0}}, {"name": "USING", "sql": "SELECT order_id, product_name FROM order_items\nJOIN products USING (product_id) LIMIT 2;", "note": "Shared column name", "res": {"c": ["order_id", "product_name"], "v": [[1001, "27in 4K Monitor"], [1002, "Analytics Suite License"]], "more": 0}}, {"name": "Anti-join", "sql": "SELECT c.name FROM customers c\nLEFT JOIN orders o ON o.customer_id = c.customer_id\nWHERE o.order_id IS NULL;", "note": "Never ordered", "res": {"c": ["name"], "v": [["Noah Wilson"], ["Ethan Clark"], ["Chloe Dubois"], ["Isla Thompson"]], "more": 1}}], "n10": [{"name": "UNION ALL", "sql": "SELECT city FROM customers WHERE country = 'Japan'\nUNION ALL\nSELECT city FROM customers WHERE country = 'Japan';", "note": "Keeps duplicates", "res": {"c": ["city"], "v": [["Tokyo"], ["Osaka"], ["Tokyo"], ["Osaka"]], "more": 0}}, {"name": "UNION", "sql": "SELECT country FROM customers WHERE city LIKE 'H%'\nUNION\nSELECT country FROM customers WHERE city LIKE 'M%';", "note": "Removes duplicates", "res": {"c": ["country"], "v": [["Australia"], ["Germany"], ["India"], ["Spain"]], "more": 0}}, {"name": "INTERSECT", "sql": "SELECT customer_id FROM orders WHERE amount > 400\nINTERSECT\nSELECT customer_id FROM orders WHERE amount < 200;", "note": "In both lists", "res": {"c": ["customer_id"], "v": [[2]], "more": 0}}, {"name": "EXCEPT", "sql": "SELECT product_id FROM products\nEXCEPT\nSELECT product_id FROM order_items;", "note": "Never sold", "res": {"c": ["product_id"], "v": [[16], [19], [20]], "more": 0}}, {"name": "Label each part", "sql": "SELECT 'max' AS stat, MAX(amount) AS v FROM orders\nUNION ALL\nSELECT 'min', MIN(amount) FROM orders;", "note": "Build a small report", "res": {"c": ["stat", "v"], "v": [["max", 998], ["min", 60]], "more": 0}}], "n11": [{"name": "Scalar subquery", "sql": "SELECT order_id, amount FROM orders\nWHERE amount > (SELECT AVG(amount) FROM orders) LIMIT 3;", "note": "Compare to one value", "res": {"c": ["order_id", "amount"], "v": [[1001, 320], [1002, 499], [1006, 600]], "more": 0}}, {"name": "IN subquery", "sql": "SELECT name FROM customers\nWHERE customer_id IN (SELECT customer_id FROM orders WHERE amount > 600);", "note": "", "res": {"c": ["name"], "v": [["Priya Menon"], ["Grace Lee"]], "more": 0}}, {"name": "EXISTS", "sql": "SELECT COUNT(*) AS buyers FROM customers c\nWHERE EXISTS (SELECT 1 FROM orders o WHERE o.customer_id = c.customer_id);", "note": "Has at least one order", "res": {"c": ["buyers"], "v": [[15]], "more": 0}}, {"name": "NOT EXISTS", "sql": "SELECT name FROM customers c\nWHERE NOT EXISTS (SELECT 1 FROM orders o WHERE o.customer_id = c.customer_id)\nLIMIT 3;", "note": "Has none", "res": {"c": ["name"], "v": [["Noah Wilson"], ["Ethan Clark"], ["Chloe Dubois"]], "more": 0}}, {"name": "Correlated", "sql": "SELECT name, (SELECT COUNT(*) FROM orders o\n  WHERE o.customer_id = c.customer_id) AS orders\nFROM customers c LIMIT 3;", "note": "Runs per row", "res": {"c": ["name", "orders"], "v": [["Aarav Sharma", 3], ["Emma Johnson", 3], ["Liam Müller", 1]], "more": 0}}, {"name": "Derived table", "sql": "SELECT ROUND(AVG(n), 2) AS avg_orders_per_buyer FROM\n(SELECT customer_id, COUNT(*) AS n FROM orders GROUP BY customer_id);", "note": "Subquery in FROM", "res": {"c": ["avg_orders_per_buyer"], "v": [[1.33]], "more": 0}}], "n12": [{"name": "Simple CTE", "sql": "WITH big AS (SELECT * FROM orders WHERE amount > 500)\nSELECT COUNT(*) AS big_orders FROM big;", "note": "Name a step", "res": {"c": ["big_orders"], "v": [[3]], "more": 0}}, {"name": "Two CTEs", "sql": "WITH spend AS (SELECT customer_id, SUM(amount) AS s FROM orders GROUP BY customer_id),\n     top AS (SELECT * FROM spend WHERE s > 600)\nSELECT COUNT(*) AS top_customers FROM top;", "note": "Chain steps", "res": {"c": ["top_customers"], "v": [[4]], "more": 0}}, {"name": "Recursive numbers", "sql": "WITH RECURSIVE n(x) AS (SELECT 1 UNION ALL SELECT x + 1 FROM n WHERE x < 5)\nSELECT GROUP_CONCAT(x) AS series FROM n;", "note": "1 to 5", "res": {"c": ["series"], "v": [["1,2,3,4,5"]], "more": 0}}, {"name": "Recursive dates", "sql": "WITH RECURSIVE d(day) AS (SELECT '2024-01-30'\n  UNION ALL SELECT date(day, '+1 day') FROM d WHERE day < '2024-02-02')\nSELECT day FROM d;", "note": "A calendar", "res": {"c": ["day"], "v": [["2024-01-30"], ["2024-01-31"], ["2024-02-01"], ["2024-02-02"]], "more": 0}}, {"name": "Recursive hierarchy", "sql": "WITH RECURSIVE up(id, name) AS (\n  SELECT employee_id, name FROM employees WHERE employee_id = 17\n  UNION ALL\n  SELECT e.manager_id, m.name FROM up\n  JOIN employees e ON e.employee_id = up.id\n  JOIN employees m ON m.employee_id = e.manager_id)\nSELECT GROUP_CONCAT(name, ' → ') AS chain FROM up;", "note": "Walk up to the CEO", "res": {"c": ["chain"], "v": [["Sanjay Verma → Aditya Bose → Meera Iyer → Rajesh Kumar"]], "more": 0}}], "n13": [{"name": "Searched CASE", "sql": "SELECT product_name,\n  CASE WHEN price >= 300 THEN 'premium' ELSE 'regular' END AS segment\nFROM products LIMIT 4;", "note": "", "res": {"c": ["product_name", "segment"], "v": [["Wireless Mouse", "regular"], ["Mechanical Keyboard", "regular"], ["USB-C Hub", "regular"], ["27in 4K Monitor", "premium"]], "more": 0}}, {"name": "Simple CASE", "sql": "SELECT order_id, CASE status WHEN 'completed' THEN 'done' ELSE 'open' END AS state\nFROM orders LIMIT 3;", "note": "", "res": {"c": ["order_id", "state"], "v": [[1001, "done"], [1002, "done"], [1003, "done"]], "more": 0}}, {"name": "IIF", "sql": "SELECT IIF(5 > 3, 'yes', 'no') AS answer;", "note": "One-line CASE", "res": {"c": ["answer"], "v": [["yes"]], "more": 0}}, {"name": "CASE in SUM", "sql": "SELECT SUM(CASE WHEN price > 100 THEN 1 ELSE 0 END) AS over_100\nFROM products;", "note": "Conditional count", "res": {"c": ["over_100"], "v": [[10]], "more": 0}}, {"name": "CASE in ORDER BY", "sql": "SELECT DISTINCT status FROM orders\nORDER BY CASE status WHEN 'pending' THEN 1 WHEN 'shipped' THEN 2 ELSE 3 END;", "note": "Custom sort order", "res": {"c": ["status"], "v": [["pending"], ["shipped"], ["completed"], ["cancelled"]], "more": 0}}, {"name": "Multi-arg MAX / MIN", "sql": "SELECT MAX(3, 9, 4) AS greatest, MIN(3, 9, 4) AS least;", "note": "GREATEST / LEAST in SQLite", "res": {"c": ["greatest", "least"], "v": [[9, 3]], "more": 0}}], "n14": [{"name": "UPPER / LOWER", "sql": "SELECT UPPER('sql') AS up, LOWER('SQL') AS low;", "note": "", "res": {"c": ["up", "low"], "v": [["SQL", "sql"]], "more": 0}}, {"name": "LENGTH", "sql": "SELECT LENGTH('Hyderabad') AS chars;", "note": "", "res": {"c": ["chars"], "v": [[9]], "more": 0}}, {"name": "SUBSTR", "sql": "SELECT SUBSTR('Hyderabad', 1, 5) AS first5, SUBSTR('Hyderabad', -3) AS last3;", "note": "Start, length", "res": {"c": ["first5", "last3"], "v": [["Hyder", "bad"]], "more": 0}}, {"name": "INSTR", "sql": "SELECT INSTR('raj@frugal.com', '@') AS at_pos;", "note": "Position of text", "res": {"c": ["at_pos"], "v": [[4]], "more": 0}}, {"name": "REPLACE", "sql": "SELECT REPLACE('+91-98480', '-', '') AS digits;", "note": "", "res": {"c": ["digits"], "v": [["+9198480"]], "more": 0}}, {"name": "TRIM", "sql": "SELECT '[' || TRIM('  hi  ') || ']' AS trimmed;", "note": "", "res": {"c": ["trimmed"], "v": [["[hi]"]], "more": 0}}, {"name": "|| concatenate", "sql": "SELECT 'ORD-' || 1001 AS code;", "note": "", "res": {"c": ["code"], "v": [["ORD-1001"]], "more": 0}}, {"name": "printf / format", "sql": "SELECT printf('%.2f', 3.14159) AS pi, printf('%05d', 42) AS padded;", "note": "", "res": {"c": ["pi", "padded"], "v": [["3.14", "00042"]], "more": 0}}, {"name": "ROUND / ABS", "sql": "SELECT ROUND(2.567, 1) AS r, ABS(-7) AS a;", "note": "", "res": {"c": ["r", "a"], "v": [[2.6, 7]], "more": 0}}, {"name": "CEIL / FLOOR", "sql": "SELECT CEIL(4.1) AS up, FLOOR(4.9) AS down;", "note": "", "res": {"c": ["up", "down"], "v": [[5, 4]], "more": 0}}, {"name": "% modulo", "sql": "SELECT 17 % 5 AS remainder;", "note": "", "res": {"c": ["remainder"], "v": [[2]], "more": 0}}, {"name": "date() modifiers", "sql": "SELECT date('2024-03-15', 'start of month') AS month_start,\n       date('2024-03-15', '+10 days') AS later;", "note": "Date modifiers", "res": {"c": ["month_start", "later"], "v": [["2024-03-01", "2024-03-25"]], "more": 0}}, {"name": "strftime", "sql": "SELECT strftime('%Y', '2024-03-15') AS yr, strftime('%m', '2024-03-15') AS mo;", "note": "Extract parts", "res": {"c": ["yr", "mo"], "v": [["2024", "03"]], "more": 0}}, {"name": "julianday diff", "sql": "SELECT julianday('2024-03-15') - julianday('2024-03-01') AS days;", "note": "Days between", "res": {"c": ["days"], "v": [[14]], "more": 0}}, {"name": "DATE_TRUNC", "sql": "SELECT DATE_TRUNC('month', DATE '2024-03-15');", "note": "Same idea in Postgres", "dialect": "PostgreSQL", "res": {"c": ["result"], "v": [["2024-03-01 00:00:00"]]}}], "n15": [{"name": "ROW_NUMBER", "sql": "SELECT name, salary, ROW_NUMBER() OVER (ORDER BY salary DESC) AS rn\nFROM employees LIMIT 3;", "note": "Unique sequence", "res": {"c": ["name", "salary", "rn"], "v": [["Rajesh Kumar", 300000, 1], ["Priya Nair", 210000, 2], ["Zara Ali", 185000, 3]], "more": 0}}, {"name": "RANK vs DENSE_RANK", "sql": "SELECT name, salary,\n  RANK() OVER (ORDER BY salary DESC) AS rnk,\n  DENSE_RANK() OVER (ORDER BY salary DESC) AS dense\nFROM employees WHERE department = 'Engineering';", "note": "Ties: gaps vs no gaps", "res": {"c": ["name", "salary", "rnk", "dense"], "v": [["Priya Nair", 210000, 1, 1], ["Neha Gupta", 145000, 2, 2], ["Omar Farouk", 145000, 2, 2], ["Vikram Singh", 120000, 4, 3]], "more": 2}}, {"name": "NTILE", "sql": "SELECT name, NTILE(2) OVER (ORDER BY salary DESC) AS half\nFROM employees WHERE department = 'Analytics';", "note": "Split into buckets", "res": {"c": ["name", "half"], "v": [["Meera Iyer", 1], ["Aditya Bose", 1], ["Lena Fischer", 1], ["Kiran Rao", 2]], "more": 1}}, {"name": "LAG", "sql": "SELECT order_id, amount, LAG(amount) OVER (ORDER BY order_date) AS prev\nFROM orders LIMIT 3;", "note": "Previous row", "res": {"c": ["order_id", "amount", "prev"], "v": [[1001, 320, null], [1002, 499, 320], [1003, 160, 499]], "more": 0}}, {"name": "LEAD", "sql": "SELECT order_id, amount, LEAD(amount) OVER (ORDER BY order_date) AS next\nFROM orders LIMIT 3;", "note": "Next row", "res": {"c": ["order_id", "amount", "next"], "v": [[1001, 320, 499], [1002, 499, 160], [1003, 160, 210]], "more": 0}}, {"name": "Running SUM", "sql": "SELECT order_id, amount,\n  SUM(amount) OVER (ORDER BY order_date ROWS UNBOUNDED PRECEDING) AS running\nFROM orders LIMIT 4;", "note": "Cumulative total", "res": {"c": ["order_id", "amount", "running"], "v": [[1001, 320, 320], [1002, 499, 819], [1003, 160, 979], [1004, 210, 1189]], "more": 0}}, {"name": "AVG per partition", "sql": "SELECT name, department, ROUND(AVG(salary) OVER (PARTITION BY department)) AS dept_avg\nFROM employees WHERE department IN ('Sales', 'Marketing') LIMIT 4;", "note": "Group stat on every row", "res": {"c": ["name", "department", "dept_avg"], "v": [["Chen Wei", "Marketing", 121667], ["Kavya Reddy", "Marketing", 121667], ["Ishaan Malhotra", "Marketing", 121667], ["Arjun Rao", "Sales", 128000]], "more": 0}}, {"name": "FIRST_VALUE", "sql": "SELECT name, department,\n  FIRST_VALUE(name) OVER (PARTITION BY department ORDER BY salary DESC) AS top\nFROM employees WHERE department = 'Sales' LIMIT 3;", "note": "Highest earner per dept", "res": {"c": ["name", "department", "top"], "v": [["Zara Ali", "Sales", "Zara Ali"], ["Arjun Rao", "Sales", "Zara Ali"], ["Sara Khan", "Sales", "Zara Ali"]], "more": 0}}, {"name": "COUNT OVER ()", "sql": "SELECT name, COUNT(*) OVER () AS total_staff FROM employees LIMIT 2;", "note": "Total on every row", "res": {"c": ["name", "total_staff"], "v": [["Rajesh Kumar", 20], ["Priya Nair", 20]], "more": 0}}], "n16": [{"name": "Top-N per group", "sql": "SELECT department, name, salary FROM (\n  SELECT *, ROW_NUMBER() OVER (PARTITION BY department ORDER BY salary DESC) AS rn\n  FROM employees) WHERE rn = 1;", "note": "Best paid per department", "res": {"c": ["department", "name", "salary"], "v": [["Analytics", "Meera Iyer", 175000], ["Engineering", "Priya Nair", 210000], ["Executive", "Rajesh Kumar", 300000], ["Marketing", "Chen Wei", 160000]], "more": 1}}, {"name": "% of total", "sql": "SELECT status, ROUND(100.0 * SUM(amount) / SUM(SUM(amount)) OVER (), 1) AS pct\nFROM orders GROUP BY status;", "note": "Share of revenue", "res": {"c": ["status", "pct"], "v": [["cancelled", 6.8], ["completed", 84.6], ["pending", 2.6], ["shipped", 6.1]], "more": 0}}, {"name": "Month-over-month", "sql": "WITH m AS (SELECT strftime('%Y-%m', order_date) AS mth, SUM(amount) AS rev\n  FROM orders GROUP BY mth)\nSELECT mth, rev, rev - LAG(rev) OVER (ORDER BY mth) AS change FROM m LIMIT 3;", "note": "Compare to last month", "res": {"c": ["mth", "rev", "change"], "v": [["2024-01", 1189, null], ["2024-02", 1430, 241], ["2024-03", 730, -700]], "more": 0}}, {"name": "Latest record per key", "sql": "SELECT customer_id, order_id, order_date FROM (\n  SELECT *, ROW_NUMBER() OVER (PARTITION BY customer_id ORDER BY order_date DESC) AS rn\n  FROM orders) WHERE rn = 1 LIMIT 3;", "note": "De-duplicate", "res": {"c": ["customer_id", "order_id", "order_date"], "v": [[1, 1010, "2024-03-09"], [2, 1015, "2024-04-11"], [3, 1006, "2024-02-10"]], "more": 0}}, {"name": "Median", "sql": "SELECT AVG(salary) AS median FROM (\n  SELECT salary, ROW_NUMBER() OVER (ORDER BY salary) AS rn, COUNT(*) OVER () AS c\n  FROM employees) WHERE rn IN ((c + 1) / 2, (c + 2) / 2);", "note": "Middle value", "res": {"c": ["median"], "v": [[120000]], "more": 0}}, {"name": "Repeat buyers", "sql": "SELECT COUNT(*) AS repeat_buyers FROM\n(SELECT customer_id FROM orders GROUP BY customer_id HAVING COUNT(*) > 1);", "note": "", "res": {"c": ["repeat_buyers"], "v": [[3]], "more": 0}}], "n17": [{"name": "Dimension table", "sql": "CREATE TABLE dim_product AS\n  SELECT product_id, product_name, category FROM products;\nSELECT COUNT(*) AS rows FROM dim_product;", "note": "Descriptive attributes", "res": {"c": ["rows"], "v": [[20]], "more": 0}}, {"name": "Fact view", "sql": "CREATE VIEW fact_sales AS\n  SELECT oi.order_id, oi.product_id, oi.quantity * p.price AS revenue\n  FROM order_items oi JOIN products p USING (product_id);\nSELECT SUM(revenue) AS revenue FROM fact_sales;", "note": "Measures at line grain", "res": {"c": ["revenue"], "v": [[5777]], "more": 0}}, {"name": "Star query", "sql": "SELECT p.category, SUM(oi.quantity * p.price) AS revenue\nFROM order_items oi JOIN products p USING (product_id)\nGROUP BY p.category ORDER BY revenue DESC;", "note": "Fact → dimension → group", "res": {"c": ["category", "revenue"], "v": [["Electronics", 2360], ["Software", 1827], ["Furniture", 1170], ["Accessories", 420]], "more": 0}}, {"name": "3NF lookup candidate", "sql": "SELECT DISTINCT city, country FROM customers\nORDER BY country LIMIT 3;", "note": "city → country could be its own table", "res": {"c": ["city", "country"], "v": [["Sydney", "Australia"], ["Melbourne", "Australia"], ["Toronto", "Canada"]], "more": 0}}, {"name": "Grain check", "sql": "SELECT COUNT(*) AS rows, COUNT(DISTINCT order_id) AS orders FROM order_items;", "note": "One line per order here", "res": {"c": ["rows", "orders"], "v": [[20, 20]], "more": 0}}, {"name": "SCD Type 2 lookup", "sql": "SELECT * FROM dim_customer\nWHERE customer_id = 1 AND is_current = TRUE;", "note": "Current version only", "dialect": "Any warehouse", "res": {"c": ["result"], "v": [["1 | Aarav Sharma | Hyderabad | valid_from 2023-01-15 | is_current TRUE"]]}}], "n18": [{"name": "NOT NULL", "sql": "CREATE TABLE t (id INT, name TEXT NOT NULL);\nINSERT INTO t VALUES (1, NULL);", "note": "Rejected", "res": {"err": "NOT NULL constraint failed: t.name"}}, {"name": "UNIQUE", "sql": "CREATE TABLE t (email TEXT UNIQUE);\nINSERT INTO t VALUES ('a@x.com'), ('a@x.com');", "note": "Duplicate rejected", "res": {"err": "UNIQUE constraint failed: t.email"}}, {"name": "CHECK", "sql": "CREATE TABLE t (rating INT CHECK (rating BETWEEN 1 AND 5));\nINSERT INTO t VALUES (7);", "note": "Rule broken", "res": {"err": "CHECK constraint failed: rating BETWEEN 1 AND 5"}}, {"name": "DEFAULT", "sql": "CREATE TABLE t (id INT, status TEXT DEFAULT 'new');\nINSERT INTO t (id) VALUES (1);\nSELECT * FROM t;", "note": "Filled in for you", "res": {"c": ["id", "status"], "v": [[1, "new"]], "more": 0}}, {"name": "FOREIGN KEY", "sql": "PRAGMA foreign_keys = ON;\nCREATE TABLE p (id INT PRIMARY KEY);\nCREATE TABLE c (pid INT REFERENCES p(id));\nINSERT INTO c VALUES (5);", "note": "Parent 5 does not exist", "res": {"err": "FOREIGN KEY constraint failed"}}, {"name": "ON CONFLICT", "sql": "CREATE TABLE t (id INT PRIMARY KEY, n INT);\nINSERT INTO t VALUES (1, 1);\nINSERT INTO t VALUES (1, 9) ON CONFLICT(id) DO UPDATE SET n = excluded.n;\nSELECT * FROM t;", "note": "Upsert instead of error", "res": {"c": ["id", "n"], "v": [[1, 9]], "more": 0}}], "n19": [{"name": "CREATE INDEX", "sql": "CREATE INDEX idx_city ON customers (city);\nEXPLAIN QUERY PLAN SELECT * FROM customers WHERE city = 'Pune';", "note": "Now a SEARCH", "res": {"c": ["id", "parent", "notused", "detail"], "v": [[3, 0, 0, "SEARCH customers USING INDEX idx_city (city=?)"]], "more": 0}}, {"name": "Without index", "sql": "EXPLAIN QUERY PLAN SELECT * FROM customers WHERE city = 'Pune';", "note": "SCAN = every row", "res": {"c": ["id", "parent", "notused", "detail"], "v": [[2, 0, 0, "SCAN customers"]], "more": 0}}, {"name": "Composite index", "sql": "CREATE INDEX idx_dept_sal ON employees (department, salary);\nEXPLAIN QUERY PLAN SELECT name FROM employees\nWHERE department = 'Sales' AND salary > 100000;", "note": "Equality + range", "res": {"c": ["id", "parent", "notused", "detail"], "v": [[3, 0, 0, "SEARCH employees USING INDEX idx_dept_sal (department=? AND salary>?)"]], "more": 0}}, {"name": "UNIQUE INDEX", "sql": "CREATE UNIQUE INDEX ux_email ON customers (email);", "note": "Fails: duplicate email exists", "res": {"err": "UNIQUE constraint failed: customers.email"}}, {"name": "Partial index", "sql": "CREATE INDEX idx_pending ON orders (order_date) WHERE status = 'pending';\nSELECT name FROM sqlite_master WHERE type = 'index' AND name = 'idx_pending';", "note": "Only some rows", "res": {"c": ["name"], "v": [["idx_pending"]], "more": 0}}, {"name": "Non-sargable", "sql": "CREATE INDEX idx_od ON orders (order_date);\nEXPLAIN QUERY PLAN SELECT * FROM orders WHERE strftime('%Y', order_date) = '2024';", "note": "Function hides the index", "res": {"c": ["id", "parent", "notused", "detail"], "v": [[2, 0, 0, "SCAN orders"]], "more": 0}}, {"name": "DROP INDEX", "sql": "CREATE INDEX idx_x ON orders (status);\nDROP INDEX idx_x;\nSELECT COUNT(*) AS left_over FROM sqlite_master WHERE name = 'idx_x';", "note": "", "res": {"c": ["left_over"], "v": [[0]], "more": 0}}], "n20": [{"name": "BEGIN … COMMIT", "sql": "BEGIN;\nUPDATE products SET price = price + 1 WHERE product_id = 1;\nCOMMIT;\nSELECT price FROM products WHERE product_id = 1;", "note": "Saved", "res": {"c": ["price"], "v": [[26]], "more": 0}}, {"name": "ROLLBACK", "sql": "BEGIN;\nUPDATE products SET price = 0;\nROLLBACK;\nSELECT MIN(price) AS min_price FROM products;", "note": "Undone", "res": {"c": ["min_price"], "v": [[25]], "more": 0}}, {"name": "SAVEPOINT", "sql": "BEGIN;\nDELETE FROM orders WHERE status = 'pending';\nSAVEPOINT sp;\nDELETE FROM orders;\nROLLBACK TO sp;\nCOMMIT;\nSELECT COUNT(*) AS rows FROM orders;", "note": "Only the second delete undone", "res": {"c": ["rows"], "v": [[18]], "more": 0}}, {"name": "Isolation level", "sql": "SET TRANSACTION ISOLATION LEVEL SERIALIZABLE;", "note": "Set per transaction", "dialect": "PostgreSQL", "res": {"c": ["result"], "v": [["transaction now runs serializable"]]}}, {"name": "Row lock", "sql": "SELECT * FROM products WHERE product_id = 1 FOR UPDATE;", "note": "Pessimistic lock", "dialect": "PostgreSQL / MySQL", "res": {"c": ["result"], "v": [["row 1 locked until COMMIT"]]}}], "n21": [{"name": "CREATE VIEW", "sql": "CREATE VIEW v_big AS SELECT * FROM orders WHERE amount > 500;\nSELECT COUNT(*) AS rows FROM v_big;", "note": "Saved query", "res": {"c": ["rows"], "v": [[3]], "more": 0}}, {"name": "Query a view", "sql": "CREATE VIEW v_dept AS SELECT department, COUNT(*) AS n FROM employees GROUP BY department;\nSELECT * FROM v_dept WHERE n > 4;", "note": "Use it like a table", "res": {"c": ["department", "n"], "v": [["Analytics", 5], ["Engineering", 6], ["Sales", 5]], "more": 0}}, {"name": "DROP VIEW", "sql": "CREATE VIEW v1 AS SELECT 1;\nDROP VIEW v1;\nSELECT COUNT(*) AS views FROM sqlite_master WHERE type = 'view';", "note": "", "res": {"c": ["views"], "v": [[0]], "more": 0}}, {"name": "TRIGGER", "sql": "CREATE TABLE log (msg TEXT);\nCREATE TRIGGER t_ins AFTER INSERT ON orders\nBEGIN INSERT INTO log VALUES ('new order ' || NEW.order_id); END;\nINSERT INTO orders (order_id, customer_id, amount, status) VALUES (2000, 1, 50, 'pending');\nSELECT * FROM log;", "note": "Runs automatically", "res": {"c": ["msg"], "v": [["new order 2000"]], "more": 0}}, {"name": "Call a procedure", "sql": "CALL archive_orders('2024-01-01');", "note": "Stored procedure", "dialect": "PostgreSQL", "res": {"c": ["result"], "v": [["orders before 2024 moved to the archive"]]}}, {"name": "Use a function", "sql": "SELECT fiscal_quarter(DATE '2024-05-10');", "note": "User-defined function", "dialect": "PostgreSQL", "res": {"c": ["result"], "v": [["1  (April-start financial year)"]]}}, {"name": "Refresh MV", "sql": "REFRESH MATERIALIZED VIEW mv_daily_sales;", "note": "Re-compute stored result", "dialect": "PostgreSQL", "res": {"c": ["result"], "v": [["view data refreshed"]]}}], "n22": [{"name": "Read a plan", "sql": "EXPLAIN QUERY PLAN SELECT * FROM orders WHERE customer_id = 2;", "note": "SCAN — no index", "res": {"c": ["id", "parent", "notused", "detail"], "v": [[2, 0, 0, "SCAN orders"]], "more": 0}}, {"name": "After indexing", "sql": "CREATE INDEX idx_c ON orders (customer_id);\nEXPLAIN QUERY PLAN SELECT * FROM orders WHERE customer_id = 2;", "note": "SEARCH — uses index", "res": {"c": ["id", "parent", "notused", "detail"], "v": [[3, 0, 0, "SEARCH orders USING INDEX idx_c (customer_id=?)"]], "more": 0}}, {"name": "Covering index", "sql": "CREATE INDEX idx_cs ON orders (customer_id, amount);\nEXPLAIN QUERY PLAN SELECT SUM(amount) FROM orders WHERE customer_id = 2;", "note": "Index only", "res": {"c": ["id", "parent", "notused", "detail"], "v": [[3, 0, 0, "SEARCH orders USING COVERING INDEX idx_cs (customer_id=?)"]], "more": 0}}, {"name": "Sort in the plan", "sql": "EXPLAIN QUERY PLAN SELECT * FROM orders ORDER BY amount;", "note": "Temp B-tree = sort step", "res": {"c": ["id", "parent", "notused", "detail"], "v": [[3, 0, 0, "SCAN orders"], [15, 0, 0, "USE TEMP B-TREE FOR ORDER BY"]], "more": 0}}, {"name": "ANALYZE", "sql": "ANALYZE;\nSELECT COUNT(*) > 0 AS has_stats FROM sqlite_stat1;", "note": "Refresh statistics", "res": {"c": ["has_stats"], "v": [[1]], "more": 0}}, {"name": "EXPLAIN ANALYZE", "sql": "EXPLAIN ANALYZE SELECT * FROM orders WHERE customer_id = 2;", "note": "Real timings", "dialect": "PostgreSQL", "res": {"c": ["result"], "v": [["Index Scan using idx_c … actual time=0.02..0.03 rows=3"]]}}], "n23": [{"name": "Top N", "sql": "SELECT TOP 3 * FROM orders ORDER BY amount DESC;", "note": "SQL Server", "dialect": "SQL Server", "res": {"c": ["result"], "v": [["3 largest orders"]]}}, {"name": "Concatenate", "sql": "SELECT CONCAT(name, ' - ', city) FROM customers;", "note": "MySQL", "dialect": "MySQL", "res": {"c": ["result"], "v": [["Aarav Sharma - Hyderabad"]]}}, {"name": "Truncate a date", "sql": "SELECT DATE_TRUNC('month', order_date) FROM orders;", "note": "PostgreSQL", "dialect": "PostgreSQL", "res": {"c": ["result"], "v": [["2024-01-01 00:00:00"]]}}, {"name": "String aggregate", "sql": "SELECT LISTAGG(name, ', ') FROM customers;", "note": "Snowflake", "dialect": "Snowflake", "res": {"c": ["result"], "v": [["Aarav Sharma, Emma Johnson, …"]]}}, {"name": "Safe division", "sql": "SELECT SAFE_DIVIDE(10, 0);", "note": "BigQuery", "dialect": "BigQuery", "res": {"c": ["result"], "v": [["NULL"]]}}, {"name": "QUALIFY", "sql": "SELECT * FROM orders\nQUALIFY ROW_NUMBER() OVER (PARTITION BY customer_id ORDER BY order_date DESC) = 1;", "note": "Snowflake / BigQuery", "dialect": "Snowflake", "res": {"c": ["result"], "v": [["latest order per customer"]]}}, {"name": "Same in SQLite", "sql": "SELECT name || ' - ' || city AS label FROM customers LIMIT 1;", "note": "SQLite equivalent of CONCAT", "res": {"c": ["label"], "v": [["Aarav Sharma - Hyderabad"]], "more": 0}}], "n24": [{"name": "Duplicate check", "sql": "SELECT email, COUNT(*) AS n FROM customers\nGROUP BY email HAVING COUNT(*) > 1;", "note": "Grain broken?", "res": {"c": ["email", "n"], "v": [["aarav.sharma@gmail.com", 2]], "more": 0}}, {"name": "NULL profile", "sql": "SELECT COUNT(*) - COUNT(phone) AS missing_phone,\n       COUNT(*) - COUNT(signup_date) AS missing_signup FROM customers;", "note": "", "res": {"c": ["missing_phone", "missing_signup"], "v": [[6, 1]], "more": 0}}, {"name": "Orphan check", "sql": "SELECT COUNT(*) AS orphans FROM orders o\nWHERE NOT EXISTS (SELECT 1 FROM customers c WHERE c.customer_id = o.customer_id);", "note": "FK integrity", "res": {"c": ["orphans"], "v": [[0]], "more": 0}}, {"name": "Row count after join", "sql": "SELECT (SELECT COUNT(*) FROM orders) AS before,\n  (SELECT COUNT(*) FROM orders o JOIN order_items oi USING (order_id)) AS after;", "note": "Fan-out test", "res": {"c": ["before", "after"], "v": [[20, 20]], "more": 0}}, {"name": "Date range", "sql": "SELECT MIN(order_date) AS first, MAX(order_date) AS last FROM orders;", "note": "Expected period?", "res": {"c": ["first", "last"], "v": [["2024-01-05", "2024-06-03"]], "more": 0}}, {"name": "Reconcile totals", "sql": "SELECT SUM(amount) AS orders_total,\n  (SELECT SUM(oi.quantity * p.price) FROM order_items oi JOIN products p USING (product_id)) AS lines_total\nFROM orders;", "note": "Two sources agree", "res": {"c": ["orders_total", "lines_total"], "v": [[5777, 5777]], "more": 0}}, {"name": "Backup first", "sql": "CREATE TABLE orders_backup AS SELECT * FROM orders;\nSELECT COUNT(*) AS backed_up FROM orders_backup;", "note": "Before any fix", "res": {"c": ["backed_up"], "v": [[20]], "more": 0}}], "n25": [{"name": "2nd highest salary", "sql": "SELECT MAX(salary) AS second FROM employees\nWHERE salary < (SELECT MAX(salary) FROM employees);", "note": "", "res": {"c": ["second"], "v": [[210000]], "more": 0}}, {"name": "Nth highest (N = 3)", "sql": "SELECT DISTINCT salary FROM (\n  SELECT salary, DENSE_RANK() OVER (ORDER BY salary DESC) AS r FROM employees)\nWHERE r = 3;", "note": "", "res": {"c": ["salary"], "v": [[185000]], "more": 0}}, {"name": "Find duplicates", "sql": "SELECT name, COUNT(*) AS n FROM customers GROUP BY name HAVING n > 1;", "note": "", "res": {"c": ["name", "n"], "v": [["Aarav Sharma", 2]], "more": 0}}, {"name": "Earns more than manager", "sql": "SELECT e.name FROM employees e\nJOIN employees m ON m.employee_id = e.manager_id\nWHERE e.salary > m.salary;", "note": "", "res": {"c": ["name"], "v": [["Zara Ali"]], "more": 0}}, {"name": "Headcount per dept", "sql": "SELECT department, COUNT(*) AS n FROM employees\nGROUP BY department ORDER BY n DESC LIMIT 3;", "note": "", "res": {"c": ["department", "n"], "v": [["Engineering", 6], ["Sales", 5], ["Analytics", 5]], "more": 0}}, {"name": "Delete duplicates", "sql": "DELETE FROM customers WHERE customer_id NOT IN\n  (SELECT MIN(customer_id) FROM customers GROUP BY email);\nSELECT COUNT(*) AS customers FROM customers;", "note": "20 → 19", "res": {"c": ["customers"], "v": [[19]], "more": 0}}]};
/* add a "Quick examples" section to every topic, just before its key takeaways */
NOTES.forEach(n=>{const items=EXAMPLES[n.id];if(!items)return;
  let at=n.blocks.findIndex(b=>b.t==='keys');if(at<0)at=n.blocks.length;
  n.blocks.splice(at,0,{t:'h',c:'Quick examples — how to use it'},{t:'ex',items});});

/* expose the data (handy for reuse/testing); stop here if there is no page */
if(typeof window!=='undefined') window.SQLZ_NOTES=NOTES;
if(typeof document==='undefined') return;

/* ===================================================================== */
/*                              UI / WIRING                              */
/* ===================================================================== */
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const store={get(k,d){try{const v=localStorage.getItem(k);return v===null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const main=$('.main'), topbar=$('.topbar'), sidebar=$('#sidebar');
if(!main||!topbar||!sidebar){console.warn('SQL Notes: page structure not found');return;}

/* ---------- styles ---------- */
const css=`
/* NOTES · premium handbook — ink hero, level colour system, chapter headers, side rail */
#viewNotes{--lv:#0E9F6E;--ink1:#0A0F24;--ink2:#1B1446;position:relative;z-index:1}
.L-Basics{--lv:#10B981;--lv2:#34D399}.L-Intermediate{--lv:#F59E0B;--lv2:#FBBF24}.L-Advanced{--lv:#EC4899;--lv2:#F472B6}
/* tabs */
.vtabs{display:flex;gap:4px;padding:4px;border:1px solid var(--border);border-radius:13px;background:var(--panel2);flex:none}
.vtab{all:unset;box-sizing:border-box;cursor:pointer;min-height:34px;padding:0 14px;border-radius:9px;font:600 13.5px var(--disp);color:var(--muted);display:inline-flex;align-items:center;gap:7px;transition:background .25s,color .25s,box-shadow .25s}
.vtab:hover{color:var(--text)}.vtab:focus-visible{outline:2px solid var(--cyan3);outline-offset:2px}
.vtab[aria-selected=true]{color:#fff;background:var(--grad);box-shadow:0 8px 20px -10px rgba(70,90,230,.8)}
.vtab svg{width:15px;height:15px}.vt-s{display:none}
@media (max-width:600px){.vtab{padding:0 10px}.vtab .vt-l{display:none}.vtab .vt-s{display:inline}}
body:not([data-view=course]) .main>:not(.topbar):not(.sqlz-view){display:none!important}
.main>.sqlz-view{display:none}
body[data-view=notes] #viewNotes{display:block}
body:not([data-view=course]) #nav,body:not([data-view=notes]) #notesNav{display:none}
body.notes-mode .aurora{opacity:.5}
/* ---- hero ---- */
.nhero{position:relative;overflow:hidden;margin:clamp(12px,2vw,24px);border-radius:28px;color:#EAF0FF;
  background:radial-gradient(60% 80% at 85% 10%,rgba(124,58,237,.55),transparent 60%),radial-gradient(50% 70% at 5% 100%,rgba(18,180,218,.45),transparent 60%),linear-gradient(135deg,var(--ink1),var(--ink2));
  padding:clamp(28px,5vw,64px);box-shadow:0 40px 90px -40px rgba(20,20,80,.6);isolation:isolate}
.nhero::before{content:"";position:absolute;inset:0;z-index:-1;background-image:radial-gradient(rgba(255,255,255,.14) 1px,transparent 1px);background-size:22px 22px;-webkit-mask-image:linear-gradient(120deg,#000,transparent 70%);mask-image:linear-gradient(120deg,#000,transparent 70%)}
.nhero::after{content:"";position:absolute;width:420px;height:420px;right:-120px;bottom:-200px;z-index:-1;border-radius:50%;background:conic-gradient(from 0deg,#12B4DA,#8B5CF6,#EC4899,#12B4DA);filter:blur(80px);opacity:.35;animation:nspin 18s linear infinite}
@keyframes nspin{to{transform:rotate(360deg)}}
.nh-grid{display:grid;grid-template-columns:minmax(0,1.5fr) minmax(0,1fr);gap:clamp(24px,4vw,56px);align-items:center}
.nkick{display:inline-flex;align-items:center;gap:8px;font:600 12.5px var(--sans);padding:6px 12px 6px 8px;border-radius:100px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.16);color:#C9D6FF;backdrop-filter:blur(6px)}
.nkick i{width:22px;height:22px;border-radius:50%;display:grid;place-items:center;background:var(--grad)}.nkick svg{width:12px;height:12px;color:#fff}
.nhero h1{font:700 clamp(40px,6.2vw,78px)/1 var(--disp);letter-spacing:-.035em;margin:18px 0 16px;text-wrap:balance;color:#fff}
.nhero h1 em{font-style:normal;background:linear-gradient(100deg,#5EE7FF,#A78BFA 50%,#F9A8D4);-webkit-background-clip:text;background-clip:text;color:transparent}
.nhero .sub{font-size:clamp(15.5px,1.6vw,18px);color:#B6C2E6;max-width:600px;margin:0}
.nstats{display:flex;flex-wrap:wrap;gap:10px;margin-top:26px}
.nstat{padding:10px 14px;border-radius:14px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.12);min-width:96px}
.nstat b{display:block;font:700 24px/1.1 var(--disp);color:#fff}.nstat span{font-size:12px;color:#9FAEDB}
.norb{justify-self:center;width:min(300px,100%);padding:22px;border-radius:24px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.14);backdrop-filter:blur(10px)}
.ring2{position:relative;width:150px;height:150px;margin:0 auto 14px}
.ring2 svg{width:100%;height:100%;transform:rotate(-90deg)}
.ring2 circle{fill:none;stroke-width:10}.ring2 .bg{stroke:rgba(255,255,255,.12)}.ring2 .fg{stroke:url(#nrg);stroke-linecap:round;transition:stroke-dashoffset 1s var(--ease)}
.ring2 div{position:absolute;inset:0;display:grid;place-content:center;text-align:center}
.ring2 b{font:700 38px/1 var(--disp);color:#fff}.ring2 small{font-size:12px;color:#9FAEDB}
.lvmini{display:grid;gap:9px}
.lvmini button{all:unset;cursor:pointer;display:grid;grid-template-columns:auto 1fr auto;align-items:center;gap:8px;font:500 13px var(--sans);color:#DDE5FF;padding:4px 6px;border-radius:8px}
.lvmini button:hover{background:rgba(255,255,255,.07)}.lvmini button:focus-visible{outline:2px solid #5EE7FF}
.lvmini .bar{grid-column:1/-1;height:5px;border-radius:5px;background:rgba(255,255,255,.1);overflow:hidden}
.lvmini .bar i{display:block;height:100%;width:0;border-radius:5px;background:linear-gradient(90deg,var(--lv),var(--lv2));transition:width .9s var(--ease)}
.lvmini .dot{width:9px;height:9px;border-radius:50%;background:var(--lv);box-shadow:0 0 12px var(--lv)}
.lvmini em{font-style:normal;font:500 12px var(--mono);color:#9FAEDB}
.ntools{display:flex;gap:10px;flex-wrap:wrap;align-items:center;margin-top:30px}
.nsearch{position:relative;flex:1 1 280px;max-width:460px}
.nsearch input{width:100%;height:48px;border-radius:14px;border:1px solid rgba(255,255,255,.18);background:rgba(255,255,255,.08);padding:0 14px 0 42px;font:16px var(--sans);color:#fff}
.nsearch input::placeholder{color:#8F9DC9}
.nsearch input:focus{outline:none;border-color:#5EE7FF;box-shadow:0 0 0 4px rgba(94,231,255,.18)}
.nsearch svg{position:absolute;left:15px;top:16px;width:17px;height:17px;color:#9FAEDB}
.nseg{display:flex;gap:3px;padding:4px;border-radius:14px;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.14);flex-wrap:wrap}
.nseg button{all:unset;cursor:pointer;min-height:38px;padding:0 14px;border-radius:10px;font:600 13px var(--disp);color:#B6C2E6;display:inline-flex;align-items:center;gap:6px}
.nseg button:hover{color:#fff}.nseg button:focus-visible{outline:2px solid #5EE7FF}
.nseg button.on{background:#fff;color:var(--ink1)}
.nseg .dot{width:7px;height:7px;border-radius:50%;background:var(--lv)}
.nprog{display:none}
@media (max-width:900px){.nh-grid{grid-template-columns:1fr}.norb{justify-self:stretch;width:auto;display:grid;grid-template-columns:120px 1fr;gap:18px;align-items:center}.ring2{width:120px;height:120px;margin:0}.ring2 b{font-size:30px}}
@media (max-width:460px){.norb{grid-template-columns:1fr}.ring2{margin:0 auto}}
/* ---- map ---- */
.nwrap{padding:0 clamp(18px,5vw,72px)}
.mapbox{margin:8px 0 10px}
/* ---- level banners ---- */
.lvlhead{position:relative;overflow:hidden;margin:clamp(48px,7vw,84px) 0 0;padding:clamp(24px,4vw,40px);border-radius:24px;border:1px solid color-mix(in srgb,var(--lv) 30%,transparent);
  background:radial-gradient(70% 120% at 100% 0%,color-mix(in srgb,var(--lv) 22%,transparent),transparent 60%),var(--panel);box-shadow:var(--shadow-s);display:grid;grid-template-columns:auto 1fr;gap:6px 22px;align-items:center}
.lvlhead .big{grid-row:span 2;width:clamp(64px,8vw,92px);aspect-ratio:1;border-radius:22px;display:grid;place-items:center;font:700 clamp(26px,3.4vw,38px) var(--disp);color:#fff;background:linear-gradient(140deg,var(--lv),var(--lv2));box-shadow:0 18px 40px -16px var(--lv)}
.lvlhead h2{font:700 clamp(28px,4vw,44px)/1 var(--disp);margin:0;letter-spacing:-.025em}
.lvlhead p{margin:0;color:var(--muted);font-size:15px}
.lvlhead .chips{grid-column:1/-1;display:flex;flex-wrap:wrap;gap:8px;margin-top:16px}
.lvlhead .chips a{font:500 13px var(--sans);text-decoration:none;color:var(--body);padding:6px 12px;border-radius:100px;border:1px solid var(--border);background:var(--panel2);transition:.2s}
.lvlhead .chips a:hover{border-color:var(--lv);color:var(--text);transform:translateY(-1px)}
.lvlhead .chips a b{font:600 11px var(--mono);color:var(--lv);margin-right:6px}
@media (max-width:600px){.lvlhead{grid-template-columns:1fr}.lvlhead .big{grid-row:auto}}
/* ---- topic ---- */
.nsec{display:grid;grid-template-columns:minmax(0,1fr) 260px;gap:40px;padding:clamp(44px,6vw,72px) 0 0;scroll-margin-top:70px}
.nsec>.nmain{min-width:0}
.nhead{position:relative;padding:8px 0 24px;border-bottom:1px solid var(--border);margin-bottom:8px}
.nnum{position:absolute;right:0;top:-18px;font:800 clamp(80px,12vw,150px)/1 var(--disp);letter-spacing:-.05em;color:transparent;-webkit-text-stroke:1.5px color-mix(in srgb,var(--lv) 45%,transparent);pointer-events:none;user-select:none;opacity:.7}
.nmeta{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-bottom:14px;position:relative}
.lvltag{display:inline-flex;align-items:center;gap:6px;font:600 12px var(--sans);padding:4px 11px;border-radius:100px;color:#fff;background:linear-gradient(120deg,var(--lv),var(--lv2))}
.mtag{font:500 12px var(--mono);color:var(--muted);padding:4px 10px;border-radius:100px;border:1px solid var(--border);background:var(--panel)}
.nhead h2{font:700 clamp(30px,4.4vw,50px)/1.04 var(--disp);letter-spacing:-.03em;margin:0 0 12px;max-width:16ch;position:relative;text-wrap:balance}
.nhead p{color:var(--muted);font-size:clamp(16px,1.6vw,18px);max-width:62ch;margin:0;position:relative}
.jump{display:none;gap:8px;overflow-x:auto;padding:14px 0 2px;scrollbar-width:none}
.jump a{flex:none;font:500 13px var(--sans);color:var(--cyan2);text-decoration:none;padding:6px 12px;border-radius:100px;background:rgba(18,180,218,.08);border:1px solid var(--border)}
/* rail */
.nrail{position:sticky;top:84px;align-self:start;display:flex;flex-direction:column;gap:12px}
.rcard{border:1px solid var(--border);border-radius:18px;background:var(--glass);backdrop-filter:blur(12px);padding:16px;box-shadow:var(--shadow-s)}
.rcard h5{margin:0 0 10px;font:600 11.5px var(--sans);letter-spacing:.06em;text-transform:uppercase;color:var(--muted2)}
.otp{display:flex;flex-direction:column;gap:2px;border-left:2px solid var(--border);margin-left:2px}
.otp a{font-size:13.5px;line-height:1.35;color:var(--muted);text-decoration:none;padding:6px 10px;margin-left:-2px;border-left:2px solid transparent;transition:.2s}
.otp a:hover{color:var(--text)}
.otp a.on{color:var(--text);font-weight:600;border-left-color:var(--lv)}
.rcard .donebtn{width:100%;justify-content:center}
.rnav{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.rnav a{font:500 12.5px var(--sans);text-decoration:none;color:var(--muted);padding:9px 10px;border-radius:12px;border:1px solid var(--border);background:var(--panel);text-align:center;transition:.2s}
.rnav a:hover{color:var(--cyan);border-color:var(--cyan)}
@media (max-width:1200px){.nsec{grid-template-columns:1fr}.nrail{display:none}.jump{display:flex}}
/* body typography */
.nb{max-width:none}
.nb>p{font-size:16.5px;line-height:1.75;max-width:70ch}
.nb>ul,.nb>ol,.keys ul{color:var(--body);max-width:72ch;padding-left:0;margin:16px 0;list-style:none;counter-reset:ol}
.nb>ul>li,.nb>ol>li,.keys ul>li{position:relative;padding-left:28px;margin:10px 0;line-height:1.65}
.nb>ul>li::before{content:"";position:absolute;left:6px;top:.62em;width:8px;height:8px;border-radius:3px;background:linear-gradient(140deg,var(--lv),var(--lv2));transform:rotate(45deg)}
.nb>ol>li{counter-increment:ol}
.nb>ol>li::before{content:counter(ol);position:absolute;left:0;top:.15em;width:20px;height:20px;border-radius:7px;display:grid;place-items:center;font:700 11px var(--mono);color:#fff;background:linear-gradient(140deg,var(--lv),var(--lv2))}
.nb li strong,.nb p strong{color:var(--text)}
.nb .subh{font:700 clamp(21px,2.4vw,25px) var(--disp);letter-spacing:-.015em;margin:46px 0 4px;display:flex;align-items:baseline;gap:12px;scroll-margin-top:84px}
.nb .subh::before{display:none}
.nb .subh small{font:600 12px var(--mono);color:var(--lv);padding:3px 8px;border-radius:7px;background:color-mix(in srgb,var(--lv) 12%,transparent);flex:none}
code.ni{font:.86em var(--mono);background:rgba(18,120,150,.09);border:1px solid var(--border);padding:1px 6px;border-radius:6px;color:var(--cyan2);overflow-wrap:anywhere}
/* tables */
.nb .kv{border-radius:16px;box-shadow:var(--shadow-s);overflow-x:auto;margin:22px 0}
.nb .kv .grid{font:14px var(--sans)}
.nb .kv .grid th{background:color-mix(in srgb,var(--lv) 10%,var(--panel));color:var(--text);font:600 12.5px var(--sans);letter-spacing:.02em;border-bottom:1px solid color-mix(in srgb,var(--lv) 30%,transparent);padding:12px 14px}
.nb .kv .grid td{white-space:normal;min-width:120px;padding:11px 14px;vertical-align:top;line-height:1.5}
.nb .kv .grid td:first-child{font:600 13px var(--mono);color:var(--k);min-width:110px}
.nb .kv .grid tbody tr:nth-child(even) td{background:var(--panel2)}
.nb .kv .grid tbody tr:hover td{background:color-mix(in srgb,var(--lv) 7%,var(--panel))}
/* callouts */
.nb .note{border-radius:16px;padding:16px 18px;gap:14px;align-items:flex-start}
.nb .note .ic{width:30px;height:30px;border-radius:10px;display:grid;place-items:center;background:rgba(217,138,20,.16);font-size:0;padding:0}
.nb .note .ic::before{content:"!";font:800 15px var(--disp);color:var(--amber)}
.nb .note.tip .ic{background:rgba(14,159,110,.16)}.nb .note.tip .ic::before{content:"✦";color:var(--green);font-size:14px}
.keys{position:relative;overflow:hidden;margin:34px 0 6px;padding:22px 24px;border-radius:20px;color:#DDE5FF;background:radial-gradient(80% 120% at 100% 0%,color-mix(in srgb,var(--lv) 40%,transparent),transparent 60%),linear-gradient(135deg,var(--ink1),var(--ink2))}
.keys h4{margin:0 0 6px;font:700 16px var(--disp);color:#fff;display:flex;align-items:center;gap:10px}
.keys h4 i{width:26px;height:26px;border-radius:8px;display:grid;place-items:center;background:linear-gradient(140deg,var(--lv),var(--lv2));font-style:normal;font-size:13px}
.nb .keys ul{margin:0!important}
.nb .keys li{color:#DDE5FF}.nb .keys li strong{color:#fff}
.keys ul>li::before{content:"✓";position:absolute;transform:none;width:18px;height:18px;left:0;top:.2em;border-radius:6px;display:grid;place-items:center;font:700 11px var(--sans);color:#fff;background:rgba(255,255,255,.14)}
.nb .keys code.ni{background:rgba(255,255,255,.1);color:#9EEBFF;border-color:rgba(255,255,255,.15)}
.nb .code{border-radius:18px}
.done-row{padding-top:28px;margin-top:34px;border-top:1px dashed var(--border2)}
/* ---- trees ---- */
.treebox{margin:24px 0;border:1px solid var(--border);border-radius:20px;background:var(--panel);box-shadow:var(--shadow);overflow:hidden}
.treebox figcaption{display:flex;align-items:center;gap:12px;flex-wrap:wrap;padding:12px 16px;border-bottom:1px solid var(--border);background:linear-gradient(90deg,color-mix(in srgb,var(--lv) 9%,transparent),transparent)}
.treebox figcaption b{font:700 15px var(--disp)}
.treebox figcaption small{font:500 11.5px var(--mono);color:var(--muted2)}
.tico{width:30px;height:30px;border-radius:9px;display:grid;place-items:center;color:#fff;background:linear-gradient(140deg,var(--lv),var(--lv2));flex:none}
.tico svg{width:16px;height:16px}
.tbtns{margin-left:auto;display:flex;gap:6px}
.tbtn{all:unset;cursor:pointer;font:500 12px var(--sans);color:var(--muted);border:1px solid var(--border);background:var(--panel);border-radius:9px;padding:6px 11px}
.tbtn:hover{color:var(--cyan);border-color:var(--cyan)}.tbtn:focus-visible{outline:2px solid var(--cyan3)}
.tscrollx{overflow-x:auto;padding:18px 18px 20px;background-image:radial-gradient(var(--border) 1px,transparent 1px);background-size:18px 18px}
.tree,.tree ul{list-style:none;margin:0;padding:0}
.tree ul{padding-left:24px}
.tree li{position:relative;padding:6px 0 0 22px;margin:0!important}
.tree li::before{content:"";position:absolute;left:0;top:0;bottom:0;border-left:2px solid color-mix(in srgb,var(--bc,var(--muted2)) 45%,transparent)}
.tree li:last-child::before{bottom:auto;height:24px;border-bottom-left-radius:10px}
.tree li::after{content:"";position:absolute;left:0;top:24px;width:18px;border-top:2px solid color-mix(in srgb,var(--bc,var(--muted2)) 45%,transparent)}
.tree li:last-child::after{display:none}
.tree li:last-child::before{width:18px;border-bottom:2px solid color-mix(in srgb,var(--bc,var(--muted2)) 45%,transparent)}
.tree>li{padding-left:0}.tree>li::before,.tree>li::after{display:none}
.tree>li+li{margin-top:14px!important}
.tree summary{list-style:none;cursor:pointer;display:flex;align-items:flex-start;gap:6px;border-radius:12px}
.tree summary::-webkit-details-marker{display:none}
.tree summary:focus-visible{outline:2px solid var(--cyan3);outline-offset:2px}
.tcar{flex:none;width:20px;height:20px;margin-top:7px;border-radius:6px;display:grid;place-items:center;background:color-mix(in srgb,var(--bc,var(--cyan)) 16%,var(--panel));transition:transform .3s var(--ease)}
.tcar::before{content:"";border:4px solid transparent;border-left:5px solid var(--bc,var(--cyan2));margin-left:4px}
details[open]>summary>.tcar{transform:rotate(90deg)}
.tleaf{display:flex;padding-left:26px}
.tchip{display:inline-flex;flex-wrap:wrap;align-items:baseline;gap:3px 10px;padding:7px 13px;border-radius:12px;border:1px solid var(--border);background:var(--panel);max-width:100%;box-shadow:0 4px 14px -10px rgba(30,52,110,.35);transition:border-color .2s,transform .2s,box-shadow .2s}
.tree summary:hover .tchip,.tleaf .tchip:hover{border-color:var(--bc,var(--cyan));transform:translateX(3px);box-shadow:0 10px 24px -14px var(--bc,rgba(30,52,110,.5))}
.tl{font:600 14px var(--disp);color:var(--text)}
.tl.mono{font:700 13px var(--mono);color:var(--bc,var(--k))}
.tl a{color:inherit;text-decoration:none}.tl a:hover{text-decoration:underline}
.tdsc{font-size:13px;color:var(--muted);line-height:1.45}
.td0>details>summary .tchip,.td0>.tleaf .tchip{background:linear-gradient(120deg,var(--ink1),var(--ink2));border-color:transparent;box-shadow:0 14px 30px -14px rgba(20,20,80,.7)}
.td0>details>summary .tl,.td0>details>summary .tl.mono,.td0>.tleaf .tl,.td0>.tleaf .tl.mono{color:#fff}
.td0>details>summary .tdsc,.td0>.tleaf .tdsc{color:#AEBBE3}
.td0>details>summary .tcar{background:var(--ink2)}.td0>details>summary .tcar::before{border-left-color:#fff}
.td1>details>summary .tchip,.td1>.tleaf .tchip{background:color-mix(in srgb,var(--bc) 13%,var(--panel));border-color:color-mix(in srgb,var(--bc) 40%,transparent)}
.td1>details>summary .tl,.td1>.tleaf .tl{color:var(--text)}
.td1>details>summary .tl.mono,.td1>.tleaf .tl.mono{color:var(--bc)}
.td3 .tchip{background:transparent;border-color:transparent;box-shadow:none;padding:4px 8px}
.tree details>ul{animation:tgrow .35s var(--ease)}
@keyframes tgrow{from{opacity:0;transform:translateY(-5px)}to{opacity:1;transform:none}}
@media (max-width:600px){.tree ul{padding-left:10px}.tree li{padding-left:16px}.tree li::after,.tree li:last-child::before{width:13px}.tleaf{padding-left:0}.tdsc{font-size:12.5px}.tbtns{margin-left:0}.tscrollx{padding:14px 12px}}

/* ---- horizontal trees ---- */
.treebox .hwrap{display:none}.treebox.hzmode .hwrap{display:block}.treebox.hzmode .vwrap{display:none}
.tmode{display:inline-flex;padding:3px;border-radius:10px;border:1px solid var(--border);background:var(--panel2);gap:2px}
.tm{all:unset;cursor:pointer;display:inline-flex;align-items:center;gap:5px;font:600 12px var(--sans);color:var(--muted);padding:4px 9px;border-radius:7px}
.tm:hover{color:var(--text)}.tm:focus-visible{outline:2px solid var(--cyan3)}
.tm[aria-pressed=true]{background:var(--panel);color:var(--text);box-shadow:0 2px 8px -4px rgba(30,52,110,.4)}
.hz,.hz ul{list-style:none;margin:0;padding:0}
.hz{display:inline-flex;flex-direction:column;min-width:max-content;padding:6px 4px}
.hz li{display:flex;align-items:center;position:relative;padding:4px 0 4px 22px}
.hz>li{padding-left:0}
.hz ul{display:flex;flex-direction:column;justify-content:center;position:relative;padding-left:22px}
.hz ul::before{content:"";position:absolute;left:0;top:50%;width:22px;border-top:2px solid color-mix(in srgb,var(--bc,var(--muted2)) 50%,transparent)}
.hz li li::before{content:"";position:absolute;left:0;top:0;bottom:0;border-left:2px solid color-mix(in srgb,var(--bc,var(--muted2)) 50%,transparent)}
.hz li li:first-child::before{top:50%;border-top-left-radius:10px}
.hz li li:last-child::before{bottom:50%}
.hz li li:only-child::before{display:none}
.hz li li::after{content:"";position:absolute;left:0;top:50%;width:22px;border-top:2px solid color-mix(in srgb,var(--bc,var(--muted2)) 50%,transparent)}
.hz li.closed>ul{display:none}
.hn{position:relative;display:flex;flex-direction:column;gap:2px;max-width:196px;min-width:80px;padding:7px 11px;border-radius:12px;border:1px solid var(--border);background:var(--panel);box-shadow:0 6px 16px -12px rgba(30,52,110,.45);transition:border-color .2s,box-shadow .2s,transform .2s}
.hn.hk{cursor:pointer;padding-right:40px}
.hn:hover{border-color:var(--bc,var(--cyan));box-shadow:0 12px 26px -14px var(--bc,rgba(30,52,110,.5));transform:translateY(-1px)}
.hn .tl{line-height:1.25}.hn .tdsc{font-size:12px;line-height:1.35}
.hx{all:unset;position:absolute;right:7px;top:50%;transform:translateY(-50%);min-width:24px;height:22px;padding:0 4px;border-radius:7px;display:grid;place-items:center;font:700 11px var(--mono);color:var(--bc,var(--cyan2));background:color-mix(in srgb,var(--bc,var(--cyan)) 14%,var(--panel));box-sizing:border-box}
.hx:focus-visible{outline:2px solid var(--cyan3)}
.hx .hxc{display:none}.closed>.hn .hx .hxo{display:none}.closed>.hn .hx .hxc{display:inline}
.hz .td0>.hn{background:linear-gradient(120deg,var(--ink1),var(--ink2));border-color:transparent;box-shadow:0 14px 30px -14px rgba(20,20,80,.7)}
.hz .td0>.hn .tl,.hz .td0>.hn .tl.mono{color:#fff}.hz .td0>.hn .tdsc{color:#AEBBE3}.hz .td0>.hn .hx{color:#fff;background:rgba(255,255,255,.14)}
.hz .td1>.hn{background:color-mix(in srgb,var(--bc) 13%,var(--panel));border-color:color-mix(in srgb,var(--bc) 40%,transparent)}
.hz .td1>.hn .tl.mono{color:var(--bc)}
.hz .td3>.hn{box-shadow:none;background:color-mix(in srgb,var(--panel) 70%,transparent)}
.hz li.closed>.hn{border-style:dashed}
/* ---- quick examples ---- */
.exgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,330px),1fr));gap:14px;margin:18px 0 8px}
.excard{display:flex;flex-direction:column;border:1px solid var(--border);border-radius:18px;background:var(--panel);box-shadow:var(--shadow-s);overflow:hidden;transition:transform .25s var(--ease),border-color .25s,box-shadow .25s}
.excard:hover{transform:translateY(-3px);border-color:color-mix(in srgb,var(--lv) 45%,transparent);box-shadow:var(--shadow)}
.excard header{display:flex;align-items:center;gap:8px;padding:12px 14px 0}
.exn{font:700 14px var(--mono);color:var(--text)}
.exd{margin-left:auto;font:600 10.5px var(--sans);padding:3px 8px;border-radius:100px;color:var(--violet);background:rgba(124,58,237,.1);white-space:nowrap}
.exd.lite{color:var(--lv);background:color-mix(in srgb,var(--lv) 12%,transparent)}
.exnote{margin:4px 14px 0!important;font-size:13px!important;color:var(--muted)!important;line-height:1.4}
.excard pre{margin:10px 10px 0;padding:10px 12px;border-radius:12px;background:var(--codebg);border:1px solid var(--border);font:12.5px/1.6 var(--mono);color:var(--codetext);white-space:pre-wrap;overflow-wrap:anywhere}
.exres{margin:10px 10px 0;padding:8px 10px 10px;border-radius:12px;background:color-mix(in srgb,var(--lv) 6%,var(--panel2));border:1px dashed color-mix(in srgb,var(--lv) 35%,transparent);flex:1}
.exlab{display:block;font:600 10.5px var(--sans);letter-spacing:.06em;text-transform:uppercase;color:var(--muted2);margin-bottom:5px}
.exone{display:flex;align-items:baseline;gap:8px;font:13px var(--mono);color:var(--muted)}
.exone b{font:700 18px var(--mono);color:var(--amber)}
.exg{font-size:12px}.exg th{padding:5px 8px;background:transparent;font-size:11.5px}.exg td{padding:5px 8px}
.exmore{font:12px var(--mono);color:var(--muted2);padding:4px 8px 0}
.exerr{font:12.5px/1.5 var(--mono);color:var(--pink)}.exerr b{font-family:var(--sans);margin-right:6px}
.exact{display:flex;gap:6px;justify-content:flex-end;padding:10px}
/* misc */
.nempty{display:none;padding:50px 0;color:var(--muted);text-align:center}
.nfoot{margin:80px 0 90px;padding:40px 24px;text-align:center;border-radius:24px;color:#C9D6FF;background:linear-gradient(135deg,var(--ink1),var(--ink2))}
.nfoot b{display:block;font:700 26px var(--disp);color:#fff;margin-bottom:6px}
.nfoot .btn{margin-top:18px}
`;
document.head.insertAdjacentHTML('beforeend',`<style id="sqlNotesCss">${css}</style>`);

/* ---------- tiny SQL highlighter (same colours as the page) ---------- */
const KW=new Set('SELECT FROM WHERE AND OR NOT NULL IS IN LIKE BETWEEN AS ORDER BY GROUP HAVING LIMIT OFFSET TOP DISTINCT INNER LEFT RIGHT FULL OUTER CROSS JOIN ON USING NATURAL UNION ALL INTERSECT EXCEPT INSERT INTO VALUES UPDATE SET DELETE CREATE TABLE VIEW INDEX ALTER ADD DROP COLUMN PRIMARY KEY FOREIGN REFERENCES UNIQUE DEFAULT CHECK CASE WHEN THEN ELSE END WITH RECURSIVE OVER PARTITION ASC DESC EXISTS INTERVAL CAST ROWS RANGE GROUPS UNBOUNDED PRECEDING FOLLOWING CURRENT ROW INTEGER INT REAL TEXT DATE IF RETURNING FILTER WINDOW NULLS FIRST LAST CONFLICT DO EXPLAIN QUERY PLAN ANALYZE BEGIN TRANSACTION COMMIT ROLLBACK SAVEPOINT TO TEMP TRIGGER AFTER BEFORE OF EACH CASCADE PRAGMA QUALIFY FETCH NEXT ONLY ROLLUP CUBE GROUPING SETS MATERIALIZED REFRESH FUNCTION PROCEDURE CALL RETURNS LANGUAGE GRANT REVOKE ANY MERGE'.split(' '));
const hl=code=>{let o='',i=0;const n=code.length;
  while(i<n){const ch=code[i];
    if(ch==='-'&&code[i+1]==='-'){let j=i;while(j<n&&code[j]!=='\n')j++;o+=`<span class="tc">${esc(code.slice(i,j))}</span>`;i=j;continue;}
    if(ch==="'"){let j=i+1;while(j<n&&code[j]!=="'")j++;j=Math.min(n,j+1);o+=`<span class="ts">${esc(code.slice(i,j))}</span>`;i=j;continue;}
    if(/[0-9]/.test(ch)&&!/[A-Za-z_]/.test(code[i-1]||'')){let j=i;while(j<n&&/[0-9.]/.test(code[j]))j++;o+=`<span class="tn">${esc(code.slice(i,j))}</span>`;i=j;continue;}
    if(/[A-Za-z_]/.test(ch)){let j=i;while(j<n&&/[A-Za-z0-9_]/.test(code[j]))j++;const w=code.slice(i,j);let k=j;while(code[k]===' ')k++;
      o+=KW.has(w.toUpperCase())&&code[k]!=='('?`<span class="tk">${esc(w)}</span>`:code[k]==='('?`<span class="tf">${esc(w)}</span>`:esc(w);i=j;continue;}
    if(/[-+*/%=<>!|]/.test(ch)){let j=i;while(j<n&&/[-+*/%=<>!|]/.test(code[j]))j++;o+=`<span class="to">${esc(code.slice(i,j))}</span>`;i=j;continue;}
    o+=esc(ch);i++;}
  return o;};

/* ---------- result grid ---------- */
const fmt=v=>typeof v==='number'&&!Number.isInteger(v)?String(+v.toFixed(4)):String(v);
const grid=(cols,rows)=>{const isNum=cols.map((_,ci)=>rows.length>0&&rows.every(r=>r[ci]===null||typeof r[ci]==='number'));
  return `<table class="grid"><thead><tr>${cols.map((h,ci)=>`<th class="${isNum[ci]?'num':''}">${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.slice(0,500).map((r,ri)=>`<tr style="--i:${Math.min(ri,30)}">${r.map((v,ci)=>`<td class="${isNum[ci]?'num':''}">${v===null?'<span class="nullv">NULL</span>':esc(fmt(v))}</td>`).join('')}</tr>`).join('')}</tbody></table>`;};

/* ---------- engine (re-uses the page's sql.js once it has loaded) ---------- */
let ENG=null;
function engine(){
  if(ENG) return ENG;
  ENG=new Promise((res,rej)=>{let tries=0;
    const go=()=>{ if(typeof window.initSqlJs==='function'&&typeof window.seedSQL==='function'){
        window.initSqlJs().then(SQL=>{const d=new SQL.Database();d.run(window.seedSQL());const seed=d.export();d.close();res({SQL,seed});}).catch(rej);
      } else if(typeof seedSQL==='function'&&typeof initSqlJs==='function'){ // global lexical names
        initSqlJs().then(SQL=>{const d=new SQL.Database();d.run(seedSQL());const seed=d.export();d.close();res({SQL,seed});}).catch(rej);
      } else if(++tries>80){rej(new Error('engine unavailable'));}
      else setTimeout(go,250);};
    go();});
  ENG.catch(()=>{ENG=null;});
  return ENG;
}

/* ---------- code blocks ---------- */
const NCODE={};let codeN=0;
const ICO={copy:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',
  play:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 4.5v15l13-7.5z"/></svg>',
  out:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 4h6v6"/><path d="M20 4l-9 9"/><path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg>',
  tree:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="9" y="2" width="6" height="5" rx="1"/><rect x="2" y="17" width="6" height="5" rx="1"/><rect x="16" y="17" width="6" height="5" rx="1"/><path d="M12 7v5M5 17v-5h14v5"/></svg>',
  hz:'<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="2" y="9" width="5" height="6" rx="1"/><rect x="17" y="3" width="5" height="5" rx="1"/><rect x="17" y="16" width="5" height="5" rx="1"/><path d="M7 12h5M12 5.5v13M12 5.5h5M12 18.5h5"/></svg>',
  vt:'<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="3" y="2" width="7" height="5" rx="1"/><rect x="10" y="10" width="11" height="4" rx="1"/><rect x="10" y="17" width="11" height="4" rx="1"/><path d="M6 7v12h4M6 12h4"/></svg>',
  tick:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
  book:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5"/><path d="M8 7h7M8 11h7"/></svg>',
  cap:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c3 2 9 2 12 0v-5"/></svg>'};
function codeHTML(b){
  const id='nc'+(codeN++);NCODE[id]=b.c;
  return `<div class="code" data-nid="${id}"><div class="cbar"><span class="dots"><i></i><i></i><i></i></span><span class="lang">${esc(b.run?'SQLite · runs on sample data':b.lang)}</span><span class="acts">
    <button class="cb" data-nact="copy" aria-label="Copy query">${ICO.copy}<span class="tx">Copy</span></button>
    ${b.run?`<button class="cb" data-nact="pg" aria-label="Open in playground">${ICO.out}<span class="tx">Playground</span></button><button class="cb run" data-nact="run" aria-label="Run query">${ICO.play}<span class="tx">Run</span></button>`:''}
  </span></div><pre><code>${hl(b.c)}</code></pre>${b.run?'<div class="res"><div><div class="resin"></div></div></div>':''}</div>`;
}
const cap=(l,r)=>`<div class="rcap">${l}<span class="src">${esc(r)}</span></div>`;
async function runBlock(box){
  const id=box.dataset.nid,inner=box.querySelector('.resin'),res=box.querySelector('.res');
  inner.innerHTML=`<div class="rmsg">Running…</div>`;res.classList.add('show');
  let html;
  try{
    const {SQL,seed}=await engine();const db=new SQL.Database(seed);const t0=performance.now();
    try{const r=db.exec(NCODE[id]);const ms=(performance.now()-t0).toFixed(1);
      html=!r.length?cap('<b>✓</b> Statement executed',`live · ${ms} ms`)+`<div class="rmsg">Done — no rows returned.</div>`
        :r.map((s,i)=>`<div class="rset">${cap(`<b>✓</b> ${r.length>1?`Result ${i+1} · `:''}${s.values.length} row${s.values.length===1?'':'s'}`,`live · ${ms} ms`)}${s.values.length?`<div class="tscroll">${grid(s.columns,s.values)}</div>`:'<div class="rmsg">0 rows match.</div>'}</div>`).join('');
    }catch(e){html=cap('<span style="color:var(--pink)">✕ Error</span>','live')+`<div class="rerr">${esc(e.message||e)}</div>`;}
    finally{db.close();}
  }catch(e){html=`<div class="rmsg">The in-browser SQLite engine isn't available in this view. Copy the query and run it in any SQLite tool.</div>`;}
  inner.innerHTML=html;res.classList.remove('show');void res.offsetWidth;res.classList.add('show');
  const t=box.querySelector('[data-nact=run] .tx');if(t)t.textContent='Re-run';
}
function copy(txt){
  const fb=()=>{const ta=document.createElement('textarea');ta.value=txt;ta.style.cssText='position:fixed;opacity:0';document.body.appendChild(ta);ta.select();let ok=false;try{ok=document.execCommand('copy')}catch(e){}ta.remove();return ok;};
  return navigator.clipboard&&navigator.clipboard.writeText?navigator.clipboard.writeText(txt).then(()=>true).catch(fb):Promise.resolve(fb());
}
function say(msg){const t=$('#toast');if(!t)return;t.textContent=msg;t.classList.add('show');clearTimeout(say.t);say.t=setTimeout(()=>t.classList.remove('show'),1800);}


/* ---------- tree diagrams ---------- */
function parseTree(txt){
  const root={kids:[]},stack=[{node:root,d:-1}];
  txt.split('\n').forEach(line=>{if(!line.trim())return;
    const d=Math.floor((line.length-line.replace(/^ +/,'').length)/2);
    const [label,...rest]=line.trim().split(' :: ');
    const node={label,desc:rest.join(' :: '),kids:[]};
    while(stack.length&&stack[stack.length-1].d>=d)stack.pop();
    stack[stack.length-1].node.kids.push(node);stack.push({node,d});});
  return root.kids;
}
const isCode=l=>/^[A-Z][A-Z0-9_ ()\/,.*|=<>!+%'·-]*$/.test(l)&&/[A-Z]{2}/.test(l)||/^[%_]$/.test(l);
function treeNodes(nodes,depth,open){
  const PAL=['#0EA5C6','#7C3AED','#D97706','#059669','#DB2777','#2563EB'];
  return nodes.map((n,i)=>{
    const st=depth===1?` style="--bc:${n.color||PAL[i%PAL.length]}"`:'';
    const chip=`<span class="tchip"><span class="tl${isCode(n.label)?' mono':''}">${n.href?`<a href="${n.href}">${esc(n.label)}</a>`:esc(n.label)}</span>${n.desc?`<span class="tdsc">${esc(n.desc)}</span>`:''}</span>`;
    return n.kids.length
      ?`<li class="td${Math.min(depth,3)}"${st}><details${depth<open?' open':''}><summary><span class="tcar" aria-hidden="true"></span>${chip}</summary><ul>${treeNodes(n.kids,depth+1,open)}</ul></details></li>`
      :`<li class="td${Math.min(depth,3)} leaf"${st}><div class="tleaf">${chip}</div></li>`;
  }).join('');
}
const countNodes=ns=>ns.reduce((a,n)=>a+1+countNodes(n.kids),0);
function hzNodes(nodes,depth,open){
  const PAL=['#0EA5C6','#7C3AED','#D97706','#059669','#DB2777','#2563EB'];
  return nodes.map((n,i)=>{
    const st=depth===1?` style="--bc:${n.color||PAL[i%PAL.length]}"`:'';
    const kids=n.kids.length;
    const lab=n.href?`<a href="${n.href}">${esc(n.label)}</a>`:esc(n.label);
    const node=`<div class="hn${kids?' hk':''}"><span class="tl${isCode(n.label)?' mono':''}">${lab}</span>${n.desc?`<span class="tdsc">${esc(n.desc)}</span>`:''}${kids?`<button class="hx" aria-expanded="${depth<open}" aria-label="Show or hide ${kids} items"><span class="hxo">−</span><span class="hxc">+${kids}</span></button>`:''}</div>`;
    return `<li class="td${Math.min(depth,3)}${kids&&depth>=open?' closed':''}"${st}>${node}${kids?`<ul>${hzNodes(n.kids,depth+1,open)}</ul>`:''}</li>`;
  }).join('');
}
let TREEMODE=store.get('sqlz-tree',innerWidth>=760?'h':'v');
function treeBox(title,nodes,open,extra){
  return `<figure class="treebox${TREEMODE==='h'?' hzmode':''}${extra?' '+extra:''}"><figcaption><span class="tico">${ICO.tree}</span><b>${esc(title)}</b><small>${countNodes(nodes)} nodes</small>
    <span class="tbtns"><span class="tmode" role="group" aria-label="Tree layout"><button class="tm" data-tm="h" aria-pressed="${TREEMODE==='h'}">${ICO.hz} Horizontal</button><button class="tm" data-tm="v" aria-pressed="${TREEMODE==='v'}">${ICO.vt} Vertical</button></span><button class="tbtn" data-tx="open">Expand all</button><button class="tbtn" data-tx="close">Collapse</button></span></figcaption>
    <div class="tscrollx vwrap"><ul class="tree">${treeNodes(nodes,0,open)}</ul></div>
    <div class="tscrollx hwrap"><ul class="hz">${hzNodes(nodes,0,open)}</ul></div></figure>`;
}
function exGrid(items){
  return `<div class="exgrid">${items.map((x,i)=>{
    const r=x.res;let out;
    if(r.err) out=`<div class="exerr"><b>Error</b> ${esc(r.err)}</div>`;
    else if(r.v.length===1&&r.v[0].length===1) out=`<div class="exone"><span>${r.c[0]==='result'?'':esc(r.c[0])+' ='}</span><b>${r.v[0][0]===null?'NULL':esc(fmt(r.v[0][0]))}</b></div>`;
    else out=`<div class="tscroll"><table class="grid exg"><thead><tr>${r.c.map(c=>`<th>${esc(c)}</th>`).join('')}</tr></thead><tbody>${r.v.map(row=>`<tr>${row.map(v=>`<td>${v===null?'<span class="nullv">NULL</span>':esc(fmt(v))}</td>`).join('')}</tr>`).join('')}</tbody></table>${r.more?`<div class="exmore">+ ${r.more} more row${r.more>1?'s':''}</div>`:''}</div>`;
    const id='ex'+(codeN++);NCODE[id]=x.sql;
    return `<article class="excard" data-nid="${id}"><header><span class="exn">${esc(x.name)}</span>${x.dialect?`<span class="exd">${esc(x.dialect)}</span>`:'<span class="exd lite">SQLite</span>'}</header>
      ${x.note?`<p class="exnote">${esc(x.note)}</p>`:''}<pre><code>${hl(x.sql)}</code></pre>
      <div class="exres"><span class="exlab">${r.err?'Output':x.dialect?'Expected':'Result'}</span>${out}</div>
      <div class="exact"><button class="cb" data-nact="copy" aria-label="Copy example">${ICO.copy}<span class="tx">Copy</span></button>${x.dialect?'':`<button class="cb" data-nact="pg" aria-label="Try in playground">${ICO.out}<span class="tx">Try it</span></button>`}</div></article>`;}).join('')}</div>`;
}

/* ---------- render blocks ---------- */
const plain=s=>String(s).replace(/<[^>]+>/g,'');
function blockHTML(b,n,ctx){
  switch(b.t){
    case 'p': return `<p>${b.c}</p>`;
    case 'h': {ctx.k++;return `<h3 class="subh" id="${n.id}-s${ctx.k}"><small>${n.id.slice(1)}.${ctx.k}</small><span>${b.c}</span></h3>`;}
    case 'ul': return `<ul>${b.items.map(x=>`<li>${x}</li>`).join('')}</ul>`;
    case 'ol': return `<ol>${b.items.map(x=>`<li>${x}</li>`).join('')}</ol>`;
    case 'note': return `<div class="note ${b.tip?'tip':''}"><span class="ic">${b.tip?'TIP':'NOTE'}</span><p>${b.c}</p></div>`;
    case 'keys': return `<div class="keys"><h4><i>★</i>Key takeaways</h4><ul>${b.items.map(x=>`<li>${x}</li>`).join('')}</ul></div>`;
    case 'code': return codeHTML(b);
    case 'tree': return treeBox(b.title,parseTree(b.text),b.open);
    case 'ex': return exGrid(b.items);
    case 'tbl': return `<div class="kv"><table class="grid"><thead><tr>${b.head.map(h=>`<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${b.rows.map(r=>`<tr>${r.map(x=>`<td>${esc(x)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  }
  return '';
}
const LEVELS=[
  ['Basics','Foundations: tables, keys, types, SELECT, filtering, NULL, sorting','#10B981'],
  ['Intermediate','Aggregation, joins, set operations, subqueries, CTEs, CASE, functions','#F59E0B'],
  ['Advanced','Window functions, patterns, modelling, indexes, transactions, tuning','#EC4899']];
const subsOf=n=>n.blocks.filter(b=>b.t==='h').map(b=>plain(b.c));
const minsOf=n=>Math.max(3,Math.round(plain(JSON.stringify(n.blocks)).split(/\s+/).length/170));
const countOf=(n,f)=>n.blocks.filter(f).length;

function mapNodes(){
  return [{label:'SQL',desc:`${NOTES.length} topics · basic → advanced`,kids:LEVELS.map(([lv,desc,col])=>({label:lv,desc,color:col,kids:NOTES.filter(n=>n.level===lv).map(n=>({label:`${n.id.slice(1)} · ${n.title}`,href:'#'+n.id,
    kids:subsOf(n).map(s=>({label:s,kids:[]}))}))}))}];
}

/* ---------- build the view ---------- */
document.body.dataset.view='course';
const view=document.createElement('div');view.id='viewNotes';view.className='sqlz-view';
const totalRun=NOTES.reduce((a,n)=>a+countOf(n,b=>b.t==='code'&&b.run),0);
const totalTrees=NOTES.reduce((a,n)=>a+countOf(n,b=>b.t==='tree'),0)+1;
let body='';
LEVELS.forEach(([lv,desc],li)=>{
  const items=NOTES.filter(n=>n.level===lv);
  body+=`<div class="lvlhead L-${lv} rv" data-lvlhead="${lv}"><span class="big">L${li+1}</span><h2>${lv}</h2><p>${items.length} topics · ${esc(desc)}</p>
    <div class="chips">${items.map(n=>`<a href="#${n.id}"><b>${n.id.slice(1)}</b>${esc(n.title)}</a>`).join('')}</div></div>`;
  items.forEach(n=>{
    const i=NOTES.indexOf(n),pv=NOTES[i-1],nx=NOTES[i+1],subs=subsOf(n),ctx={k:0};
    const html=n.blocks.map(b=>blockHTML(b,n,ctx)).join('');
    const runs=countOf(n,b=>b.t==='code'&&b.run),trees=countOf(n,b=>b.t==='tree');
    body+=`<section class="nsec L-${n.level}" id="${n.id}" data-level="${n.level}">
      <div class="nmain">
        <header class="nhead rv"><span class="nnum" aria-hidden="true">${n.id.slice(1)}</span>
          <div class="nmeta"><span class="lvltag">${n.level}</span><span class="mtag">${minsOf(n)} min read</span>${trees?`<span class="mtag">${trees} tree${trees>1?'s':''}</span>`:''}${runs?`<span class="mtag">${runs} live example${runs>1?'s':''}</span>`:''}</div>
          <h2>${esc(n.title)}</h2><p>${esc(n.tag)}</p>
          ${subs.length?`<nav class="jump" aria-label="Sections">${subs.map((s,k)=>`<a href="#${n.id}-s${k+1}">${esc(s)}</a>`).join('')}</nav>`:''}
        </header>
        <div class="block nb rv" style="--d:.06s">${html}
          <div class="done-row"><button class="donebtn" data-done="${n.id}"><span class="bx">${ICO.tick}</span><span class="lb">Mark as read</span></button>
          ${nx?`<a class="nextlink" href="#${nx.id}">Next: ${esc(nx.title)} →</a>`:`<a class="nextlink" href="#playground">Practise in the playground →</a>`}</div>
        </div>
      </div>
      <aside class="nrail" aria-label="On this page">
        <div class="rcard"><h5>On this page</h5><div class="otp">${subs.length?subs.map((s,k)=>`<a href="#${n.id}-s${k+1}" data-sub="${n.id}-s${k+1}">${esc(s)}</a>`).join(''):`<a href="#${n.id}">${esc(n.title)}</a>`}</div></div>
        <div class="rcard"><button class="donebtn" data-done="${n.id}"><span class="bx">${ICO.tick}</span><span class="lb">Mark as read</span></button></div>
        <div class="rnav">${pv?`<a href="#${pv.id}">← ${pv.id.slice(1)}</a>`:'<span></span>'}${nx?`<a href="#${nx.id}">${nx.id.slice(1)} →</a>`:''}</div>
      </aside></section>`;
  });
});
view.innerHTML=`
  <svg width="0" height="0" style="position:absolute"><defs><linearGradient id="nrg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5EE7FF"/><stop offset=".5" stop-color="#A78BFA"/><stop offset="1" stop-color="#F472B6"/></linearGradient></defs></svg>
  <header class="nhero" id="notes">
    <div class="nh-grid">
      <div>
        <span class="nkick"><i>${ICO.book}</i>The SQL handbook · by Elluri Rajashekar</span>
        <h1>Every SQL concept, <em>basic to advanced.</em></h1>
        <p class="sub">Detailed, revision-ready notes with tree diagrams, comparison tables, dialect differences and live examples on the same sample database. Read in order, or search for exactly what you need.</p>
        <div class="nstats">
          <div class="nstat"><b>${NOTES.length}</b><span>topics</span></div>
          <div class="nstat"><b>${totalTrees}</b><span>tree diagrams</span></div>
          <div class="nstat"><b>${totalRun}</b><span>live examples</span></div>
          <div class="nstat"><b>${NOTES.reduce((a,n)=>a+minsOf(n),0)}</b><span>min of reading</span></div>
        </div>
      </div>
      <div class="norb">
        <div class="ring2"><svg viewBox="0 0 120 120"><circle class="bg" cx="60" cy="60" r="52"/><circle class="fg" id="nRing" cx="60" cy="60" r="52" stroke-dasharray="326.7" stroke-dashoffset="326.7"/></svg><div><b id="nRingN">0</b><small>of ${NOTES.length} read</small></div></div>
        <div class="lvmini">${LEVELS.map(([lv])=>`<button class="L-${lv}" data-jump="${lv}"><span class="dot"></span>${lv}<em data-cnt="${lv}"></em><span class="bar"><i data-meter="${lv}"></i></span></button>`).join('')}</div>
      </div>
    </div>
    <div class="ntools">
      <label class="nsearch"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg><input id="nSearch" type="search" placeholder="Search notes — sargable, SCD, NULL, frames…" aria-label="Search notes"></label>
      <div class="nseg" role="group" aria-label="Filter by level">${['All',...LEVELS.map(l=>l[0])].map((l,i)=>`<button class="${i?'L-'+l:''} ${i?'':'on'}" data-nlvl="${l}">${i?'<span class="dot"></span>':''}${l}</button>`).join('')}</div>
      <span class="nprog" id="nProg"></span>
    </div>
  </header>
  <div class="nwrap">
    ${treeBox('Notes map — every topic and sub-topic (click a topic to jump)',mapNodes(),2,'mapbox rv')}
    ${body}<div class="nempty" id="nEmpty">No topic matches that search.</div>
    <div class="nfoot"><b>That's the complete handbook.</b>${NOTES.length} topics, from your first SELECT to execution plans.<br><a class="btn gh" href="#notes">↑ Back to the top</a></div>
  </div>`;
topbar.insertAdjacentElement('afterend',view);

/* ---------- sidebar list ---------- */
const nnav=document.createElement('nav');nnav.className='nav';nnav.id='notesNav';
let nh='';LEVELS.forEach(([lv])=>{nh+=`<div class="glabel">${lv}</div>`;NOTES.filter(n=>n.level===lv).forEach(n=>{nh+=`<a href="#${n.id}" data-t="${n.id}"><span class="n">${n.id.slice(1)}</span><span>${esc(n.title)}</span><i class="ck"></i></a>`;});});
nh+=`<div class="glabel">Practice</div><a href="#playground" data-t="playground"><span class="n">▷</span>SQL playground</a>`;
nnav.innerHTML=nh;
($('#nav')||sidebar.lastElementChild).insertAdjacentElement('afterend',nnav);

/* ---------- view registry: Course, Notes, and add-on tabs (e.g. Practice) ---------- */
const crumb=$('.crumb'),crumbEl=$('#crumb');
const VIEWS=[
  {id:'course',label:'Course',short:'Course',icon:ICO.cap,el:null,crumb:'Welcome'},
  {id:'notes',label:'SQL Notes',short:'Notes',icon:ICO.book,el:view,crumb:'SQL Notes',
   onShow(){requestAnimationFrame(()=>$$('#viewNotes .rv').forEach(el=>{const r=el.getBoundingClientRect();if(r.top<innerHeight)el.classList.add('in');}));}}];
const tabs=document.createElement('div');tabs.className='vtabs';tabs.setAttribute('role','tablist');tabs.setAttribute('aria-label','Choose view');
let mode='course';
function renderTabs(){tabs.innerHTML=VIEWS.map(v=>`<button class="vtab" role="tab" data-view="${v.id}" aria-selected="${v.id===mode}">${v.icon}<span class="vt-l">${esc(v.label)}</span><span class="vt-s">${esc(v.short||v.label)}</span></button>`).join('');}
renderTabs();
(crumb?crumb:topbar.firstElementChild).insertAdjacentElement('afterend',tabs);
const heroCta=$('.hero .cta');
if(heroCta) heroCta.insertAdjacentHTML('beforeend',`<a href="#notes" class="btn gh">${ICO.book.replace('<svg','<svg width="16" height="16"')} Read SQL notes</a>`);
function setView(v,opts={}){
  const V=VIEWS.find(x=>x.id===v);if(!V)return;
  if(v===mode&&!opts.force) return;
  const prev=VIEWS.find(x=>x.id===mode);
  mode=v;document.body.dataset.view=v;document.body.classList.toggle('notes-mode',v==='notes');
  $$('.vtab').forEach(t=>t.setAttribute('aria-selected',String(t.dataset.view===v)));
  store.set('sqlz-view',v);
  if(crumbEl) crumbEl.innerHTML=`<small>SQL · Zero to Hero</small>${esc(V.crumb||V.label)}`;
  if(!opts.keepScroll) window.scrollTo({top:0,behavior:'auto'});
  if(prev&&prev!==V&&prev.onHide) prev.onHide();
  if(V.onShow) V.onShow();
  dispatchEvent(new Event('scroll'));
}
const viewOf=el=>{for(const V of VIEWS) if(V.el&&V.el.contains(el)) return V.id;return 'course';};
tabs.addEventListener('click',e=>{const t=e.target.closest('.vtab');if(t){setView(t.dataset.view);history.replaceState(null,'',t.dataset.view==='course'?'#top':'#'+t.dataset.view);}});
tabs.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){const all=$$('.vtab'),i=all.indexOf(document.activeElement);if(i<0)return;const n=all[(i+(e.key==='ArrowRight'?1:-1)+all.length)%all.length];n.focus();n.click();}});
/* public API for add-on tabs */
window.SQLZ=Object.assign(window.SQLZ||{},{
  setView, getView:()=>mode, esc, store, icons:ICO, notes:NOTES, highlight:hl, fmt, grid, say,
  addView(V){
    V.el.classList.add('sqlz-view');VIEWS.push(V);renderTabs();
    const h=location.hash.slice(1),hEl=h&&document.getElementById(h);
    if(h===V.id||(hEl&&V.el.contains(hEl))){setView(V.id,{force:true,keepScroll:true});if(hEl&&h!==V.id)setTimeout(()=>hEl.scrollIntoView(),80);}
    else if(!h&&store.get('sqlz-view','course')===V.id) setView(V.id,{force:true});
  }
});

/* any in-page link that points into the other view switches first */
document.addEventListener('click',e=>{
  const a=e.target.closest('a[href^="#"]');if(!a||e.defaultPrevented&&!a.closest('#palRes'))return;
  const id=a.getAttribute('href').slice(1);const el=id&&document.getElementById(id);if(!el)return;
  const want=viewOf(el);
  if(a.closest('#palRes')){ if(mode!=='course') setView('course',{keepScroll:true}); return; }
  if(want!==mode){e.preventDefault();setView(want,{keepScroll:true});requestAnimationFrame(()=>{el.scrollIntoView({behavior:'auto'});history.replaceState(null,'',a.getAttribute('href'));});}
},true);
const palIn=$('#palIn');
if(palIn) palIn.addEventListener('keydown',e=>{if(e.key==='Enter'&&mode!=='course')setView('course',{keepScroll:true});},true);

/* ---------- code buttons ---------- */
view.addEventListener('click',e=>{
  const b=e.target.closest('.cb[data-nact]');
  if(b){const box=b.closest('.code,.excard'),sql=NCODE[box.dataset.nid],act=b.dataset.nact;
    if(act==='copy') copy(sql).then(ok=>{say(ok?'Query copied':'Select the text to copy');b.classList.add('ok');setTimeout(()=>b.classList.remove('ok'),1200);});
    if(act==='run') runBlock(box);
    if(act==='pg'){const ed=$('#editor');if(!ed)return;ed.value=sql;ed.dispatchEvent(new Event('input'));setView('course',{keepScroll:true});const pg=$('#playground');if(pg)pg.scrollIntoView({behavior:'auto'});setTimeout(()=>{const r=$('#pgRun');if(r)r.click();},300);}
    return;}
  const ml=e.target.closest('.tree summary a[href^="#"]');
  if(ml){e.preventDefault();const el=document.getElementById(ml.getAttribute('href').slice(1));if(el){el.scrollIntoView({behavior:reduce?'auto':'smooth'});history.replaceState(null,'',ml.getAttribute('href'));}return;}
  const hl2=e.target.closest('.hz a[href^="#"]');
  if(hl2){e.preventDefault();const el=document.getElementById(hl2.getAttribute('href').slice(1));if(el){el.scrollIntoView({behavior:reduce?'auto':'smooth'});history.replaceState(null,'',hl2.getAttribute('href'));}return;}
  const hn=e.target.closest('.hz .hk');
  if(hn){const li=hn.parentElement,c=li.classList.toggle('closed');hn.querySelector('.hx').setAttribute('aria-expanded',String(!c));return;}
  const tm=e.target.closest('[data-tm]');
  if(tm){TREEMODE=tm.dataset.tm;store.set('sqlz-tree',TREEMODE);$$('#viewNotes .treebox').forEach(f=>f.classList.toggle('hzmode',TREEMODE==='h'));$$('#viewNotes [data-tm]').forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.tm===TREEMODE)));return;}
  const tb=e.target.closest('[data-tx]');
  if(tb){const box=tb.closest('.treebox'),op=tb.dataset.tx==='open';box.querySelectorAll('details').forEach(d=>d.open=op);
    box.querySelectorAll('.hz li').forEach(li=>{if(li.querySelector(':scope>ul')){li.classList.toggle('closed',!op&&!li.classList.contains('td0'));const x=li.querySelector(':scope>.hn .hx');if(x)x.setAttribute('aria-expanded',String(!li.classList.contains('closed')));}});return;}
  const j=e.target.closest('[data-jump]');
  if(j){const h=view.querySelector(`[data-lvlhead="${j.dataset.jump}"]`);if(h)h.scrollIntoView({behavior:reduce?'auto':'smooth'});}
});

/* ---------- search + level filter ---------- */
const nSearch=$('#nSearch');let lvl='All';
const textOf={};NOTES.forEach(n=>{textOf[n.id]=(n.title+' '+n.tag+' '+JSON.stringify(n.blocks)).toLowerCase().replace(/<[^>]+>/g,' ');});
function filter(){
  const q=nSearch.value.trim().toLowerCase(),words=q.split(/\s+/).filter(Boolean);let shown=0;
  NOTES.forEach(n=>{const ok=(lvl==='All'||n.level===lvl)&&words.every(w=>textOf[n.id].includes(w));
    const s=document.getElementById(n.id);s.style.display=ok?'':'none';if(ok){shown++;s.querySelectorAll('.rv').forEach(r=>r.classList.add('in'));}
    const a=nnav.querySelector(`a[data-t="${n.id}"]`);if(a)a.classList.toggle('hide',!ok);});
  LEVELS.forEach(([lv])=>{const any=NOTES.some(n=>n.level===lv&&document.getElementById(n.id).style.display!=='none');view.querySelector(`[data-lvlhead="${lv}"]`).style.display=any?'':'none';});
  $('#nEmpty').style.display=shown?'none':'block';
}
nSearch.addEventListener('input',filter);
view.querySelector('.ntools').addEventListener('click',e=>{const p=e.target.closest('[data-nlvl]');if(!p)return;lvl=p.dataset.nlvl;$$('[data-nlvl]').forEach(x=>x.classList.toggle('on',x===p));filter();});

/* ---------- read progress (shares the page's saved "done" list) ---------- */
function paintRead(){
  const done=new Set(store.get('sqlz-done',[]));
  $$('#viewNotes .donebtn').forEach(b=>{const on=done.has(b.dataset.done);b.classList.toggle('on',on);b.querySelector('.lb').textContent=on?'Read':'Mark as read';});
  $$('#notesNav a').forEach(a=>a.classList.toggle('done',done.has(a.dataset.t)));
  const read=NOTES.filter(n=>done.has(n.id)).length;
  $('#nProg').innerHTML=`<b>${read}</b> of ${NOTES.length} topics read`;
  LEVELS.forEach(([lv])=>{const all=NOTES.filter(n=>n.level===lv),r=all.filter(n=>done.has(n.id)).length;const m=view.querySelector(`[data-meter="${lv}"]`);if(m)m.style.width=(100*r/all.length)+'%';const c=view.querySelector(`[data-cnt="${lv}"]`);if(c)c.textContent=`${r}/${all.length}`;});
  const ring=$('#nRing');if(ring)ring.style.strokeDashoffset=326.7*(1-read/NOTES.length);const rn=$('#nRingN');if(rn)rn.textContent=read;
}
/* the page's own handler toggles + saves; repaint right after it */
document.addEventListener('click',e=>{if(e.target.closest('#viewNotes .donebtn'))setTimeout(paintRead,0);});
paintRead();

/* ---------- scroll spy, reveal ---------- */
const navMapN={};$$('#notesNav a').forEach(a=>navMapN[a.dataset.t]=a);
const spyN=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting||mode!=='notes')return;
  const n=NOTES.find(x=>x.id===e.target.id);if(!n)return;
  $$('#notesNav a.active').forEach(a=>a.classList.remove('active'));const a=navMapN[n.id];
  if(a){a.classList.add('active');if(document.body.classList.contains('nav-open'))a.scrollIntoView({block:'nearest'});}
  if(crumbEl)crumbEl.innerHTML=`<small>Notes · ${esc(n.level)}</small>${esc(n.title)}`;}),{rootMargin:'-40% 0px -55% 0px'});
NOTES.forEach(n=>spyN.observe(document.getElementById(n.id)));
const subSpy=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const id=e.target.id,sec=e.target.closest('.nsec');if(!sec)return;
  sec.querySelectorAll('.otp a').forEach(a=>a.classList.toggle('on',a.dataset.sub===id));}),{rootMargin:'-15% 0px -70% 0px'});
$$('#viewNotes .subh').forEach(h=>subSpy.observe(h));
const rvN=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');rvN.unobserve(e.target);}}),{threshold:.04});
$$('#viewNotes .rv').forEach(el=>rvN.observe(el));

/* ---------- start in the right view ---------- */
const h=location.hash.slice(1),hEl=h&&document.getElementById(h);
if(h==='notes'||(hEl&&view.contains(hEl))){setView('notes',{force:true,keepScroll:true});if(hEl)setTimeout(()=>hEl.scrollIntoView(),80);}
else if(!h&&store.get('sqlz-view','course')==='notes') setView('notes',{force:true});
addEventListener('hashchange',()=>{const id=location.hash.slice(1),el=id&&document.getElementById(id);if(!el)return;const w=VIEWS.some(V=>V.id===id)?id:viewOf(el);if(w!==mode){setView(w,{keepScroll:true});el.scrollIntoView();}});
engine(); // warm up quietly
})();
