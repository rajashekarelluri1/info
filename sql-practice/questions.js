/* SQL Practice question bank — 195 original questions, zero to hero, on four databases.
   171 query questions (checked by comparing your output with the model solution's output) and
   24 data-changing questions (INSERT / UPDATE / DELETE / UPSERT / CREATE / ALTER / DROP / VIEW / INDEX /
   TRIGGER / TRANSACTION) — these run your statements, then the hidden `check` query, and compare.
   Fields: id, db, diff (Easy|Medium|Hard), tags, q, hint, sol, learn (Notes topic id), check (optional). */
window.SQLZ_QUESTIONS = [
 {
  "id": 1,
  "db": "hospital",
  "diff": "Easy",
  "tags": [
   "Select",
   "Where"
  ],
  "q": "Show patient_id, first_name and last_name of every female patient.",
  "hint": "Gender is stored as 'F' or 'M'.",
  "sol": "SELECT patient_id, first_name, last_name\nFROM patients\nWHERE gender = 'F';",
  "learn": "n05"
 },
 {
  "id": 2,
  "db": "hospital",
  "diff": "Easy",
  "tags": [
   "Null"
  ],
  "q": "Show first_name and last_name of patients who have no allergies recorded.",
  "hint": "A missing value is NULL — use IS NULL.",
  "sol": "SELECT first_name, last_name\nFROM patients\nWHERE allergies IS NULL;",
  "learn": "n06"
 },
 {
  "id": 3,
  "db": "hospital",
  "diff": "Easy",
  "tags": [
   "Like"
  ],
  "q": "Show the first_name of patients whose first name starts with the letter 'J'.",
  "hint": "LIKE 'J%'.",
  "sol": "SELECT first_name\nFROM patients\nWHERE first_name LIKE 'J%';",
  "learn": "n05"
 },
 {
  "id": 4,
  "db": "hospital",
  "diff": "Easy",
  "tags": [
   "Between"
  ],
  "q": "Show first_name, last_name and weight of patients weighing from 95 to 100 kg (both included).",
  "hint": "BETWEEN includes both ends.",
  "sol": "SELECT first_name, last_name, weight\nFROM patients\nWHERE weight BETWEEN 95 AND 100;",
  "learn": "n05"
 },
 {
  "id": 5,
  "db": "hospital",
  "diff": "Easy",
  "tags": [
   "Date",
   "Where"
  ],
  "q": "Show first_name, last_name and birth_date of patients born in the year 1990.",
  "hint": "Compare the year part: strftime('%Y', birth_date) = '1990', or a date range.",
  "sol": "SELECT first_name, last_name, birth_date\nFROM patients\nWHERE birth_date >= '1990-01-01' AND birth_date < '1991-01-01';",
  "learn": "n14"
 },
 {
  "id": 6,
  "db": "hospital",
  "diff": "Easy",
  "tags": [
   "Count"
  ],
  "q": "How many patients live in Toronto? Return one column total_patients.",
  "hint": "COUNT(*) with a WHERE on city.",
  "sol": "SELECT COUNT(*) AS total_patients\nFROM patients\nWHERE city = 'Toronto';",
  "learn": "n08"
 },
 {
  "id": 7,
  "db": "hospital",
  "diff": "Easy",
  "tags": [
   "Distinct",
   "Order By"
  ],
  "q": "Show each distinct city in the province with province_id 'ON', sorted A to Z.",
  "hint": "DISTINCT city, filter on province_id.",
  "sol": "SELECT DISTINCT city\nFROM patients\nWHERE province_id = 'ON'\nORDER BY city;",
  "learn": "n07"
 },
 {
  "id": 8,
  "db": "hospital",
  "diff": "Easy",
  "tags": [
   "Order By",
   "Limit"
  ],
  "q": "Show first_name, last_name and height of the 5 tallest patients. Tallest first; if heights tie, lower patient_id first.",
  "hint": "ORDER BY height DESC, patient_id then LIMIT 5.",
  "sol": "SELECT first_name, last_name, height\nFROM patients\nORDER BY height DESC, patient_id\nLIMIT 5;",
  "learn": "n07"
 },
 {
  "id": 9,
  "db": "hospital",
  "diff": "Easy",
  "tags": [
   "String",
   "Where"
  ],
  "q": "Show patient_id and first_name of patients whose first name is exactly 3 letters long.",
  "hint": "LENGTH(first_name) = 3.",
  "sol": "SELECT patient_id, first_name\nFROM patients\nWHERE LENGTH(first_name) = 3;",
  "learn": "n14"
 },
 {
  "id": 10,
  "db": "hospital",
  "diff": "Easy",
  "tags": [
   "String",
   "Order By"
  ],
  "q": "For patients living in Guelph, show one column full_name ('First Last'), sorted A to Z.",
  "hint": "Concatenate with ||.",
  "sol": "SELECT first_name || ' ' || last_name AS full_name\nFROM patients\nWHERE city = 'Guelph'\nORDER BY full_name;",
  "learn": "n14"
 },
 {
  "id": 11,
  "db": "hospital",
  "diff": "Easy",
  "tags": [
   "Count",
   "Where"
  ],
  "q": "How many patients are allergic to Penicillin? Return one column penicillin_allergies.",
  "hint": "Filter allergies = 'Penicillin' and count.",
  "sol": "SELECT COUNT(*) AS penicillin_allergies\nFROM patients\nWHERE allergies = 'Penicillin';",
  "learn": "n08"
 },
 {
  "id": 12,
  "db": "hospital",
  "diff": "Easy",
  "tags": [
   "Max",
   "Min",
   "Avg"
  ],
  "q": "Show the heaviest weight (max_weight), lightest weight (min_weight) and average weight rounded to 1 decimal (avg_weight) of all patients.",
  "hint": "MAX, MIN and ROUND(AVG(...), 1) in one SELECT.",
  "sol": "SELECT MAX(weight) AS max_weight, MIN(weight) AS min_weight, ROUND(AVG(weight), 1) AS avg_weight\nFROM patients;",
  "learn": "n08"
 },
 {
  "id": 13,
  "db": "hospital",
  "diff": "Easy",
  "tags": [
   "In"
  ],
  "q": "Show first_name, last_name and specialty of doctors who work in Cardiology or Neurology.",
  "hint": "specialty IN ('Cardiology', 'Neurology').",
  "sol": "SELECT first_name, last_name, specialty\nFROM doctors\nWHERE specialty IN ('Cardiology', 'Neurology');",
  "learn": "n05"
 },
 {
  "id": 14,
  "db": "hospital",
  "diff": "Easy",
  "tags": [
   "Null"
  ],
  "q": "Show patient_id, admission_date and diagnosis of admissions where the patient has not been discharged yet.",
  "hint": "No discharge_date means still admitted.",
  "sol": "SELECT patient_id, admission_date, diagnosis\nFROM admissions\nWHERE discharge_date IS NULL;",
  "learn": "n06"
 },
 {
  "id": 15,
  "db": "hospital",
  "diff": "Easy",
  "tags": [
   "Like"
  ],
  "q": "Show first_name and last_name of patients whose last name contains the letters 'son'.",
  "hint": "LIKE '%son%'.",
  "sol": "SELECT first_name, last_name\nFROM patients\nWHERE last_name LIKE '%son%';",
  "learn": "n05"
 },
 {
  "id": 16,
  "db": "hospital",
  "diff": "Easy",
  "tags": [
   "Date",
   "Count"
  ],
  "q": "How many admissions happened in the year 2020? Return one column admissions_2020.",
  "hint": "Filter admission_date to 2020, then COUNT.",
  "sol": "SELECT COUNT(*) AS admissions_2020\nFROM admissions\nWHERE strftime('%Y', admission_date) = '2020';",
  "learn": "n14"
 },
 {
  "id": 17,
  "db": "hospital",
  "diff": "Easy",
  "tags": [
   "Distinct",
   "Null",
   "Order By"
  ],
  "q": "Show every distinct allergy (ignore patients without one), sorted A to Z.",
  "hint": "DISTINCT + IS NOT NULL + ORDER BY.",
  "sol": "SELECT DISTINCT allergies\nFROM patients\nWHERE allergies IS NOT NULL\nORDER BY allergies;",
  "learn": "n07"
 },
 {
  "id": 18,
  "db": "hospital",
  "diff": "Easy",
  "tags": [
   "In",
   "Order By"
  ],
  "q": "Show first_name, last_name and allergies of patients allergic to Morphine or Codeine, ordered by first_name, then last_name, then allergies.",
  "hint": "IN with two values, two sort keys.",
  "sol": "SELECT first_name, last_name, allergies\nFROM patients\nWHERE allergies IN ('Morphine', 'Codeine')\nORDER BY first_name, last_name, allergies;",
  "learn": "n05"
 },
 {
  "id": 19,
  "db": "hospital",
  "diff": "Easy",
  "tags": [
   "Math"
  ],
  "q": "For patients in Charlottetown, show patient_id, weight and weight in pounds rounded to a whole number (weight_lbs). 1 kg = 2.205 lb.",
  "hint": "ROUND(weight * 2.205).",
  "sol": "SELECT patient_id, weight, ROUND(weight * 2.205) AS weight_lbs\nFROM patients\nWHERE city = 'Charlottetown';",
  "learn": "n14"
 },
 {
  "id": 20,
  "db": "hospital",
  "diff": "Easy",
  "tags": [
   "Count",
   "Distinct"
  ],
  "q": "How many different diagnoses appear in the admissions table? Return one column diagnoses.",
  "hint": "COUNT(DISTINCT diagnosis).",
  "sol": "SELECT COUNT(DISTINCT diagnosis) AS diagnoses\nFROM admissions;",
  "learn": "n08"
 },
 {
  "id": 21,
  "db": "hospital",
  "diff": "Easy",
  "tags": [
   "String"
  ],
  "q": "For patients living in Iqaluit, show first_name in capitals (first_upper) and last_name in lower case (last_lower).",
  "hint": "UPPER() and LOWER().",
  "sol": "SELECT UPPER(first_name) AS first_upper, LOWER(last_name) AS last_lower\nFROM patients\nWHERE city = 'Iqaluit';",
  "learn": "n14"
 },
 {
  "id": 22,
  "db": "hospital",
  "diff": "Easy",
  "tags": [
   "String"
  ],
  "q": "For patients from Regina, show patient_id, first_name and the first 3 letters of their last name (short).",
  "hint": "SUBSTR(text, start, length) — positions start at 1.",
  "sol": "SELECT patient_id, first_name, SUBSTR(last_name, 1, 3) AS short\nFROM patients\nWHERE city = 'Regina';",
  "learn": "n14"
 },
 {
  "id": 23,
  "db": "hospital",
  "diff": "Easy",
  "tags": [
   "Null",
   "Coalesce"
  ],
  "q": "For patients in Victoria, show first_name, last_name and allergies — showing 'NKA' (no known allergies) where the value is missing.",
  "hint": "COALESCE(allergies, 'NKA') returns the first non-NULL value.",
  "sol": "SELECT first_name, last_name, COALESCE(allergies, 'NKA') AS allergies\nFROM patients\nWHERE city = 'Victoria';",
  "learn": "n06"
 },
 {
  "id": 24,
  "db": "hospital",
  "diff": "Easy",
  "tags": [
   "Max",
   "Min",
   "Date"
  ],
  "q": "Show the earliest admission date (first_admission) and the latest admission date (last_admission) in the hospital.",
  "hint": "MIN and MAX also work on ISO dates.",
  "sol": "SELECT MIN(admission_date) AS first_admission, MAX(admission_date) AS last_admission\nFROM admissions;",
  "learn": "n08"
 },
 {
  "id": 25,
  "db": "hospital",
  "diff": "Easy",
  "tags": [
   "Insert"
  ],
  "q": "Add a new doctor: doctor_id 28, first name 'Priya', last name 'Nair', specialty 'Cardiology'.",
  "hint": "INSERT INTO doctors (columns) VALUES (…);",
  "sol": "INSERT INTO doctors (doctor_id, first_name, last_name, specialty)\nVALUES (28, 'Priya', 'Nair', 'Cardiology');",
  "learn": "n02",
  "check": "SELECT doctor_id, first_name, last_name, specialty FROM doctors WHERE doctor_id >= 26 ORDER BY doctor_id;"
 },
 {
  "id": 26,
  "db": "hospital",
  "diff": "Easy",
  "tags": [
   "Update"
  ],
  "q": "Patient 15 has moved. Update their city to 'Ottawa' and province_id to 'ON'.",
  "hint": "UPDATE patients SET col = value, col2 = value WHERE patient_id = 15. Never forget the WHERE!",
  "sol": "UPDATE patients\nSET city = 'Ottawa', province_id = 'ON'\nWHERE patient_id = 15;",
  "learn": "n02",
  "check": "SELECT patient_id, city, province_id FROM patients WHERE patient_id IN (14, 15, 16) ORDER BY patient_id;"
 },
 {
  "id": 27,
  "db": "hospital",
  "diff": "Easy",
  "tags": [
   "Update",
   "Null"
  ],
  "q": "Replace every missing allergy with the text 'NKA'.",
  "hint": "UPDATE … SET allergies = 'NKA' WHERE allergies IS NULL.",
  "sol": "UPDATE patients\nSET allergies = 'NKA'\nWHERE allergies IS NULL;",
  "learn": "n06",
  "check": "SELECT allergies, COUNT(*) AS n FROM patients GROUP BY allergies ORDER BY allergies;"
 },
 {
  "id": 28,
  "db": "hospital",
  "diff": "Medium",
  "tags": [
   "Group By",
   "Date",
   "Order By"
  ],
  "q": "Show each birth year (birth_year) and how many patients were born that year (total), for years from 2000 onwards, in year order.",
  "hint": "GROUP BY strftime('%Y', birth_date).",
  "sol": "SELECT strftime('%Y', birth_date) AS birth_year, COUNT(*) AS total\nFROM patients\nWHERE birth_date >= '2000-01-01'\nGROUP BY birth_year\nORDER BY birth_year;",
  "learn": "n08"
 },
 {
  "id": 29,
  "db": "hospital",
  "diff": "Medium",
  "tags": [
   "Group By",
   "Having",
   "Order By"
  ],
  "q": "Show cities with at least 40 patients and their patient count (total). Biggest first; ties by city A to Z.",
  "hint": "GROUP BY city with HAVING COUNT(*) >= 40.",
  "sol": "SELECT city, COUNT(*) AS total\nFROM patients\nGROUP BY city\nHAVING COUNT(*) >= 40\nORDER BY total DESC, city;",
  "learn": "n08"
 },
 {
  "id": 30,
  "db": "hospital",
  "diff": "Medium",
  "tags": [
   "Join",
   "Group By",
   "Order By"
  ],
  "q": "Show each province_name and how many patients live there (total), most first.",
  "hint": "Join patients to province_names on province_id.",
  "sol": "SELECT pn.province_name, COUNT(*) AS total\nFROM patients p\nJOIN province_names pn ON pn.province_id = p.province_id\nGROUP BY pn.province_name\nORDER BY total DESC, pn.province_name;",
  "learn": "n09"
 },
 {
  "id": 31,
  "db": "hospital",
  "diff": "Medium",
  "tags": [
   "Join"
  ],
  "q": "Show first_name, last_name and province_name of patients who live in Quebec (the province, by name).",
  "hint": "Join to province_names and filter province_name = 'Quebec'.",
  "sol": "SELECT p.first_name, p.last_name, pn.province_name\nFROM patients p\nJOIN province_names pn ON pn.province_id = p.province_id\nWHERE pn.province_name = 'Quebec';",
  "learn": "n09"
 },
 {
  "id": 32,
  "db": "hospital",
  "diff": "Medium",
  "tags": [
   "Group By",
   "Having",
   "Order By"
  ],
  "q": "Show each diagnosis with 55 or more admissions and the number of admissions (total), most first.",
  "hint": "HAVING COUNT(*) >= 55.",
  "sol": "SELECT diagnosis, COUNT(*) AS total\nFROM admissions\nGROUP BY diagnosis\nHAVING COUNT(*) >= 55\nORDER BY total DESC, diagnosis;",
  "learn": "n08"
 },
 {
  "id": 33,
  "db": "hospital",
  "diff": "Medium",
  "tags": [
   "Join",
   "Group By",
   "Having"
  ],
  "q": "Show patient_id, first_name and last_name of patients admitted 4 or more times, with the number of admissions (admissions).",
  "hint": "Group admissions per patient, HAVING COUNT(*) >= 4, then join for names.",
  "sol": "SELECT p.patient_id, p.first_name, p.last_name, COUNT(*) AS admissions\nFROM patients p\nJOIN admissions a ON a.patient_id = p.patient_id\nGROUP BY p.patient_id\nHAVING COUNT(*) >= 4;",
  "learn": "n08"
 },
 {
  "id": 34,
  "db": "hospital",
  "diff": "Medium",
  "tags": [
   "Group By",
   "Null",
   "Order By"
  ],
  "q": "Show each allergy and how many patients have it (total), excluding patients with no allergy. Most common first; ties by allergy A to Z.",
  "hint": "WHERE allergies IS NOT NULL, then group.",
  "sol": "SELECT allergies, COUNT(*) AS total\nFROM patients\nWHERE allergies IS NOT NULL\nGROUP BY allergies\nORDER BY total DESC, allergies;",
  "learn": "n08"
 },
 {
  "id": 35,
  "db": "hospital",
  "diff": "Medium",
  "tags": [
   "Join",
   "Group By",
   "Order By"
  ],
  "q": "Show every doctor's full name (doctor) and how many admissions they attended (admissions), busiest first; ties by doctor name.",
  "hint": "Join admissions.attending_doctor_id to doctors.doctor_id.",
  "sol": "SELECT d.first_name || ' ' || d.last_name AS doctor, COUNT(*) AS admissions\nFROM admissions a\nJOIN doctors d ON d.doctor_id = a.attending_doctor_id\nGROUP BY d.doctor_id\nORDER BY admissions DESC, doctor;",
  "learn": "n09"
 },
 {
  "id": 36,
  "db": "hospital",
  "diff": "Medium",
  "tags": [
   "Join"
  ],
  "q": "For admissions diagnosed as 'Stroke', show the patient's first_name and last_name, the admission_date and the attending doctor's full name (doctor).",
  "hint": "Join admissions to both patients and doctors.",
  "sol": "SELECT p.first_name, p.last_name, a.admission_date,\n       d.first_name || ' ' || d.last_name AS doctor\nFROM admissions a\nJOIN patients p ON p.patient_id = a.patient_id\nJOIN doctors d  ON d.doctor_id  = a.attending_doctor_id\nWHERE a.diagnosis = 'Stroke';",
  "learn": "n09"
 },
 {
  "id": 37,
  "db": "hospital",
  "diff": "Medium",
  "tags": [
   "Date",
   "Order By"
  ],
  "q": "Show patient_id, admission_date and days_stayed (whole days from admission to discharge) for stays of 14 days or more, longest first, then by patient_id and admission_date.",
  "hint": "julianday(discharge_date) - julianday(admission_date).",
  "sol": "SELECT patient_id, admission_date,\n       CAST(julianday(discharge_date) - julianday(admission_date) AS INTEGER) AS days_stayed\nFROM admissions\nWHERE julianday(discharge_date) - julianday(admission_date) >= 14\nORDER BY days_stayed DESC, patient_id, admission_date;",
  "learn": "n14"
 },
 {
  "id": 38,
  "db": "hospital",
  "diff": "Medium",
  "tags": [
   "Case",
   "Math"
  ],
  "q": "For adult patients (born before 2006) in Kitchener, show patient_id, bmi (weight / height² in metres, 1 decimal) and a bmi_group: under 18.5 'Underweight', under 25 'Normal', under 30 'Overweight', otherwise 'Obese'.",
  "hint": "height is in cm, so divide by 100 first. CASE checks the bands top to bottom.",
  "sol": "SELECT patient_id,\n       ROUND(weight / ((height / 100.0) * (height / 100.0)), 1) AS bmi,\n       CASE WHEN weight / ((height / 100.0) * (height / 100.0)) < 18.5 THEN 'Underweight'\n            WHEN weight / ((height / 100.0) * (height / 100.0)) < 25   THEN 'Normal'\n            WHEN weight / ((height / 100.0) * (height / 100.0)) < 30   THEN 'Overweight'\n            ELSE 'Obese' END AS bmi_group\nFROM patients\nWHERE city = 'Kitchener' AND birth_date < '2006-01-01';",
  "learn": "n13"
 },
 {
  "id": 39,
  "db": "hospital",
  "diff": "Medium",
  "tags": [
   "Case",
   "Group By"
  ],
  "q": "Show has_allergy ('Yes' or 'No') and how many patients fall into each group (total).",
  "hint": "GROUP BY a CASE expression.",
  "sol": "SELECT CASE WHEN allergies IS NULL THEN 'No' ELSE 'Yes' END AS has_allergy,\n       COUNT(*) AS total\nFROM patients\nGROUP BY has_allergy;",
  "learn": "n13"
 },
 {
  "id": 40,
  "db": "hospital",
  "diff": "Medium",
  "tags": [
   "Date"
  ],
  "q": "For patients living in Whitehorse, show first_name, birth_date and their age in whole years on 2024-01-01 (age).",
  "hint": "Subtract the years, then take 1 off if the birthday falls after 1 January — or use (julianday difference / 365.25).",
  "sol": "SELECT first_name, birth_date,\n       CAST((julianday('2024-01-01') - julianday(birth_date)) / 365.25 AS INTEGER) AS age\nFROM patients\nWHERE city = 'Whitehorse';",
  "learn": "n14"
 },
 {
  "id": 41,
  "db": "hospital",
  "diff": "Medium",
  "tags": [
   "Group By",
   "String",
   "Order By"
  ],
  "q": "Show each specialty, the number of doctors (doctors) and their last names joined with ', ' in last_name order (names). Sort by specialty.",
  "hint": "GROUP_CONCAT over an ordered subquery.",
  "sol": "SELECT specialty, COUNT(*) AS doctors, GROUP_CONCAT(last_name, ', ') AS names\nFROM (SELECT * FROM doctors ORDER BY last_name)\nGROUP BY specialty\nORDER BY specialty;",
  "learn": "n08"
 },
 {
  "id": 42,
  "db": "hospital",
  "diff": "Medium",
  "tags": [
   "Date",
   "Group By",
   "Order By"
  ],
  "q": "Show the number of admissions per month of 2023: month as YYYY-MM and total, in month order.",
  "hint": "strftime('%Y-%m', admission_date).",
  "sol": "SELECT strftime('%Y-%m', admission_date) AS month, COUNT(*) AS total\nFROM admissions\nWHERE admission_date >= '2023-01-01' AND admission_date < '2024-01-01'\nGROUP BY month\nORDER BY month;",
  "learn": "n14"
 },
 {
  "id": 43,
  "db": "hospital",
  "diff": "Medium",
  "tags": [
   "Join",
   "Null"
  ],
  "q": "How many patients have never been admitted? Return one column never_admitted.",
  "hint": "LEFT JOIN admissions and count rows where the admission side is NULL — or NOT EXISTS.",
  "sol": "SELECT COUNT(*) AS never_admitted\nFROM patients p\nWHERE NOT EXISTS (SELECT 1 FROM admissions a WHERE a.patient_id = p.patient_id);",
  "learn": "n11"
 },
 {
  "id": 44,
  "db": "hospital",
  "diff": "Medium",
  "tags": [
   "Group By",
   "Having",
   "Order By"
  ],
  "q": "Show first names shared by at least 15 patients, with how many patients have that name (total). Most first; ties by name.",
  "hint": "GROUP BY first_name HAVING COUNT(*) >= 15.",
  "sol": "SELECT first_name, COUNT(*) AS total\nFROM patients\nGROUP BY first_name\nHAVING COUNT(*) >= 15\nORDER BY total DESC, first_name;",
  "learn": "n08"
 },
 {
  "id": 45,
  "db": "hospital",
  "diff": "Medium",
  "tags": [
   "Group By",
   "Having",
   "Avg"
  ],
  "q": "For provinces with more than 20 patients, show province_id, the total weight of their patients (total_weight) and the average height rounded to whole number (avg_height).",
  "hint": "SUM and ROUND(AVG()) with a HAVING filter.",
  "sol": "SELECT province_id, SUM(weight) AS total_weight, ROUND(AVG(height)) AS avg_height\nFROM patients\nGROUP BY province_id\nHAVING COUNT(*) > 20;",
  "learn": "n08"
 },
 {
  "id": 46,
  "db": "hospital",
  "diff": "Medium",
  "tags": [
   "Subquery"
  ],
  "q": "Show first_name, last_name and weight of patients heavier than the average weight of all patients who live in Iqaluit.",
  "hint": "Scalar subquery: weight > (SELECT AVG(weight) FROM patients) — then also filter city.",
  "sol": "SELECT first_name, last_name, weight\nFROM patients\nWHERE city = 'Iqaluit'\n  AND weight > (SELECT AVG(weight) FROM patients);",
  "learn": "n11"
 },
 {
  "id": 47,
  "db": "hospital",
  "diff": "Medium",
  "tags": [
   "Union",
   "Order By"
  ],
  "q": "Show one combined list of first names: every doctor's first name plus the first names of patients from Yellowknife, with no duplicates, A to Z.",
  "hint": "UNION removes duplicates across the two queries.",
  "sol": "SELECT first_name FROM doctors\nUNION\nSELECT first_name FROM patients WHERE city = 'Yellowknife'\nORDER BY first_name;",
  "learn": "n10"
 },
 {
  "id": 48,
  "db": "hospital",
  "diff": "Medium",
  "tags": [
   "String",
   "Cast"
  ],
  "q": "For patients in Fredericton, show patient_id and a patient code like 'P-0042' — 'P-' followed by the id padded to 4 digits (code).",
  "hint": "printf('P-%04d', patient_id) pads with zeros.",
  "sol": "SELECT patient_id, printf('P-%04d', patient_id) AS code\nFROM patients\nWHERE city = 'Fredericton';",
  "learn": "n14"
 },
 {
  "id": 49,
  "db": "hospital",
  "diff": "Medium",
  "tags": [
   "Like",
   "Distinct",
   "Order By"
  ],
  "q": "Show each distinct first name whose second letter is 'a' and that ends with 'y', A to Z.",
  "hint": "'_' matches exactly one character: LIKE '_a%y'.",
  "sol": "SELECT DISTINCT first_name\nFROM patients\nWHERE first_name LIKE '_a%y'\nORDER BY first_name;",
  "learn": "n05"
 },
 {
  "id": 50,
  "db": "hospital",
  "diff": "Medium",
  "tags": [
   "Union",
   "Limit",
   "Order By"
  ],
  "q": "Show one list with the 3 tallest and the 3 shortest patients: label ('tallest' or 'shortest'), patient_id and height. Within each group use height then patient_id as tie-breakers.",
  "hint": "Wrap each LIMIT query in a subquery, then UNION ALL the two.",
  "sol": "SELECT 'tallest' AS label, patient_id, height\nFROM (SELECT patient_id, height FROM patients ORDER BY height DESC, patient_id LIMIT 3)\nUNION ALL\nSELECT 'shortest', patient_id, height\nFROM (SELECT patient_id, height FROM patients ORDER BY height, patient_id LIMIT 3);",
  "learn": "n10"
 },
 {
  "id": 51,
  "db": "hospital",
  "diff": "Medium",
  "tags": [
   "Intersect",
   "Order By"
  ],
  "q": "Show the cities that have at least one patient allergic to Penicillin AND at least one allergic to Peanuts, A to Z.",
  "hint": "Two SELECT city queries joined with INTERSECT.",
  "sol": "SELECT city FROM patients WHERE allergies = 'Penicillin'\nINTERSECT\nSELECT city FROM patients WHERE allergies = 'Peanuts'\nORDER BY city;",
  "learn": "n10"
 },
 {
  "id": 52,
  "db": "hospital",
  "diff": "Medium",
  "tags": [
   "Except",
   "Order By"
  ],
  "q": "Show the diagnoses that doctor 1 has treated but doctor 2 never has, A to Z.",
  "hint": "Diagnoses where attending_doctor_id = 1 EXCEPT those where it is 2.",
  "sol": "SELECT diagnosis FROM admissions WHERE attending_doctor_id = 1\nEXCEPT\nSELECT diagnosis FROM admissions WHERE attending_doctor_id = 2\nORDER BY diagnosis;",
  "learn": "n10"
 },
 {
  "id": 53,
  "db": "hospital",
  "diff": "Medium",
  "tags": [
   "Delete",
   "Null"
  ],
  "q": "Delete every admission that has no discharge date yet.",
  "hint": "DELETE FROM admissions WHERE discharge_date IS NULL. Run it as a SELECT first to see what goes.",
  "sol": "DELETE FROM admissions\nWHERE discharge_date IS NULL;",
  "learn": "n02",
  "check": "SELECT COUNT(*) AS admissions, SUM(discharge_date IS NULL) AS still_open FROM admissions;"
 },
 {
  "id": 54,
  "db": "hospital",
  "diff": "Medium",
  "tags": [
   "Alter",
   "Update",
   "Math"
  ],
  "q": "Add a column bmi (REAL) to patients, then fill it with weight ÷ (height in metres)², rounded to 1 decimal.",
  "hint": "ALTER TABLE patients ADD COLUMN bmi REAL; then UPDATE patients SET bmi = ROUND(weight / ((height / 100.0) * (height / 100.0)), 1);",
  "sol": "ALTER TABLE patients ADD COLUMN bmi REAL;\nUPDATE patients\nSET bmi = ROUND(weight / ((height / 100.0) * (height / 100.0)), 1);",
  "learn": "n24",
  "check": "SELECT patient_id, bmi FROM patients WHERE patient_id <= 12 ORDER BY patient_id;"
 },
 {
  "id": 55,
  "db": "hospital",
  "diff": "Medium",
  "tags": [
   "Create",
   "Constraint"
  ],
  "q": "Create a table wards with: ward_id INTEGER PRIMARY KEY, ward_name TEXT that is NOT NULL and UNIQUE, and beds INTEGER that must be greater than 0 (CHECK).",
  "hint": "Constraints go after each column's type.",
  "sol": "CREATE TABLE wards (\n  ward_id   INTEGER PRIMARY KEY,\n  ward_name TEXT NOT NULL UNIQUE,\n  beds      INTEGER CHECK (beds > 0)\n);",
  "learn": "n18",
  "check": "SELECT name, UPPER(type) AS type, \"notnull\", pk FROM pragma_table_info('wards') ORDER BY cid;"
 },
 {
  "id": 56,
  "db": "hospital",
  "diff": "Medium",
  "tags": [
   "Create",
   "Insert",
   "Constraint"
  ],
  "q": "Create the wards table (ward_id INTEGER PRIMARY KEY, ward_name TEXT NOT NULL, beds INTEGER) and insert three wards: (1, 'Cardiac', 20), (2, 'Maternity', 16), (3, 'Pediatric', 12).",
  "hint": "One CREATE TABLE, then one INSERT with three rows of VALUES.",
  "sol": "CREATE TABLE wards (ward_id INTEGER PRIMARY KEY, ward_name TEXT NOT NULL, beds INTEGER);\nINSERT INTO wards VALUES (1, 'Cardiac', 20), (2, 'Maternity', 16), (3, 'Pediatric', 12);",
  "learn": "n02",
  "check": "SELECT ward_id, ward_name, beds FROM wards ORDER BY ward_id;"
 },
 {
  "id": 57,
  "db": "hospital",
  "diff": "Medium",
  "tags": [
   "Create",
   "Date"
  ],
  "q": "Create a new table admissions_2023 holding a copy of every admission from 2023 (all columns).",
  "hint": "CREATE TABLE … AS SELECT … copies the result into a new table.",
  "sol": "CREATE TABLE admissions_2023 AS\nSELECT * FROM admissions\nWHERE admission_date >= '2023-01-01' AND admission_date < '2024-01-01';",
  "learn": "n21",
  "check": "SELECT COUNT(*) AS rows, MIN(admission_date) AS first, MAX(admission_date) AS last FROM admissions_2023;"
 },
 {
  "id": 58,
  "db": "hospital",
  "diff": "Medium",
  "tags": [
   "Index"
  ],
  "q": "Speed up searches by city: create an index named idx_patients_city on patients(city).",
  "hint": "CREATE INDEX name ON table (column);",
  "sol": "CREATE INDEX idx_patients_city ON patients (city);",
  "learn": "n19",
  "check": "SELECT m.name, m.tbl_name, i.name AS column_name FROM sqlite_master m, pragma_index_info(m.name) i WHERE m.type = 'index' AND m.name = 'idx_patients_city';"
 },
 {
  "id": 59,
  "db": "hospital",
  "diff": "Medium",
  "tags": [
   "Alter"
  ],
  "q": "Rename the column specialty in doctors to speciality.",
  "hint": "ALTER TABLE … RENAME COLUMN old TO new;",
  "sol": "ALTER TABLE doctors RENAME COLUMN specialty TO speciality;",
  "learn": "n02",
  "check": "SELECT name FROM pragma_table_info('doctors') ORDER BY cid;"
 },
 {
  "id": 60,
  "db": "hospital",
  "diff": "Hard",
  "tags": [
   "Join",
   "Group By",
   "Min",
   "Max"
  ],
  "q": "For every doctor show doctor_id, full name (doctor), the first admission they attended (first_admission) and the latest one (last_admission).",
  "hint": "MIN and MAX of admission_date, grouped by doctor.",
  "sol": "SELECT d.doctor_id, d.first_name || ' ' || d.last_name AS doctor,\n       MIN(a.admission_date) AS first_admission, MAX(a.admission_date) AS last_admission\nFROM doctors d\nJOIN admissions a ON a.attending_doctor_id = d.doctor_id\nGROUP BY d.doctor_id;",
  "learn": "n08"
 },
 {
  "id": 61,
  "db": "hospital",
  "diff": "Hard",
  "tags": [
   "Window",
   "Date",
   "Order By"
  ],
  "q": "Find readmissions: show patient_id, admission_date and days_since_last (days since that patient's previous admission) where it is under 30 days. Sort by patient_id, admission_date.",
  "hint": "LAG(admission_date) OVER (PARTITION BY patient_id ORDER BY admission_date), then filter in an outer query.",
  "sol": "SELECT patient_id, admission_date, days_since_last\nFROM (\n  SELECT patient_id, admission_date,\n         CAST(julianday(admission_date)\n            - julianday(LAG(admission_date) OVER (PARTITION BY patient_id ORDER BY admission_date)) AS INTEGER) AS days_since_last\n  FROM admissions\n)\nWHERE days_since_last < 30\nORDER BY patient_id, admission_date;",
  "learn": "n15"
 },
 {
  "id": 62,
  "db": "hospital",
  "diff": "Hard",
  "tags": [
   "Window",
   "Join",
   "Order By"
  ],
  "q": "Rank provinces by number of patients: province_name, patients and rnk (DENSE_RANK, most patients = 1). Sort by rnk, then province_name.",
  "hint": "Aggregate first, then DENSE_RANK() OVER (ORDER BY COUNT(*) DESC).",
  "sol": "SELECT pn.province_name, COUNT(*) AS patients,\n       DENSE_RANK() OVER (ORDER BY COUNT(*) DESC) AS rnk\nFROM patients p\nJOIN province_names pn ON pn.province_id = p.province_id\nGROUP BY pn.province_name\nORDER BY rnk, pn.province_name;",
  "learn": "n15"
 },
 {
  "id": 63,
  "db": "hospital",
  "diff": "Hard",
  "tags": [
   "Window",
   "Date",
   "Order By"
  ],
  "q": "For 2022, show each month (YYYY-MM), its admissions (total) and the running total for the year (running_total), in month order.",
  "hint": "SUM(COUNT(*)) OVER (ORDER BY month).",
  "sol": "SELECT strftime('%Y-%m', admission_date) AS month, COUNT(*) AS total,\n       SUM(COUNT(*)) OVER (ORDER BY strftime('%Y-%m', admission_date)) AS running_total\nFROM admissions\nWHERE admission_date >= '2022-01-01' AND admission_date < '2023-01-01'\nGROUP BY month\nORDER BY month;",
  "learn": "n15"
 },
 {
  "id": 64,
  "db": "hospital",
  "diff": "Hard",
  "tags": [
   "Window",
   "Group By",
   "Order By"
  ],
  "q": "For each diagnosis, show the doctor_id who treated it most often and that count (times). Keep ties. Sort by diagnosis, then doctor_id.",
  "hint": "Count per (diagnosis, doctor), then RANK() OVER (PARTITION BY diagnosis ORDER BY count DESC) = 1.",
  "sol": "SELECT diagnosis, attending_doctor_id AS doctor_id, times\nFROM (\n  SELECT diagnosis, attending_doctor_id, COUNT(*) AS times,\n         RANK() OVER (PARTITION BY diagnosis ORDER BY COUNT(*) DESC) AS rk\n  FROM admissions\n  GROUP BY diagnosis, attending_doctor_id\n)\nWHERE rk = 1\nORDER BY diagnosis, doctor_id;",
  "learn": "n15"
 },
 {
  "id": 65,
  "db": "hospital",
  "diff": "Hard",
  "tags": [
   "Window",
   "Group By"
  ],
  "q": "Show each gender and its share of all patients as a percentage rounded to 2 decimals (pct).",
  "hint": "COUNT(*) per gender divided by SUM(COUNT(*)) OVER ().",
  "sol": "SELECT gender, ROUND(100.0 * COUNT(*) / SUM(COUNT(*)) OVER (), 2) AS pct\nFROM patients\nGROUP BY gender;",
  "learn": "n15"
 },
 {
  "id": 66,
  "db": "hospital",
  "diff": "Hard",
  "tags": [
   "Window",
   "Subquery"
  ],
  "q": "Show patients who weigh more than the average for their own city: patient_id, city, weight and city_avg (1 decimal) — only for the city of Moncton.",
  "hint": "AVG(weight) OVER (PARTITION BY city) in a subquery, then compare.",
  "sol": "SELECT patient_id, city, weight, ROUND(city_avg, 1) AS city_avg\nFROM (SELECT patient_id, city, weight, AVG(weight) OVER (PARTITION BY city) AS city_avg FROM patients)\nWHERE city = 'Moncton' AND weight > city_avg;",
  "learn": "n15"
 },
 {
  "id": 67,
  "db": "hospital",
  "diff": "Hard",
  "tags": [
   "Window",
   "Date",
   "Order By"
  ],
  "q": "Show each year, its total admissions (admissions) and the change from the previous year (change), in year order.",
  "hint": "Group by year, then LAG(COUNT(*)) OVER (ORDER BY year).",
  "sol": "SELECT strftime('%Y', admission_date) AS year, COUNT(*) AS admissions,\n       COUNT(*) - LAG(COUNT(*)) OVER (ORDER BY strftime('%Y', admission_date)) AS change\nFROM admissions\nGROUP BY year\nORDER BY year;",
  "learn": "n16"
 },
 {
  "id": 68,
  "db": "hospital",
  "diff": "Hard",
  "tags": [
   "Case",
   "Group By",
   "Order By"
  ],
  "q": "Pivot patients by gender: one row per province_id with columns male and female (counts). Sort by province_id.",
  "hint": "SUM(CASE WHEN gender = 'M' THEN 1 ELSE 0 END) per column.",
  "sol": "SELECT province_id,\n       SUM(CASE WHEN gender = 'M' THEN 1 ELSE 0 END) AS male,\n       SUM(CASE WHEN gender = 'F' THEN 1 ELSE 0 END) AS female\nFROM patients\nGROUP BY province_id\nORDER BY province_id;",
  "learn": "n13"
 },
 {
  "id": 69,
  "db": "hospital",
  "diff": "Hard",
  "tags": [
   "Window",
   "Join"
  ],
  "q": "For patients from Brampton, show their most recent admission: patient_id, first_name, admission_date and diagnosis.",
  "hint": "ROW_NUMBER() OVER (PARTITION BY patient_id ORDER BY admission_date DESC) = 1.",
  "sol": "SELECT p.patient_id, p.first_name, a.admission_date, a.diagnosis\nFROM patients p\nJOIN (SELECT *, ROW_NUMBER() OVER (PARTITION BY patient_id ORDER BY admission_date DESC) AS rn FROM admissions) a\n  ON a.patient_id = p.patient_id AND a.rn = 1\nWHERE p.city = 'Brampton';",
  "learn": "n16"
 },
 {
  "id": 70,
  "db": "hospital",
  "diff": "Hard",
  "tags": [
   "Group By",
   "Having",
   "Order By"
  ],
  "q": "Show patients admitted more than once for the same diagnosis: patient_id, diagnosis and times. Sort by patient_id, diagnosis.",
  "hint": "GROUP BY patient_id, diagnosis HAVING COUNT(*) > 1.",
  "sol": "SELECT patient_id, diagnosis, COUNT(*) AS times\nFROM admissions\nGROUP BY patient_id, diagnosis\nHAVING COUNT(*) > 1\nORDER BY patient_id, diagnosis;",
  "learn": "n08"
 },
 {
  "id": 71,
  "db": "hospital",
  "diff": "Hard",
  "tags": [
   "Window",
   "CTE",
   "Order By"
  ],
  "q": "For each year from 2021 to 2023, show the top 3 diagnoses by number of admissions: year, diagnosis, total. Break ties by diagnosis A to Z. Sort by year, then total high to low, then diagnosis.",
  "hint": "Count per (year, diagnosis) in a CTE, then ROW_NUMBER() OVER (PARTITION BY year ORDER BY total DESC, diagnosis) <= 3.",
  "sol": "WITH c AS (\n  SELECT strftime('%Y', admission_date) AS year, diagnosis, COUNT(*) AS total\n  FROM admissions\n  WHERE admission_date >= '2021-01-01' AND admission_date < '2024-01-01'\n  GROUP BY year, diagnosis\n)\nSELECT year, diagnosis, total\nFROM (SELECT *, ROW_NUMBER() OVER (PARTITION BY year ORDER BY total DESC, diagnosis) AS rn FROM c)\nWHERE rn <= 3\nORDER BY year, total DESC, diagnosis;",
  "learn": "n16"
 },
 {
  "id": 72,
  "db": "hospital",
  "diff": "Hard",
  "tags": [
   "Case",
   "Date",
   "Group By",
   "Order By"
  ],
  "q": "Show admissions per day of the week: weekday (Mon, Tue, …) and total, ordered Monday to Sunday.",
  "hint": "strftime('%w') gives 0 = Sunday … 6 = Saturday. Map it with CASE and sort with a second CASE.",
  "sol": "SELECT CASE strftime('%w', admission_date)\n         WHEN '1' THEN 'Mon' WHEN '2' THEN 'Tue' WHEN '3' THEN 'Wed' WHEN '4' THEN 'Thu'\n         WHEN '5' THEN 'Fri' WHEN '6' THEN 'Sat' ELSE 'Sun' END AS weekday,\n       COUNT(*) AS total\nFROM admissions\nGROUP BY strftime('%w', admission_date)\nORDER BY (CAST(strftime('%w', admission_date) AS INTEGER) + 6) % 7;",
  "learn": "n14"
 },
 {
  "id": 73,
  "db": "hospital",
  "diff": "Hard",
  "tags": [
   "Recursive",
   "CTE",
   "Join",
   "Order By"
  ],
  "q": "Using a recursive CTE, list every month of 2019 (YYYY-MM) with the number of admissions that month (total), including months with none, in month order.",
  "hint": "Recursive CTE from '2019-01-01' adding '+1 month', then LEFT JOIN admissions on the month.",
  "sol": "WITH RECURSIVE m(d) AS (\n  SELECT '2019-01-01'\n  UNION ALL\n  SELECT date(d, '+1 month') FROM m WHERE d < '2019-12-01'\n)\nSELECT strftime('%Y-%m', m.d) AS month, COUNT(a.patient_id) AS total\nFROM m\nLEFT JOIN admissions a ON strftime('%Y-%m', a.admission_date) = strftime('%Y-%m', m.d)\nGROUP BY m.d\nORDER BY m.d;",
  "learn": "n12"
 },
 {
  "id": 74,
  "db": "hospital",
  "diff": "Hard",
  "tags": [
   "Join",
   "Group By",
   "Having"
  ],
  "q": "Show doctors who have treated patients from at least 10 different provinces: doctor_id, last_name and provinces.",
  "hint": "Join admissions → patients, COUNT(DISTINCT province_id) per doctor.",
  "sol": "SELECT d.doctor_id, d.last_name, COUNT(DISTINCT p.province_id) AS provinces\nFROM doctors d\nJOIN admissions a ON a.attending_doctor_id = d.doctor_id\nJOIN patients p   ON p.patient_id = a.patient_id\nGROUP BY d.doctor_id, d.last_name\nHAVING COUNT(DISTINCT p.province_id) >= 10;",
  "learn": "n08"
 },
 {
  "id": 75,
  "db": "hospital",
  "diff": "Hard",
  "tags": [
   "Window",
   "Lead",
   "Order By"
  ],
  "q": "For patients living in Moncton, show patient_id, admission_date and the date of that patient's next admission (next_admission). Sort by patient_id, admission_date.",
  "hint": "LEAD(admission_date) OVER (PARTITION BY patient_id ORDER BY admission_date).",
  "sol": "SELECT a.patient_id, a.admission_date,\n       LEAD(a.admission_date) OVER (PARTITION BY a.patient_id ORDER BY a.admission_date) AS next_admission\nFROM admissions a\nJOIN patients p ON p.patient_id = a.patient_id\nWHERE p.city = 'Moncton'\nORDER BY a.patient_id, a.admission_date;",
  "learn": "n15"
 },
 {
  "id": 76,
  "db": "hospital",
  "diff": "Hard",
  "tags": [
   "Window",
   "Ntile",
   "Order By"
  ],
  "q": "Split the patients of Halifax into 4 weight groups with NTILE: patient_id, weight and quartile (lightest = 1; ties by patient_id). Sort by weight, then patient_id.",
  "hint": "NTILE(4) OVER (ORDER BY weight, patient_id).",
  "sol": "SELECT patient_id, weight,\n       NTILE(4) OVER (ORDER BY weight, patient_id) AS quartile\nFROM patients\nWHERE city = 'Halifax'\nORDER BY weight, patient_id;",
  "learn": "n15"
 },
 {
  "id": 77,
  "db": "hospital",
  "diff": "Hard",
  "tags": [
   "View",
   "Join",
   "Group By"
  ],
  "q": "Create a view v_patient_admissions with patient_id, first_name and admissions (number of admissions), for patients with at least one admission.",
  "hint": "CREATE VIEW name AS SELECT … — the SELECT joins patients to admissions and groups.",
  "sol": "CREATE VIEW v_patient_admissions AS\nSELECT p.patient_id, p.first_name, COUNT(*) AS admissions\nFROM patients p\nJOIN admissions a ON a.patient_id = p.patient_id\nGROUP BY p.patient_id, p.first_name;",
  "learn": "n21",
  "check": "SELECT patient_id, first_name, admissions FROM v_patient_admissions WHERE patient_id <= 25 ORDER BY patient_id;"
 },
 {
  "id": 78,
  "db": "hospital",
  "diff": "Hard",
  "tags": [
   "Trigger",
   "Create",
   "Insert"
  ],
  "q": "Create a table admission_log (patient_id INT, diagnosis TEXT) and a trigger trg_log_admission that, after every INSERT on admissions, adds that row's patient_id and diagnosis to admission_log. Then test it by admitting patient 5 on '2024-01-02' with 'Flu' under doctor 3.",
  "hint": "Inside the trigger body, NEW.column refers to the row just inserted.",
  "sol": "CREATE TABLE admission_log (patient_id INT, diagnosis TEXT);\nCREATE TRIGGER trg_log_admission AFTER INSERT ON admissions\nBEGIN\n  INSERT INTO admission_log VALUES (NEW.patient_id, NEW.diagnosis);\nEND;\nINSERT INTO admissions VALUES (5, '2024-01-02', NULL, 'Flu', 3);",
  "learn": "n21",
  "check": "SELECT (SELECT COUNT(*) FROM sqlite_master WHERE type = 'trigger' AND name = 'trg_log_admission') AS trigger_exists, patient_id, diagnosis FROM admission_log;"
 },
 {
  "id": 79,
  "db": "northwind",
  "diff": "Easy",
  "tags": [
   "Where",
   "Order By"
  ],
  "q": "Show product_name and unit_price of products priced above 50, most expensive first.",
  "hint": "WHERE unit_price > 50 ORDER BY unit_price DESC.",
  "sol": "SELECT product_name, unit_price\nFROM products\nWHERE unit_price > 50\nORDER BY unit_price DESC;",
  "learn": "n05"
 },
 {
  "id": 80,
  "db": "northwind",
  "diff": "Easy",
  "tags": [
   "Where"
  ],
  "q": "Show company_name, contact_name and city of customers in Germany.",
  "hint": "Filter on country.",
  "sol": "SELECT company_name, contact_name, city\nFROM customers\nWHERE country = 'Germany';",
  "learn": "n05"
 },
 {
  "id": 81,
  "db": "northwind",
  "diff": "Easy",
  "tags": [
   "Where"
  ],
  "q": "Show the product_name of every discontinued product (discontinued = 1).",
  "hint": "Flags are stored as 0 / 1.",
  "sol": "SELECT product_name\nFROM products\nWHERE discontinued = 1;",
  "learn": "n05"
 },
 {
  "id": 82,
  "db": "northwind",
  "diff": "Easy",
  "tags": [
   "Count"
  ],
  "q": "How many orders were shipped to France? Return one column orders_to_france.",
  "hint": "Count rows where ship_country = 'France'.",
  "sol": "SELECT COUNT(*) AS orders_to_france\nFROM orders\nWHERE ship_country = 'France';",
  "learn": "n08"
 },
 {
  "id": 83,
  "db": "northwind",
  "diff": "Easy",
  "tags": [
   "Order By"
  ],
  "q": "Show first_name, last_name and title of all employees, sorted by last_name.",
  "hint": "ORDER BY last_name.",
  "sol": "SELECT first_name, last_name, title\nFROM employees\nORDER BY last_name;",
  "learn": "n07"
 },
 {
  "id": 84,
  "db": "northwind",
  "diff": "Easy",
  "tags": [
   "Where"
  ],
  "q": "Show product_name, units_in_stock and reorder_level of products whose stock is below their reorder level.",
  "hint": "Compare two columns: units_in_stock < reorder_level.",
  "sol": "SELECT product_name, units_in_stock, reorder_level\nFROM products\nWHERE units_in_stock < reorder_level;",
  "learn": "n05"
 },
 {
  "id": 85,
  "db": "northwind",
  "diff": "Easy",
  "tags": [
   "Distinct",
   "Order By"
  ],
  "q": "Show every distinct ship_country, A to Z.",
  "hint": "DISTINCT + ORDER BY.",
  "sol": "SELECT DISTINCT ship_country\nFROM orders\nORDER BY ship_country;",
  "learn": "n07"
 },
 {
  "id": 86,
  "db": "northwind",
  "diff": "Easy",
  "tags": [
   "Order By",
   "Limit"
  ],
  "q": "Show order_id and freight of the 10 orders with the highest freight cost, highest first (ties by order_id).",
  "hint": "ORDER BY freight DESC LIMIT 10.",
  "sol": "SELECT order_id, freight\nFROM orders\nORDER BY freight DESC, order_id\nLIMIT 10;",
  "learn": "n07"
 },
 {
  "id": 87,
  "db": "northwind",
  "diff": "Easy",
  "tags": [
   "Null"
  ],
  "q": "Show company_name and phone of customers who have no fax number.",
  "hint": "fax IS NULL.",
  "sol": "SELECT company_name, phone\nFROM customers\nWHERE fax IS NULL;",
  "learn": "n06"
 },
 {
  "id": 88,
  "db": "northwind",
  "diff": "Easy",
  "tags": [
   "Date",
   "Count"
  ],
  "q": "How many orders were placed in 2017? Return one column orders_2017. (This copy of Northwind covers July 2016 – May 2018.)",
  "hint": "Filter order_date to 2017.",
  "sol": "SELECT COUNT(*) AS orders_2017\nFROM orders\nWHERE order_date >= '2017-01-01' AND order_date < '2018-01-01';",
  "learn": "n14"
 },
 {
  "id": 89,
  "db": "northwind",
  "diff": "Easy",
  "tags": [
   "Cross Join",
   "Order By"
  ],
  "q": "Build every combination of shipper and product category: shipper company_name (shipper) and category_name. Sort by shipper, then category_name.",
  "hint": "CROSS JOIN pairs every row of one table with every row of the other.",
  "sol": "SELECT s.company_name AS shipper, c.category_name\nFROM shippers s\nCROSS JOIN categories c\nORDER BY shipper, c.category_name;",
  "learn": "n09"
 },
 {
  "id": 90,
  "db": "northwind",
  "diff": "Easy",
  "tags": [
   "String"
  ],
  "q": "For customers in Mexico, show customer_id, phone and the phone with '(', ')', ' ', '-' and '.' removed (digits).",
  "hint": "Nest REPLACE calls, one per character.",
  "sol": "SELECT customer_id, phone,\n       REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(phone, '(', ''), ')', ''), ' ', ''), '-', ''), '.', '') AS digits\nFROM customers\nWHERE country = 'Mexico';",
  "learn": "n14"
 },
 {
  "id": 91,
  "db": "northwind",
  "diff": "Easy",
  "tags": [
   "In",
   "Subquery",
   "Order By"
  ],
  "q": "Show order_id and order_date of orders shipped by 'Federal Shipping' in April 2018, using IN with a subquery on shippers. Sort by order_id.",
  "hint": "ship_via IN (SELECT shipper_id FROM shippers WHERE company_name = …).",
  "sol": "SELECT order_id, order_date\nFROM orders\nWHERE ship_via IN (SELECT shipper_id FROM shippers WHERE company_name = 'Federal Shipping')\n  AND order_date >= '2018-04-01' AND order_date < '2018-05-01'\nORDER BY order_id;",
  "learn": "n11"
 },
 {
  "id": 92,
  "db": "northwind",
  "diff": "Easy",
  "tags": [
   "Insert"
  ],
  "q": "Add a new shipper: shipper_id 4, company_name 'Blue Dart Express', phone '(91) 40-5555-0101'.",
  "hint": "INSERT INTO shippers VALUES (…);",
  "sol": "INSERT INTO shippers (shipper_id, company_name, phone)\nVALUES (4, 'Blue Dart Express', '(91) 40-5555-0101');",
  "learn": "n02",
  "check": "SELECT shipper_id, company_name, phone FROM shippers ORDER BY shipper_id;"
 },
 {
  "id": 93,
  "db": "northwind",
  "diff": "Easy",
  "tags": [
   "Update"
  ],
  "q": "Mark every product with no units in stock as discontinued (discontinued = 1).",
  "hint": "UPDATE … SET discontinued = 1 WHERE units_in_stock = 0.",
  "sol": "UPDATE products\nSET discontinued = 1\nWHERE units_in_stock = 0;",
  "learn": "n02",
  "check": "SELECT product_id, discontinued FROM products WHERE units_in_stock = 0 OR discontinued = 1 ORDER BY product_id;"
 },
 {
  "id": 94,
  "db": "northwind",
  "diff": "Easy",
  "tags": [
   "Drop"
  ],
  "q": "The employee_territories table is no longer needed. Drop it.",
  "hint": "DROP TABLE … (add IF EXISTS to avoid an error when it is already gone).",
  "sol": "DROP TABLE employee_territories;",
  "learn": "n02",
  "check": "SELECT COUNT(*) AS still_exists FROM sqlite_master WHERE type = 'table' AND name = 'employee_territories';"
 },
 {
  "id": 95,
  "db": "northwind",
  "diff": "Medium",
  "tags": [
   "Join",
   "Group By",
   "Order By"
  ],
  "q": "Show each category_name and how many products it has (products), most first; ties by name.",
  "hint": "Join products to categories and count.",
  "sol": "SELECT c.category_name, COUNT(*) AS products\nFROM products p\nJOIN categories c ON c.category_id = p.category_id\nGROUP BY c.category_name\nORDER BY products DESC, c.category_name;",
  "learn": "n09"
 },
 {
  "id": 96,
  "db": "northwind",
  "diff": "Medium",
  "tags": [
   "Join",
   "Group By",
   "Math",
   "Order By"
  ],
  "q": "For orders by customer 'ALFKI', show order_id and the order total after discount, rounded to 2 decimals (total). Sort by order_id.",
  "hint": "SUM(unit_price * quantity * (1 - discount)) from order_details.",
  "sol": "SELECT o.order_id, ROUND(SUM(od.unit_price * od.quantity * (1 - od.discount)), 2) AS total\nFROM orders o\nJOIN order_details od ON od.order_id = o.order_id\nWHERE o.customer_id = 'ALFKI'\nGROUP BY o.order_id\nORDER BY o.order_id;",
  "learn": "n09"
 },
 {
  "id": 97,
  "db": "northwind",
  "diff": "Medium",
  "tags": [
   "Join",
   "Group By",
   "Order By"
  ],
  "q": "Show each employee's full name (employee) and how many orders they handled (orders), most first.",
  "hint": "Join orders to employees, group by employee.",
  "sol": "SELECT e.first_name || ' ' || e.last_name AS employee, COUNT(*) AS orders\nFROM orders o\nJOIN employees e ON e.employee_id = o.employee_id\nGROUP BY e.employee_id\nORDER BY orders DESC;",
  "learn": "n09"
 },
 {
  "id": 98,
  "db": "northwind",
  "diff": "Medium",
  "tags": [
   "Join",
   "Group By",
   "Having",
   "Order By"
  ],
  "q": "Show company_name of customers who placed at least 20 orders, with the number of orders (orders), most first.",
  "hint": "HAVING COUNT(*) >= 20.",
  "sol": "SELECT c.company_name, COUNT(*) AS orders\nFROM orders o\nJOIN customers c ON c.customer_id = o.customer_id\nGROUP BY c.customer_id\nHAVING COUNT(*) >= 20\nORDER BY orders DESC, c.company_name;",
  "learn": "n08"
 },
 {
  "id": 99,
  "db": "northwind",
  "diff": "Medium",
  "tags": [
   "Date",
   "Group By",
   "Order By"
  ],
  "q": "Show each year (year) and the number of orders placed (orders), in year order.",
  "hint": "strftime('%Y', order_date).",
  "sol": "SELECT strftime('%Y', order_date) AS year, COUNT(*) AS orders\nFROM orders\nGROUP BY year\nORDER BY year;",
  "learn": "n14"
 },
 {
  "id": 100,
  "db": "northwind",
  "diff": "Medium",
  "tags": [
   "Join",
   "Date",
   "Group By"
  ],
  "q": "For each shipper, show company_name and the average days from order to shipment rounded to 1 decimal (avg_days). Ignore unshipped orders.",
  "hint": "orders.ship_via = shippers.shipper_id; julianday difference.",
  "sol": "SELECT s.company_name, ROUND(AVG(julianday(o.shipped_date) - julianday(o.order_date)), 1) AS avg_days\nFROM orders o\nJOIN shippers s ON s.shipper_id = o.ship_via\nWHERE o.shipped_date IS NOT NULL\nGROUP BY s.company_name;",
  "learn": "n14"
 },
 {
  "id": 101,
  "db": "northwind",
  "diff": "Medium",
  "tags": [
   "Join",
   "Group By",
   "Order By"
  ],
  "q": "Show each supplier country and how many products come from it (products), most first; ties by country.",
  "hint": "Join products to suppliers.",
  "sol": "SELECT s.country, COUNT(*) AS products\nFROM products p\nJOIN suppliers s ON s.supplier_id = p.supplier_id\nGROUP BY s.country\nORDER BY products DESC, s.country;",
  "learn": "n09"
 },
 {
  "id": 102,
  "db": "northwind",
  "diff": "Medium",
  "tags": [
   "Date",
   "Order By"
  ],
  "q": "Show orders that shipped late: order_id, required_date, shipped_date and days_late. Most days late first, then by order_id.",
  "hint": "shipped_date > required_date; julianday difference.",
  "sol": "SELECT order_id, required_date, shipped_date,\n       CAST(julianday(shipped_date) - julianday(required_date) AS INTEGER) AS days_late\nFROM orders\nWHERE shipped_date > required_date\nORDER BY days_late DESC, order_id;",
  "learn": "n14"
 },
 {
  "id": 103,
  "db": "northwind",
  "diff": "Medium",
  "tags": [
   "Join"
  ],
  "q": "Show every employee's full name (employee) and their manager's full name (manager). The top manager has no manager.",
  "hint": "Self LEFT JOIN on reports_to = employee_id.",
  "sol": "SELECT e.first_name || ' ' || e.last_name AS employee,\n       m.first_name || ' ' || m.last_name AS manager\nFROM employees e\nLEFT JOIN employees m ON m.employee_id = e.reports_to;",
  "learn": "n09"
 },
 {
  "id": 104,
  "db": "northwind",
  "diff": "Medium",
  "tags": [
   "Exists",
   "Null"
  ],
  "q": "Show company_name of customers who have never placed an order.",
  "hint": "NOT EXISTS against orders.",
  "sol": "SELECT company_name\nFROM customers c\nWHERE NOT EXISTS (SELECT 1 FROM orders o WHERE o.customer_id = c.customer_id);",
  "learn": "n11"
 },
 {
  "id": 105,
  "db": "northwind",
  "diff": "Medium",
  "tags": [
   "Join",
   "Group By",
   "Math",
   "Order By"
  ],
  "q": "Show each category_name and its revenue after discount rounded to 2 decimals (revenue), highest first.",
  "hint": "order_details → products → categories.",
  "sol": "SELECT c.category_name, ROUND(SUM(od.unit_price * od.quantity * (1 - od.discount)), 2) AS revenue\nFROM order_details od\nJOIN products p   ON p.product_id = od.product_id\nJOIN categories c ON c.category_id = p.category_id\nGROUP BY c.category_name\nORDER BY revenue DESC;",
  "learn": "n09"
 },
 {
  "id": 106,
  "db": "northwind",
  "diff": "Medium",
  "tags": [
   "Subquery"
  ],
  "q": "Show product_name and unit_price of products priced above the average product price, most expensive first (ties by product_name).",
  "hint": "Compare with (SELECT AVG(unit_price) FROM products).",
  "sol": "SELECT product_name, unit_price\nFROM products\nWHERE unit_price > (SELECT AVG(unit_price) FROM products)\nORDER BY unit_price DESC, product_name;",
  "learn": "n11"
 },
 {
  "id": 107,
  "db": "northwind",
  "diff": "Medium",
  "tags": [
   "Right Join",
   "Group By"
  ],
  "q": "Using a RIGHT JOIN from orders to shippers, show every shipper's company_name and how many orders they shipped in April 2018 (orders) — shippers with none still appear with 0.",
  "hint": "orders RIGHT JOIN shippers; put the date filter in the ON clause so unmatched shippers survive.",
  "sol": "SELECT s.company_name, COUNT(o.order_id) AS orders\nFROM orders o\nRIGHT JOIN shippers s\n       ON s.shipper_id = o.ship_via\n      AND o.order_date >= '2018-04-01' AND o.order_date < '2018-05-01'\nGROUP BY s.company_name;",
  "learn": "n09"
 },
 {
  "id": 108,
  "db": "northwind",
  "diff": "Medium",
  "tags": [
   "All/Any",
   "Subquery",
   "Order By"
  ],
  "q": "Show product_name and unit_price of products that cost more than EVERY product in the Seafood category, most expensive first.",
  "hint": "'> ALL (…)' means 'greater than the maximum'. SQLite has no ALL, so compare with MAX.",
  "sol": "SELECT product_name, unit_price\nFROM products\nWHERE unit_price > (SELECT MAX(p.unit_price) FROM products p\n                    JOIN categories c ON c.category_id = p.category_id\n                    WHERE c.category_name = 'Seafood')\nORDER BY unit_price DESC;",
  "learn": "n11"
 },
 {
  "id": 109,
  "db": "northwind",
  "diff": "Medium",
  "tags": [
   "Cast",
   "Math",
   "Order By"
  ],
  "q": "For orders 10248 to 10252, show order_id, freight, freight rounded up (freight_up), rounded down (freight_down) and cast to an integer (freight_int). Sort by order_id.",
  "hint": "CEIL, FLOOR and CAST(… AS INTEGER) — CAST simply drops the decimals.",
  "sol": "SELECT order_id, freight,\n       CEIL(freight) AS freight_up, FLOOR(freight) AS freight_down,\n       CAST(freight AS INTEGER) AS freight_int\nFROM orders\nWHERE order_id BETWEEN 10248 AND 10252\nORDER BY order_id;",
  "learn": "n14"
 },
 {
  "id": 110,
  "db": "northwind",
  "diff": "Medium",
  "tags": [
   "Nullif",
   "Math"
  ],
  "q": "For products with fewer than 20 units in stock, show product_name, units_in_stock, units_on_order and stock_cover = units_in_stock ÷ units_on_order (1 decimal), which must be NULL when nothing is on order.",
  "hint": "Divide by NULLIF(units_on_order, 0) to avoid dividing by zero; multiply by 1.0 for decimals.",
  "sol": "SELECT product_name, units_in_stock, units_on_order,\n       ROUND(1.0 * units_in_stock / NULLIF(units_on_order, 0), 1) AS stock_cover\nFROM products\nWHERE units_in_stock < 20;",
  "learn": "n06"
 },
 {
  "id": 111,
  "db": "northwind",
  "diff": "Medium",
  "tags": [
   "Update",
   "Subquery",
   "Math"
  ],
  "q": "Raise the unit_price of every Beverages product by 10%, rounded to 2 decimals.",
  "hint": "UPDATE products SET unit_price = ROUND(unit_price * 1.10, 2) WHERE category_id = (SELECT category_id FROM categories WHERE category_name = 'Beverages').",
  "sol": "UPDATE products\nSET unit_price = ROUND(unit_price * 1.10, 2)\nWHERE category_id = (SELECT category_id FROM categories WHERE category_name = 'Beverages');",
  "learn": "n02",
  "check": "SELECT product_id, unit_price FROM products WHERE category_id IN (1, 2) ORDER BY product_id;"
 },
 {
  "id": 112,
  "db": "northwind",
  "diff": "Medium",
  "tags": [
   "Create",
   "Insert",
   "Group By",
   "Having"
  ],
  "q": "Create a table vip_customers (customer_id TEXT PRIMARY KEY, orders INTEGER) and fill it with every customer who placed at least 20 orders.",
  "hint": "CREATE TABLE, then INSERT INTO vip_customers SELECT customer_id, COUNT(*) FROM orders GROUP BY customer_id HAVING COUNT(*) >= 20.",
  "sol": "CREATE TABLE vip_customers (customer_id TEXT PRIMARY KEY, orders INTEGER);\nINSERT INTO vip_customers (customer_id, orders)\nSELECT customer_id, COUNT(*)\nFROM orders\nGROUP BY customer_id\nHAVING COUNT(*) >= 20;",
  "learn": "n02",
  "check": "SELECT customer_id, orders FROM vip_customers ORDER BY customer_id;"
 },
 {
  "id": 113,
  "db": "northwind",
  "diff": "Hard",
  "tags": [
   "Join",
   "Group By",
   "Order By",
   "Limit"
  ],
  "q": "Show the top 5 customers by revenue after discount: company_name and revenue (2 decimals), highest first.",
  "hint": "orders → order_details → customers, SUM, ORDER BY, LIMIT 5.",
  "sol": "SELECT c.company_name, ROUND(SUM(od.unit_price * od.quantity * (1 - od.discount)), 2) AS revenue\nFROM orders o\nJOIN order_details od ON od.order_id = o.order_id\nJOIN customers c ON c.customer_id = o.customer_id\nGROUP BY c.customer_id\nORDER BY revenue DESC\nLIMIT 5;",
  "learn": "n09"
 },
 {
  "id": 114,
  "db": "northwind",
  "diff": "Hard",
  "tags": [
   "Window",
   "CTE",
   "Order By"
  ],
  "q": "For each category show its best-selling product by total quantity: category_name, product_name, quantity. Sort by category_name.",
  "hint": "Sum quantity per product in a CTE, RANK within category, keep 1.",
  "sol": "WITH q AS (\n  SELECT c.category_name, p.product_name, SUM(od.quantity) AS quantity\n  FROM order_details od\n  JOIN products p ON p.product_id = od.product_id\n  JOIN categories c ON c.category_id = p.category_id\n  GROUP BY p.product_id\n)\nSELECT category_name, product_name, quantity\nFROM (SELECT *, RANK() OVER (PARTITION BY category_name ORDER BY quantity DESC) AS r FROM q)\nWHERE r = 1\nORDER BY category_name;",
  "learn": "n15"
 },
 {
  "id": 115,
  "db": "northwind",
  "diff": "Hard",
  "tags": [
   "Window",
   "Date",
   "Order By"
  ],
  "q": "For 2017, show each month (YYYY-MM), its revenue after discount (revenue, 2 decimals) and the running total for the year (running_total, 2 decimals), in month order.",
  "hint": "Aggregate by month, then SUM(...) OVER (ORDER BY month).",
  "sol": "WITH m AS (\n  SELECT strftime('%Y-%m', o.order_date) AS month,\n         SUM(od.unit_price * od.quantity * (1 - od.discount)) AS rev\n  FROM orders o JOIN order_details od ON od.order_id = o.order_id\n  WHERE o.order_date >= '2017-01-01' AND o.order_date < '2018-01-01'\n  GROUP BY month\n)\nSELECT month, ROUND(rev, 2) AS revenue, ROUND(SUM(rev) OVER (ORDER BY month), 2) AS running_total\nFROM m\nORDER BY month;",
  "learn": "n15"
 },
 {
  "id": 116,
  "db": "northwind",
  "diff": "Hard",
  "tags": [
   "Window",
   "Join",
   "Group By",
   "Order By"
  ],
  "q": "Rank employees by their sales revenue after discount: employee (full name), revenue (2 decimals) and rnk (DENSE_RANK, highest = 1). Sort by rnk.",
  "hint": "Aggregate per employee, then DENSE_RANK over the sum.",
  "sol": "SELECT e.first_name || ' ' || e.last_name AS employee,\n       ROUND(SUM(od.unit_price * od.quantity * (1 - od.discount)), 2) AS revenue,\n       DENSE_RANK() OVER (ORDER BY SUM(od.unit_price * od.quantity * (1 - od.discount)) DESC) AS rnk\nFROM orders o\nJOIN order_details od ON od.order_id = o.order_id\nJOIN employees e ON e.employee_id = o.employee_id\nGROUP BY e.employee_id\nORDER BY rnk;",
  "learn": "n15"
 },
 {
  "id": 117,
  "db": "northwind",
  "diff": "Hard",
  "tags": [
   "Window",
   "CTE",
   "Order By"
  ],
  "q": "Show each year, its revenue after discount (revenue, 2 decimals) and the growth versus the previous year as a percentage (growth_pct, 1 decimal), in year order.",
  "hint": "Yearly revenue in a CTE, then LAG(revenue).",
  "sol": "WITH y AS (\n  SELECT strftime('%Y', o.order_date) AS year, SUM(od.unit_price * od.quantity * (1 - od.discount)) AS rev\n  FROM orders o JOIN order_details od ON od.order_id = o.order_id\n  GROUP BY year\n)\nSELECT year, ROUND(rev, 2) AS revenue,\n       ROUND(100.0 * (rev - LAG(rev) OVER (ORDER BY year)) / LAG(rev) OVER (ORDER BY year), 1) AS growth_pct\nFROM y\nORDER BY year;",
  "learn": "n16"
 },
 {
  "id": 118,
  "db": "northwind",
  "diff": "Hard",
  "tags": [
   "CTE",
   "Subquery",
   "Order By"
  ],
  "q": "Show customers whose average order value (after discount) is above the average across all orders: company_name and avg_order (2 decimals), highest first.",
  "hint": "Order totals in a CTE; compare each customer's AVG with the overall AVG.",
  "sol": "WITH ot AS (\n  SELECT o.order_id, o.customer_id, SUM(od.unit_price * od.quantity * (1 - od.discount)) AS total\n  FROM orders o JOIN order_details od ON od.order_id = o.order_id\n  GROUP BY o.order_id\n)\nSELECT c.company_name, ROUND(AVG(ot.total), 2) AS avg_order\nFROM ot JOIN customers c ON c.customer_id = ot.customer_id\nGROUP BY c.customer_id\nHAVING AVG(ot.total) > (SELECT AVG(total) FROM ot)\nORDER BY avg_order DESC;",
  "learn": "n12"
 },
 {
  "id": 119,
  "db": "northwind",
  "diff": "Hard",
  "tags": [
   "Recursive",
   "CTE",
   "Order By"
  ],
  "q": "Build the org chart with a recursive CTE: employee name (first + last), level (the top manager is 1) and path ('Top Manager > … > Employee' using first names). Sort by path.",
  "hint": "Anchor: reports_to IS NULL. Recursive part joins employees on reports_to = the CTE's employee_id.",
  "sol": "WITH RECURSIVE org AS (\n  SELECT employee_id, first_name || ' ' || last_name AS employee, 1 AS level, first_name AS path\n  FROM employees WHERE reports_to IS NULL\n  UNION ALL\n  SELECT e.employee_id, e.first_name || ' ' || e.last_name, org.level + 1, org.path || ' > ' || e.first_name\n  FROM employees e JOIN org ON e.reports_to = org.employee_id\n)\nSELECT employee, level, path\nFROM org\nORDER BY path;",
  "learn": "n12"
 },
 {
  "id": 120,
  "db": "northwind",
  "diff": "Hard",
  "tags": [
   "Window",
   "Group By",
   "Order By",
   "Limit"
  ],
  "q": "Show the 5 ship countries with the biggest share of revenue: ship_country and pct (share of total revenue after discount, 1 decimal), biggest first.",
  "hint": "SUM per country divided by SUM(SUM(...)) OVER ().",
  "sol": "SELECT o.ship_country,\n       ROUND(100.0 * SUM(od.unit_price * od.quantity * (1 - od.discount))\n             / SUM(SUM(od.unit_price * od.quantity * (1 - od.discount))) OVER (), 1) AS pct\nFROM orders o JOIN order_details od ON od.order_id = o.order_id\nGROUP BY o.ship_country\nORDER BY pct DESC\nLIMIT 5;",
  "learn": "n15"
 },
 {
  "id": 121,
  "db": "northwind",
  "diff": "Hard",
  "tags": [
   "Window",
   "Join",
   "Order By"
  ],
  "q": "Show products priced above their category's average price: category_name, product_name, unit_price and category_avg (2 decimals). Sort by category_name, then unit_price high to low, then product_name.",
  "hint": "AVG(unit_price) OVER (PARTITION BY category_id) in a subquery.",
  "sol": "SELECT c.category_name, x.product_name, x.unit_price, ROUND(x.cat_avg, 2) AS category_avg\nFROM (SELECT *, AVG(unit_price) OVER (PARTITION BY category_id) AS cat_avg FROM products) x\nJOIN categories c ON c.category_id = x.category_id\nWHERE x.unit_price > x.cat_avg\nORDER BY c.category_name, x.unit_price DESC, x.product_name;",
  "learn": "n15"
 },
 {
  "id": 122,
  "db": "northwind",
  "diff": "Hard",
  "tags": [
   "Case",
   "Join",
   "Group By",
   "Order By"
  ],
  "q": "Pivot order counts by year for each employee: employee last_name with columns y2016, y2017 and y2018. Sort by last_name.",
  "hint": "SUM(CASE WHEN strftime('%Y', order_date) = '2016' THEN 1 ELSE 0 END) per year column.",
  "sol": "SELECT e.last_name,\n       SUM(CASE WHEN strftime('%Y', o.order_date) = '2016' THEN 1 ELSE 0 END) AS y2016,\n       SUM(CASE WHEN strftime('%Y', o.order_date) = '2017' THEN 1 ELSE 0 END) AS y2017,\n       SUM(CASE WHEN strftime('%Y', o.order_date) = '2018' THEN 1 ELSE 0 END) AS y2018\nFROM employees e JOIN orders o ON o.employee_id = e.employee_id\nGROUP BY e.employee_id\nORDER BY e.last_name;",
  "learn": "n13"
 },
 {
  "id": 123,
  "db": "northwind",
  "diff": "Hard",
  "tags": [
   "Window",
   "First Value",
   "Order By"
  ],
  "q": "For Seafood products show product_name, unit_price, the cheapest product's name (cheapest) and the most expensive product's name (priciest) on every row. Sort by unit_price.",
  "hint": "FIRST_VALUE and LAST_VALUE — LAST_VALUE needs the frame ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING.",
  "sol": "SELECT p.product_name, p.unit_price,\n       FIRST_VALUE(p.product_name) OVER w AS cheapest,\n       LAST_VALUE(p.product_name)  OVER w AS priciest\nFROM products p\nJOIN categories c ON c.category_id = p.category_id\nWHERE c.category_name = 'Seafood'\nWINDOW w AS (ORDER BY p.unit_price ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING)\nORDER BY p.unit_price;",
  "learn": "n15"
 },
 {
  "id": 124,
  "db": "northwind",
  "diff": "Hard",
  "tags": [
   "Full Join",
   "CTE",
   "Order By"
  ],
  "q": "Compare where customers and suppliers are: country, customers (count) and suppliers (count) for every country that has either — show 0 where there are none, and ignore customers with no country. Sort by country.",
  "hint": "Aggregate each side in a CTE, FULL OUTER JOIN them on country, COALESCE the gaps.",
  "sol": "WITH c AS (SELECT country, COUNT(*) AS n FROM customers WHERE country IS NOT NULL GROUP BY country),\n     s AS (SELECT country, COUNT(*) AS n FROM suppliers GROUP BY country)\nSELECT COALESCE(c.country, s.country) AS country,\n       COALESCE(c.n, 0) AS customers,\n       COALESCE(s.n, 0) AS suppliers\nFROM c\nFULL OUTER JOIN s ON s.country = c.country\nORDER BY country;",
  "learn": "n09"
 },
 {
  "id": 125,
  "db": "northwind",
  "diff": "Hard",
  "tags": [
   "Delete",
   "Subquery"
  ],
  "q": "Remove every order shipped to Norway together with its order lines. Delete the order lines first, then the orders.",
  "hint": "DELETE FROM order_details WHERE order_id IN (SELECT order_id FROM orders WHERE ship_country = 'Norway'); then delete the orders.",
  "sol": "DELETE FROM order_details\nWHERE order_id IN (SELECT order_id FROM orders WHERE ship_country = 'Norway');\nDELETE FROM orders\nWHERE ship_country = 'Norway';",
  "learn": "n02",
  "check": "SELECT (SELECT COUNT(*) FROM orders) AS orders, (SELECT COUNT(*) FROM order_details) AS order_lines, (SELECT COUNT(*) FROM orders WHERE ship_country = 'Norway') AS norway_left;"
 },
 {
  "id": 126,
  "db": "northwind",
  "diff": "Hard",
  "tags": [
   "Transaction",
   "Update",
   "Delete"
  ],
  "q": "In ONE transaction: add 10 to the freight of every order, set a savepoint named before_delete, delete ALL orders (a mistake), roll back to the savepoint, and commit.",
  "hint": "BEGIN; UPDATE …; SAVEPOINT before_delete; DELETE …; ROLLBACK TO before_delete; COMMIT;",
  "sol": "BEGIN;\nUPDATE orders SET freight = freight + 10;\nSAVEPOINT before_delete;\nDELETE FROM orders;\nROLLBACK TO before_delete;\nCOMMIT;",
  "learn": "n20",
  "check": "SELECT COUNT(*) AS orders, ROUND(SUM(freight), 2) AS total_freight FROM orders;"
 },
 {
  "id": 127,
  "db": "shop",
  "diff": "Easy",
  "tags": [
   "Where"
  ],
  "q": "Show the name and city of every customer from India.",
  "hint": "Filter rows with WHERE on the country column.",
  "sol": "SELECT name, city\nFROM customers\nWHERE country = 'India';",
  "learn": "n05"
 },
 {
  "id": 128,
  "db": "shop",
  "diff": "Easy",
  "tags": [
   "Where"
  ],
  "q": "List the product name and price of all products in the 'Furniture' category.",
  "hint": "Text values go inside single quotes.",
  "sol": "SELECT product_name, price\nFROM products\nWHERE category = 'Furniture';",
  "learn": "n05"
 },
 {
  "id": 129,
  "db": "shop",
  "diff": "Easy",
  "tags": [
   "Null"
  ],
  "q": "Show the name and email of customers who have no phone number.",
  "hint": "Missing values are NULL — compare with IS NULL, not =.",
  "sol": "SELECT name, email\nFROM customers\nWHERE phone IS NULL;",
  "learn": "n06"
 },
 {
  "id": 130,
  "db": "shop",
  "diff": "Easy",
  "tags": [
   "Where",
   "Order By"
  ],
  "q": "Show order_id and amount of orders above 400, largest amount first.",
  "hint": "Filter with WHERE, then ORDER BY amount DESC.",
  "sol": "SELECT order_id, amount\nFROM orders\nWHERE amount > 400\nORDER BY amount DESC;",
  "learn": "n07"
 },
 {
  "id": 131,
  "db": "shop",
  "diff": "Easy",
  "tags": [
   "Like"
  ],
  "q": "Show the names of products that start with the letter 'S'.",
  "hint": "LIKE 'S%' matches text starting with S.",
  "sol": "SELECT product_name\nFROM products\nWHERE product_name LIKE 'S%';",
  "learn": "n05"
 },
 {
  "id": 132,
  "db": "shop",
  "diff": "Easy",
  "tags": [
   "Count"
  ],
  "q": "How many orders have the status 'completed'? Return one column named completed_orders.",
  "hint": "COUNT(*) counts rows; alias it with AS.",
  "sol": "SELECT COUNT(*) AS completed_orders\nFROM orders\nWHERE status = 'completed';",
  "learn": "n08"
 },
 {
  "id": 133,
  "db": "shop",
  "diff": "Easy",
  "tags": [
   "Distinct",
   "Order By"
  ],
  "q": "Show every distinct customer country once, sorted A to Z.",
  "hint": "DISTINCT removes repeated values.",
  "sol": "SELECT DISTINCT country\nFROM customers\nORDER BY country;",
  "learn": "n07"
 },
 {
  "id": 134,
  "db": "shop",
  "diff": "Easy",
  "tags": [
   "Order By",
   "Limit"
  ],
  "q": "Show the name and price of the 5 most expensive products, most expensive first.",
  "hint": "Sort descending, then LIMIT 5.",
  "sol": "SELECT product_name, price\nFROM products\nORDER BY price DESC\nLIMIT 5;",
  "learn": "n07"
 },
 {
  "id": 135,
  "db": "shop",
  "diff": "Easy",
  "tags": [
   "Sum"
  ],
  "q": "Show the total value of all orders in one column named total_revenue.",
  "hint": "SUM() adds up a numeric column.",
  "sol": "SELECT SUM(amount) AS total_revenue\nFROM orders;",
  "learn": "n08"
 },
 {
  "id": 136,
  "db": "shop",
  "diff": "Easy",
  "tags": [
   "Between",
   "Order By"
  ],
  "q": "Show order_id and order_date of orders placed from 2024-03-01 to 2024-04-30 (both included), oldest first.",
  "hint": "BETWEEN includes both end dates. Dates are ISO text, so they compare correctly.",
  "sol": "SELECT order_id, order_date\nFROM orders\nWHERE order_date BETWEEN '2024-03-01' AND '2024-04-30'\nORDER BY order_date;",
  "learn": "n05"
 },
 {
  "id": 137,
  "db": "shop",
  "diff": "Easy",
  "tags": [
   "Where",
   "Order By"
  ],
  "q": "Show the name and salary of everyone in the Engineering department, highest salary first.",
  "hint": "Filter on department, sort on salary DESC.",
  "sol": "SELECT name, salary\nFROM employees\nWHERE department = 'Engineering'\nORDER BY salary DESC;",
  "learn": "n07"
 },
 {
  "id": 138,
  "db": "shop",
  "diff": "Easy",
  "tags": [
   "Where",
   "In"
  ],
  "q": "Show the order_id, status and amount of orders that are 'shipped' or 'pending'.",
  "hint": "IN ('a','b') is shorter than two ORs.",
  "sol": "SELECT order_id, status, amount\nFROM orders\nWHERE status IN ('shipped', 'pending');",
  "learn": "n05"
 },
 {
  "id": 139,
  "db": "shop",
  "diff": "Easy",
  "tags": [
   "Offset",
   "Order By"
  ],
  "q": "Show the 6th to 10th most expensive products: product_name and price (ties by product_id). Skip the first 5 with OFFSET.",
  "hint": "ORDER BY price DESC, product_id LIMIT 5 OFFSET 5.",
  "sol": "SELECT product_name, price\nFROM products\nORDER BY price DESC, product_id\nLIMIT 5 OFFSET 5;",
  "learn": "n07"
 },
 {
  "id": 140,
  "db": "shop",
  "diff": "Medium",
  "tags": [
   "Group By",
   "Count",
   "Order By"
  ],
  "q": "Show each country and how many customers it has (column customers). Most customers first; break ties by country A to Z.",
  "hint": "GROUP BY country, COUNT(*), then ORDER BY two keys.",
  "sol": "SELECT country, COUNT(*) AS customers\nFROM customers\nGROUP BY country\nORDER BY customers DESC, country;",
  "learn": "n08"
 },
 {
  "id": 141,
  "db": "shop",
  "diff": "Medium",
  "tags": [
   "Group By",
   "Sum",
   "Count"
  ],
  "q": "For each order status, show the number of orders (orders) and their total amount (total_amount).",
  "hint": "One GROUP BY, two aggregates.",
  "sol": "SELECT status, COUNT(*) AS orders, SUM(amount) AS total_amount\nFROM orders\nGROUP BY status;",
  "learn": "n08"
 },
 {
  "id": 142,
  "db": "shop",
  "diff": "Medium",
  "tags": [
   "Join",
   "Group By",
   "Having"
  ],
  "q": "Show the name of each customer with more than one order, and their number of orders (order_count).",
  "hint": "Join customers to orders, group by customer, filter groups with HAVING.",
  "sol": "SELECT c.name, COUNT(*) AS order_count\nFROM customers c\nJOIN orders o ON o.customer_id = c.customer_id\nGROUP BY c.customer_id, c.name\nHAVING COUNT(*) > 1;",
  "learn": "n09"
 },
 {
  "id": 143,
  "db": "shop",
  "diff": "Medium",
  "tags": [
   "Join"
  ],
  "q": "For every order line show order_id, the customer's name and the product name, sorted by order_id.",
  "hint": "orders → customers and orders → order_items → products: three joins.",
  "sol": "SELECT o.order_id, c.name, p.product_name\nFROM orders o\nJOIN customers c    ON c.customer_id = o.customer_id\nJOIN order_items oi ON oi.order_id   = o.order_id\nJOIN products p     ON p.product_id  = oi.product_id\nORDER BY o.order_id;",
  "learn": "n09"
 },
 {
  "id": 144,
  "db": "shop",
  "diff": "Medium",
  "tags": [
   "Group By",
   "Having",
   "Avg"
  ],
  "q": "Show each product category with its average price rounded to 2 decimals (avg_price), only where the average is above 150.",
  "hint": "Aggregate conditions belong in HAVING.",
  "sol": "SELECT category, ROUND(AVG(price), 2) AS avg_price\nFROM products\nGROUP BY category\nHAVING AVG(price) > 150;",
  "learn": "n08"
 },
 {
  "id": 145,
  "db": "shop",
  "diff": "Medium",
  "tags": [
   "Join",
   "Null"
  ],
  "q": "Show the customer_id and name of customers who have never placed an order.",
  "hint": "LEFT JOIN orders and keep the rows where the order side is NULL.",
  "sol": "SELECT c.customer_id, c.name\nFROM customers c\nLEFT JOIN orders o ON o.customer_id = c.customer_id\nWHERE o.order_id IS NULL;",
  "learn": "n09"
 },
 {
  "id": 146,
  "db": "shop",
  "diff": "Medium",
  "tags": [
   "Join"
  ],
  "q": "Show every employee's name with their manager's name (column manager). Include the CEO, whose manager is empty.",
  "hint": "Self-join employees, as a LEFT JOIN so the CEO stays.",
  "sol": "SELECT e.name, m.name AS manager\nFROM employees e\nLEFT JOIN employees m ON m.employee_id = e.manager_id;",
  "learn": "n09"
 },
 {
  "id": 147,
  "db": "shop",
  "diff": "Medium",
  "tags": [
   "Group By",
   "Sum",
   "Order By"
  ],
  "q": "Show monthly revenue from completed orders: month as YYYY-MM (month) and the total (revenue), in month order.",
  "hint": "strftime('%Y-%m', order_date) gives the month.",
  "sol": "SELECT strftime('%Y-%m', order_date) AS month, SUM(amount) AS revenue\nFROM orders\nWHERE status = 'completed'\nGROUP BY month\nORDER BY month;",
  "learn": "n14"
 },
 {
  "id": 148,
  "db": "shop",
  "diff": "Medium",
  "tags": [
   "Exists",
   "Null"
  ],
  "q": "Show the product_name of products that have never been ordered.",
  "hint": "NOT EXISTS against order_items, or a LEFT JOIN … IS NULL.",
  "sol": "SELECT product_name\nFROM products p\nWHERE NOT EXISTS (SELECT 1 FROM order_items oi WHERE oi.product_id = p.product_id);",
  "learn": "n11"
 },
 {
  "id": 149,
  "db": "shop",
  "diff": "Medium",
  "tags": [
   "Order By",
   "Limit"
  ],
  "q": "Show product_name, profit (price − cost) and margin_pct (profit as % of price, rounded to 1 decimal) for the 5 products with the highest margin, highest first.",
  "hint": "Multiply by 100.0 before dividing to avoid integer division.",
  "sol": "SELECT product_name,\n       price - cost AS profit,\n       ROUND(100.0 * (price - cost) / price, 1) AS margin_pct\nFROM products\nORDER BY margin_pct DESC\nLIMIT 5;",
  "learn": "n14"
 },
 {
  "id": 150,
  "db": "shop",
  "diff": "Medium",
  "tags": [
   "Group By",
   "Having",
   "Avg"
  ],
  "q": "Show department, headcount and average salary rounded to whole number (avg_salary) for departments with at least 5 people.",
  "hint": "COUNT(*) and ROUND(AVG(salary)) with a HAVING filter.",
  "sol": "SELECT department, COUNT(*) AS headcount, ROUND(AVG(salary)) AS avg_salary\nFROM employees\nGROUP BY department\nHAVING COUNT(*) >= 5;",
  "learn": "n08"
 },
 {
  "id": 151,
  "db": "shop",
  "diff": "Medium",
  "tags": [
   "Null",
   "Order By"
  ],
  "q": "For orders that have a ship_date, show order_id and days_to_ship (whole days between order_date and ship_date), longest first, then by order_id.",
  "hint": "julianday(ship_date) - julianday(order_date), cast to INTEGER.",
  "sol": "SELECT order_id,\n       CAST(julianday(ship_date) - julianday(order_date) AS INTEGER) AS days_to_ship\nFROM orders\nWHERE ship_date IS NOT NULL\nORDER BY days_to_ship DESC, order_id;",
  "learn": "n14"
 },
 {
  "id": 152,
  "db": "shop",
  "diff": "Medium",
  "tags": [
   "Upsert",
   "Insert"
  ],
  "q": "In one statement each, upsert two products: product 1 'Wireless Mouse' (Accessories) now costs price 29 / cost 11, and new product 21 'USB Microphone' (Electronics) price 65 / cost 30. Existing rows should be updated, new rows inserted.",
  "hint": "INSERT … VALUES (…), (…) ON CONFLICT(product_id) DO UPDATE SET price = excluded.price, cost = excluded.cost.",
  "sol": "INSERT INTO products (product_id, product_name, category, price, cost)\nVALUES (1, 'Wireless Mouse', 'Accessories', 29, 11),\n       (21, 'USB Microphone', 'Electronics', 65, 30)\nON CONFLICT(product_id) DO UPDATE SET price = excluded.price, cost = excluded.cost;",
  "learn": "n18",
  "check": "SELECT product_id, product_name, category, price, cost FROM products WHERE product_id IN (1, 2, 21) ORDER BY product_id;"
 },
 {
  "id": 153,
  "db": "shop",
  "diff": "Hard",
  "tags": [
   "Window",
   "Order By"
  ],
  "q": "Show the two highest-paid people in each department: department, name, salary. Sort by department, then salary high to low.",
  "hint": "ROW_NUMBER() OVER (PARTITION BY department ORDER BY salary DESC), keep rn <= 2.",
  "sol": "SELECT department, name, salary\nFROM (\n  SELECT department, name, salary,\n         ROW_NUMBER() OVER (PARTITION BY department ORDER BY salary DESC, employee_id) AS rn\n  FROM employees\n)\nWHERE rn <= 2\nORDER BY department, salary DESC;",
  "learn": "n15"
 },
 {
  "id": 154,
  "db": "shop",
  "diff": "Hard",
  "tags": [
   "Window",
   "Sum",
   "Order By"
  ],
  "q": "For completed orders, show order_date, amount and running_total (cumulative sum of amount by date), in date order.",
  "hint": "SUM(amount) OVER (ORDER BY order_date ROWS UNBOUNDED PRECEDING).",
  "sol": "SELECT order_date, amount,\n       SUM(amount) OVER (ORDER BY order_date ROWS UNBOUNDED PRECEDING) AS running_total\nFROM orders\nWHERE status = 'completed'\nORDER BY order_date;",
  "learn": "n15"
 },
 {
  "id": 155,
  "db": "shop",
  "diff": "Hard",
  "tags": [
   "Window",
   "Join",
   "Order By"
  ],
  "q": "Show the 5 customers with the biggest share of completed revenue: name, revenue and pct (share of all completed revenue, 1 decimal), biggest first.",
  "hint": "Aggregate per customer, then divide by SUM(...) OVER ().",
  "sol": "SELECT c.name, SUM(o.amount) AS revenue,\n       ROUND(100.0 * SUM(o.amount) / SUM(SUM(o.amount)) OVER (), 1) AS pct\nFROM orders o\nJOIN customers c ON c.customer_id = o.customer_id\nWHERE o.status = 'completed'\nGROUP BY c.customer_id, c.name\nORDER BY revenue DESC\nLIMIT 5;",
  "learn": "n15"
 },
 {
  "id": 156,
  "db": "shop",
  "diff": "Hard",
  "tags": [
   "Join"
  ],
  "q": "Show the name and salary of employees who earn more than their own manager, with the manager's name (manager) and salary (manager_salary).",
  "hint": "Self-join on manager_id and compare the two salaries.",
  "sol": "SELECT e.name, e.salary, m.name AS manager, m.salary AS manager_salary\nFROM employees e\nJOIN employees m ON m.employee_id = e.manager_id\nWHERE e.salary > m.salary;",
  "learn": "n09"
 },
 {
  "id": 157,
  "db": "shop",
  "diff": "Hard",
  "tags": [
   "Window",
   "Join",
   "Group By",
   "Order By"
  ],
  "q": "For each product category show its best-selling product by revenue (quantity × price): category, product_name, revenue. Sort by category.",
  "hint": "Aggregate per product, rank within category, keep rank 1.",
  "sol": "WITH rev AS (\n  SELECT p.category, p.product_name, SUM(oi.quantity * p.price) AS revenue\n  FROM order_items oi JOIN products p ON p.product_id = oi.product_id\n  GROUP BY p.product_id\n)\nSELECT category, product_name, revenue\nFROM (SELECT *, RANK() OVER (PARTITION BY category ORDER BY revenue DESC) AS r FROM rev)\nWHERE r = 1\nORDER BY category;",
  "learn": "n16"
 },
 {
  "id": 158,
  "db": "shop",
  "diff": "Hard",
  "tags": [
   "Window",
   "Group By",
   "Order By"
  ],
  "q": "Show each month (YYYY-MM) with total order revenue (revenue) and the change from the previous month (change), in month order.",
  "hint": "Aggregate per month in a CTE, then LAG(revenue).",
  "sol": "WITH m AS (\n  SELECT strftime('%Y-%m', order_date) AS month, SUM(amount) AS revenue\n  FROM orders GROUP BY month\n)\nSELECT month, revenue, revenue - LAG(revenue) OVER (ORDER BY month) AS change\nFROM m\nORDER BY month;",
  "learn": "n16"
 },
 {
  "id": 159,
  "db": "shop",
  "diff": "Hard",
  "tags": [
   "Group By",
   "Having"
  ],
  "q": "Find email addresses used by more than one customer. Show email, how many times (n) and the customer ids joined with commas (ids).",
  "hint": "GROUP BY email HAVING COUNT(*) > 1, and GROUP_CONCAT for the ids.",
  "sol": "SELECT email, COUNT(*) AS n, GROUP_CONCAT(customer_id) AS ids\nFROM customers\nGROUP BY email\nHAVING COUNT(*) > 1;",
  "learn": "n24"
 },
 {
  "id": 160,
  "db": "shop",
  "diff": "Hard",
  "tags": [
   "Window"
  ],
  "q": "Show the third-highest distinct salary in the company (column salary).",
  "hint": "DENSE_RANK() treats equal salaries as one rank.",
  "sol": "SELECT DISTINCT salary\nFROM (SELECT salary, DENSE_RANK() OVER (ORDER BY salary DESC) AS r FROM employees)\nWHERE r = 3;",
  "learn": "n15"
 },
 {
  "id": 161,
  "db": "shop",
  "diff": "Hard",
  "tags": [
   "Delete",
   "Subquery",
   "Group By"
  ],
  "q": "Remove duplicate customers that share an email address, keeping the row with the lowest customer_id.",
  "hint": "DELETE … WHERE customer_id NOT IN (SELECT MIN(customer_id) FROM customers GROUP BY email).",
  "sol": "DELETE FROM customers\nWHERE customer_id NOT IN (SELECT MIN(customer_id) FROM customers GROUP BY email);",
  "learn": "n24",
  "check": "SELECT customer_id, email FROM customers ORDER BY customer_id;"
 },
 {
  "id": 162,
  "db": "school",
  "diff": "Easy",
  "tags": [
   "Where"
  ],
  "q": "Show the first_name and last_name of students who live in Hyderabad.",
  "hint": "WHERE city = 'Hyderabad'.",
  "sol": "SELECT first_name, last_name\nFROM students\nWHERE city = 'Hyderabad';",
  "learn": "n05"
 },
 {
  "id": 163,
  "db": "school",
  "diff": "Easy",
  "tags": [
   "Where",
   "Order By"
  ],
  "q": "Show first_name, last_name and birth_date of students born in 2006 or later, youngest first.",
  "hint": "birth_date >= '2006-01-01', ORDER BY birth_date DESC.",
  "sol": "SELECT first_name, last_name, birth_date\nFROM students\nWHERE birth_date >= '2006-01-01'\nORDER BY birth_date DESC;",
  "learn": "n05"
 },
 {
  "id": 164,
  "db": "school",
  "diff": "Easy",
  "tags": [
   "Where"
  ],
  "q": "Show the course_name of every 4-credit course.",
  "hint": "Filter on credits.",
  "sol": "SELECT course_name\nFROM courses\nWHERE credits = 4;",
  "learn": "n05"
 },
 {
  "id": 165,
  "db": "school",
  "diff": "Easy",
  "tags": [
   "Group By",
   "Count"
  ],
  "q": "Show each gender and the number of students (total).",
  "hint": "GROUP BY gender.",
  "sol": "SELECT gender, COUNT(*) AS total\nFROM students\nGROUP BY gender;",
  "learn": "n08"
 },
 {
  "id": 166,
  "db": "school",
  "diff": "Easy",
  "tags": [
   "Where",
   "Order By"
  ],
  "q": "Show first_name, last_name and hire_date of teachers hired before 2015, earliest first.",
  "hint": "hire_date < '2015-01-01'.",
  "sol": "SELECT first_name, last_name, hire_date\nFROM teachers\nWHERE hire_date < '2015-01-01'\nORDER BY hire_date;",
  "learn": "n07"
 },
 {
  "id": 167,
  "db": "school",
  "diff": "Easy",
  "tags": [
   "Null"
  ],
  "q": "Show the student_id, first_name and last_name of students without an email address.",
  "hint": "IS NULL.",
  "sol": "SELECT student_id, first_name, last_name\nFROM students\nWHERE email IS NULL;",
  "learn": "n06"
 },
 {
  "id": 168,
  "db": "school",
  "diff": "Easy",
  "tags": [
   "Max",
   "Min"
  ],
  "q": "Show the highest score (top_score) and lowest score (lowest_score) across all enrollments.",
  "hint": "MAX() and MIN() ignore NULL scores.",
  "sol": "SELECT MAX(score) AS top_score, MIN(score) AS lowest_score\nFROM enrollments;",
  "learn": "n08"
 },
 {
  "id": 169,
  "db": "school",
  "diff": "Easy",
  "tags": [
   "Where",
   "Order By"
  ],
  "q": "Show enrollment_id, student_id and score for scores of 90 or more, highest first, then by enrollment_id.",
  "hint": "Two sort keys keep the order stable for ties.",
  "sol": "SELECT enrollment_id, student_id, score\nFROM enrollments\nWHERE score >= 90\nORDER BY score DESC, enrollment_id;",
  "learn": "n07"
 },
 {
  "id": 170,
  "db": "school",
  "diff": "Easy",
  "tags": [
   "Order By"
  ],
  "q": "Show each student's full name as one column full_name ('First Last'), sorted A to Z.",
  "hint": "Join text with ||, including a space in the middle.",
  "sol": "SELECT first_name || ' ' || last_name AS full_name\nFROM students\nORDER BY full_name;",
  "learn": "n14"
 },
 {
  "id": 171,
  "db": "school",
  "diff": "Easy",
  "tags": [
   "Like"
  ],
  "q": "Show first_name and last_name of students whose last name ends with 'a'.",
  "hint": "LIKE '%a'.",
  "sol": "SELECT first_name, last_name\nFROM students\nWHERE last_name LIKE '%a';",
  "learn": "n05"
 },
 {
  "id": 172,
  "db": "school",
  "diff": "Easy",
  "tags": [
   "Count",
   "Distinct"
  ],
  "q": "How many different cities do students come from? Return one column named cities.",
  "hint": "COUNT(DISTINCT city).",
  "sol": "SELECT COUNT(DISTINCT city) AS cities\nFROM students;",
  "learn": "n08"
 },
 {
  "id": 173,
  "db": "school",
  "diff": "Easy",
  "tags": [
   "Avg"
  ],
  "q": "Show the average teacher salary rounded to a whole number, as avg_salary.",
  "hint": "ROUND(AVG(salary)).",
  "sol": "SELECT ROUND(AVG(salary)) AS avg_salary\nFROM teachers;",
  "learn": "n08"
 },
 {
  "id": 174,
  "db": "school",
  "diff": "Easy",
  "tags": [
   "Delete",
   "Exists"
  ],
  "q": "Delete the students who are not enrolled in any course.",
  "hint": "DELETE FROM students WHERE NOT EXISTS (SELECT 1 FROM enrollments e WHERE e.student_id = students.student_id).",
  "sol": "DELETE FROM students\nWHERE NOT EXISTS (SELECT 1 FROM enrollments e WHERE e.student_id = students.student_id);",
  "learn": "n02",
  "check": "SELECT COUNT(*) AS students, MIN(student_id) AS first_id, MAX(student_id) AS last_id FROM students;"
 },
 {
  "id": 175,
  "db": "school",
  "diff": "Medium",
  "tags": [
   "Join",
   "Group By",
   "Avg",
   "Order By"
  ],
  "q": "Show each course_name with its average score rounded to 1 decimal (avg_score), highest first.",
  "hint": "Join enrollments to courses and group by course.",
  "sol": "SELECT c.course_name, ROUND(AVG(e.score), 1) AS avg_score\nFROM enrollments e\nJOIN courses c ON c.course_id = e.course_id\nGROUP BY c.course_id, c.course_name\nORDER BY avg_score DESC;",
  "learn": "n08"
 },
 {
  "id": 176,
  "db": "school",
  "diff": "Medium",
  "tags": [
   "Group By",
   "Having",
   "Order By"
  ],
  "q": "Show cities with at least 5 students and their student count (students), most first, then city A to Z.",
  "hint": "HAVING COUNT(*) >= 5.",
  "sol": "SELECT city, COUNT(*) AS students\nFROM students\nGROUP BY city\nHAVING COUNT(*) >= 5\nORDER BY students DESC, city;",
  "learn": "n08"
 },
 {
  "id": 177,
  "db": "school",
  "diff": "Medium",
  "tags": [
   "Join",
   "Group By",
   "Count"
  ],
  "q": "Show each teacher's full name (teacher) and how many courses they teach (courses). Include teachers with no course.",
  "hint": "LEFT JOIN courses so every teacher appears; COUNT(c.course_id).",
  "sol": "SELECT t.first_name || ' ' || t.last_name AS teacher, COUNT(c.course_id) AS courses\nFROM teachers t\nLEFT JOIN courses c ON c.teacher_id = t.teacher_id\nGROUP BY t.teacher_id;",
  "learn": "n09"
 },
 {
  "id": 178,
  "db": "school",
  "diff": "Medium",
  "tags": [
   "Join",
   "Group By",
   "Having"
  ],
  "q": "Show student_id, first_name and the number of enrollments (enrollments) for students enrolled in more than 4 courses.",
  "hint": "Group enrollments per student and filter with HAVING.",
  "sol": "SELECT s.student_id, s.first_name, COUNT(*) AS enrollments\nFROM students s\nJOIN enrollments e ON e.student_id = s.student_id\nGROUP BY s.student_id, s.first_name\nHAVING COUNT(*) > 4;",
  "learn": "n08"
 },
 {
  "id": 179,
  "db": "school",
  "diff": "Medium",
  "tags": [
   "Group By",
   "Null",
   "Order By"
  ],
  "q": "Show each grade with how many enrollments received it (total), grades A to F. Ignore enrollments that have no grade yet.",
  "hint": "Filter out NULL grades in WHERE, then group.",
  "sol": "SELECT grade, COUNT(*) AS total\nFROM enrollments\nWHERE grade IS NOT NULL\nGROUP BY grade\nORDER BY grade;",
  "learn": "n06"
 },
 {
  "id": 180,
  "db": "school",
  "diff": "Medium",
  "tags": [
   "Join",
   "Group By",
   "Sum",
   "Order By"
  ],
  "q": "Show each department name and the total credits of its courses (total_credits), largest first.",
  "hint": "Join departments to courses and SUM(credits).",
  "sol": "SELECT d.dept_name, SUM(c.credits) AS total_credits\nFROM departments d\nJOIN courses c ON c.dept_id = d.dept_id\nGROUP BY d.dept_id, d.dept_name\nORDER BY total_credits DESC, d.dept_name;",
  "learn": "n08"
 },
 {
  "id": 181,
  "db": "school",
  "diff": "Medium",
  "tags": [
   "Exists",
   "Null"
  ],
  "q": "Show student_id, first_name and last_name of students who are not enrolled in any course.",
  "hint": "NOT EXISTS (SELECT 1 FROM enrollments …).",
  "sol": "SELECT student_id, first_name, last_name\nFROM students s\nWHERE NOT EXISTS (SELECT 1 FROM enrollments e WHERE e.student_id = s.student_id);",
  "learn": "n11"
 },
 {
  "id": 182,
  "db": "school",
  "diff": "Medium",
  "tags": [
   "Case",
   "Group By",
   "Avg"
  ],
  "q": "Show student_id, average score rounded to 1 decimal (avg_score) and result: 'Pass' when the average is 60 or more, otherwise 'Fail'. Only students with at least one score.",
  "hint": "Group per student, then CASE on AVG(score).",
  "sol": "SELECT student_id, ROUND(AVG(score), 1) AS avg_score,\n       CASE WHEN AVG(score) >= 60 THEN 'Pass' ELSE 'Fail' END AS result\nFROM enrollments\nWHERE score IS NOT NULL\nGROUP BY student_id;",
  "learn": "n13"
 },
 {
  "id": 183,
  "db": "school",
  "diff": "Medium",
  "tags": [
   "Join",
   "Group By",
   "Having"
  ],
  "q": "Show course_name and number of enrollments (enrollments) for courses with fewer than 12 enrollments.",
  "hint": "Count per course, then HAVING COUNT(*) < 12.",
  "sol": "SELECT c.course_name, COUNT(*) AS enrollments\nFROM courses c\nJOIN enrollments e ON e.course_id = c.course_id\nGROUP BY c.course_id, c.course_name\nHAVING COUNT(*) < 12;",
  "learn": "n08"
 },
 {
  "id": 184,
  "db": "school",
  "diff": "Medium",
  "tags": [
   "Case",
   "Group By"
  ],
  "q": "Count students per age group of birth year: born before 2005 as 'Senior', 2005–2006 as 'Middle', later as 'Junior'. Show age_group and total.",
  "hint": "CASE on strftime('%Y', birth_date), then GROUP BY the CASE alias.",
  "sol": "SELECT CASE WHEN birth_date < '2005-01-01' THEN 'Senior'\n            WHEN birth_date < '2007-01-01' THEN 'Middle'\n            ELSE 'Junior' END AS age_group,\n       COUNT(*) AS total\nFROM students\nGROUP BY age_group;",
  "learn": "n13"
 },
 {
  "id": 185,
  "db": "school",
  "diff": "Medium",
  "tags": [
   "Group Concat",
   "Join"
  ],
  "q": "For courses whose name contains 'Data', show course_name and the first names of enrolled students joined with ', ' in A-to-Z order (students).",
  "hint": "GROUP_CONCAT over an ordered subquery.",
  "sol": "SELECT course_name, GROUP_CONCAT(first_name, ', ') AS students\nFROM (SELECT c.course_name, s.first_name\n      FROM enrollments e\n      JOIN courses c  ON c.course_id  = e.course_id\n      JOIN students s ON s.student_id = e.student_id\n      WHERE c.course_name LIKE '%Data%'\n      ORDER BY c.course_name, s.first_name)\nGROUP BY course_name;",
  "learn": "n08"
 },
 {
  "id": 186,
  "db": "school",
  "diff": "Medium",
  "tags": [
   "Update",
   "Case"
  ],
  "q": "Re-grade every scored enrollment with the new scale: 90+ 'A', 75+ 'B', 60+ 'C', 45+ 'D', otherwise 'F'. Leave unscored rows as they are.",
  "hint": "UPDATE enrollments SET grade = CASE … END WHERE score IS NOT NULL.",
  "sol": "UPDATE enrollments\nSET grade = CASE WHEN score >= 90 THEN 'A'\n                 WHEN score >= 75 THEN 'B'\n                 WHEN score >= 60 THEN 'C'\n                 WHEN score >= 45 THEN 'D'\n                 ELSE 'F' END\nWHERE score IS NOT NULL;",
  "learn": "n13",
  "check": "SELECT grade, COUNT(*) AS n FROM enrollments GROUP BY grade ORDER BY grade;"
 },
 {
  "id": 187,
  "db": "school",
  "diff": "Medium",
  "tags": [
   "Update",
   "Subquery",
   "Math"
  ],
  "q": "Give every Computer Science teacher a 5% raise, rounded to a whole number.",
  "hint": "Find the dept_id with a subquery on departments.",
  "sol": "UPDATE teachers\nSET salary = ROUND(salary * 1.05)\nWHERE dept_id = (SELECT dept_id FROM departments WHERE dept_name = 'Computer Science');",
  "learn": "n02",
  "check": "SELECT teacher_id, salary FROM teachers ORDER BY teacher_id;"
 },
 {
  "id": 188,
  "db": "school",
  "diff": "Hard",
  "tags": [
   "Window",
   "Join",
   "Order By"
  ],
  "q": "For every course, show the top scorer(s): course_name, first_name and score. Keep ties. Sort by course_name, then first_name.",
  "hint": "RANK() OVER (PARTITION BY course_id ORDER BY score DESC) = 1.",
  "sol": "SELECT c.course_name, s.first_name, r.score\nFROM (\n  SELECT course_id, student_id, score,\n         RANK() OVER (PARTITION BY course_id ORDER BY score DESC) AS rk\n  FROM enrollments WHERE score IS NOT NULL\n) r\nJOIN courses c  ON c.course_id  = r.course_id\nJOIN students s ON s.student_id = r.student_id\nWHERE r.rk = 1\nORDER BY c.course_name, s.first_name;",
  "learn": "n15"
 },
 {
  "id": 189,
  "db": "school",
  "diff": "Hard",
  "tags": [
   "Window",
   "Join"
  ],
  "q": "Show teachers who earn more than the average salary of their own department: first_name, salary and dept_avg (rounded to whole number).",
  "hint": "AVG(salary) OVER (PARTITION BY dept_id) in a subquery, then compare.",
  "sol": "SELECT first_name, salary, ROUND(dept_avg) AS dept_avg\nFROM (SELECT first_name, salary, AVG(salary) OVER (PARTITION BY dept_id) AS dept_avg FROM teachers)\nWHERE salary > dept_avg;",
  "learn": "n15"
 },
 {
  "id": 190,
  "db": "school",
  "diff": "Hard",
  "tags": [
   "Window",
   "Join",
   "Group By",
   "Order By"
  ],
  "q": "Show each department name with its share of all enrollments as pct (1 decimal), largest first.",
  "hint": "enrollments → courses → departments, count per department, divide by SUM(COUNT(*)) OVER ().",
  "sol": "SELECT d.dept_name,\n       ROUND(100.0 * COUNT(*) / SUM(COUNT(*)) OVER (), 1) AS pct\nFROM enrollments e\nJOIN courses c     ON c.course_id = e.course_id\nJOIN departments d ON d.dept_id   = c.dept_id\nGROUP BY d.dept_id, d.dept_name\nORDER BY pct DESC;",
  "learn": "n16"
 },
 {
  "id": 191,
  "db": "school",
  "diff": "Hard",
  "tags": [
   "Window",
   "Group By",
   "Order By"
  ],
  "q": "Show each enroll_year, how many students joined that year (joined) and the running total of students (running_total), in year order.",
  "hint": "COUNT(*) per year, then SUM(COUNT(*)) OVER (ORDER BY enroll_year).",
  "sol": "SELECT enroll_year, COUNT(*) AS joined,\n       SUM(COUNT(*)) OVER (ORDER BY enroll_year) AS running_total\nFROM students\nGROUP BY enroll_year\nORDER BY enroll_year;",
  "learn": "n15"
 },
 {
  "id": 192,
  "db": "school",
  "diff": "Hard",
  "tags": [
   "Case",
   "Group By",
   "Order By"
  ],
  "q": "For each term, show total enrollments (total), how many still have no score (in_progress) and that as a percentage (pct_in_progress, 1 decimal), in term order.",
  "hint": "SUM(CASE WHEN score IS NULL THEN 1 ELSE 0 END) counts the NULLs.",
  "sol": "SELECT term, COUNT(*) AS total,\n       SUM(CASE WHEN score IS NULL THEN 1 ELSE 0 END) AS in_progress,\n       ROUND(100.0 * SUM(CASE WHEN score IS NULL THEN 1 ELSE 0 END) / COUNT(*), 1) AS pct_in_progress\nFROM enrollments\nGROUP BY term\nORDER BY term;",
  "learn": "n13"
 },
 {
  "id": 193,
  "db": "school",
  "diff": "Hard",
  "tags": [
   "Join"
  ],
  "q": "Show every pair of students who live in Kochi or Jaipur and share a city: city, student_a, student_b (first names), each pair once.",
  "hint": "Self-join students on city with a.student_id < b.student_id.",
  "sol": "SELECT a.city, a.first_name AS student_a, b.first_name AS student_b\nFROM students a\nJOIN students b ON b.city = a.city AND a.student_id < b.student_id\nWHERE a.city IN ('Kochi', 'Jaipur');",
  "learn": "n09"
 },
 {
  "id": 194,
  "db": "school",
  "diff": "Hard",
  "tags": [
   "Window",
   "Join",
   "Order By"
  ],
  "q": "Rank students by their average score (rounded to 1 decimal) with DENSE_RANK, highest first. Show the top 5: student_id, first_name, avg_score, rnk.",
  "hint": "Average per student in a CTE, then DENSE_RANK over it.",
  "sol": "WITH a AS (\n  SELECT s.student_id, s.first_name, ROUND(AVG(e.score), 1) AS avg_score\n  FROM students s JOIN enrollments e ON e.student_id = s.student_id\n  WHERE e.score IS NOT NULL\n  GROUP BY s.student_id, s.first_name\n)\nSELECT student_id, first_name, avg_score,\n       DENSE_RANK() OVER (ORDER BY avg_score DESC) AS rnk\nFROM a\nORDER BY rnk, student_id\nLIMIT 5;",
  "learn": "n15"
 },
 {
  "id": 195,
  "db": "school",
  "diff": "Hard",
  "tags": [
   "Exists",
   "Join"
  ],
  "q": "Show the first_name and last_name of students who scored above the course average in every scored course they took.",
  "hint": "Find a counter-example with NOT EXISTS: a course where their score is at or below the average.",
  "sol": "WITH avgc AS (SELECT course_id, AVG(score) AS a FROM enrollments WHERE score IS NOT NULL GROUP BY course_id)\nSELECT s.first_name, s.last_name\nFROM students s\nWHERE EXISTS (SELECT 1 FROM enrollments e WHERE e.student_id = s.student_id AND e.score IS NOT NULL)\n  AND NOT EXISTS (\n    SELECT 1 FROM enrollments e JOIN avgc ON avgc.course_id = e.course_id\n    WHERE e.student_id = s.student_id AND e.score IS NOT NULL AND e.score <= avgc.a);",
  "learn": "n11"
 }
];
