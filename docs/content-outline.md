# CST Exam Content Outline — syllabus summary

**Source:** NBSTSA *Surgical Technologist Certifying Examination Content Outline*
- PDF: https://www.nbstsa.org/uploads/2024_CST_ECO.pdf (linked from https://www.nbstsa.org/cst-exam-prep under "Helpful Resources")
- File is named `2024_CST_ECO.pdf` (created April 2024), but the footer printed in it says **"Effective 1/1/2023"**. This is the current outline NBSTSA links to.
- Fetched 2026-12-05. Other resources on the same page that we haven't used yet: CST Reference List (`/uploads/2025_CST_RefList.pdf`) and CST Study Evaluation (`/uploads/CST_StudyEvaluation.pdf`).

This file is the **syllabus** for all site content. Every question, flashcard, cloze item and match set sets its `subtopic` to one of the **ECO codes** below. `npm run validate` checks that every leaf code has content.

> The PDF ends with 5 sample questions. They are **not** reproduced here and must not be reused or paraphrased as site content (see the content rules in CLAUDE.md).

## Exam facts

| Fact | Value | Source |
|---|---|---|
| Total questions | 175 | ECO PDF |
| Scored | 150 | ECO PDF |
| Unscored pretest items | 25, randomly distributed | ECO PDF |
| Time | 4 hours | nbstsa.org CST certification page (not in the ECO) |
| Pass mark | 98 correct of 150 scored, effective 1/1/2024 (was 102) | nbstsa.org (the ECO only says "refer to nbstsa.org") |

Some third-party sites still say 102, 3 hours or scaled scores. Ignore them. The candidate should re-check nbstsa.org before test day.

## Structure and our category mapping

The ECO has 3 domains and 8 sub-areas. Our 8 categories map 1:1 to the sub-areas.

| Our # | Category id | ECO code | ECO title | Scored items | Domain |
|---|---|---|---|---|---|
| 1 | `preop` | I.A | Preoperative Preparation | 19 | I. Perioperative Care (97) |
| 2 | `intraop` | I.B | Intraoperative Procedures | 68 | I. Perioperative Care |
| 3 | `postop` | I.C | Postoperative Procedures | 10 | I. Perioperative Care |
| 4 | `admin` | II.A | Administrative and Personnel | 7 | II. Ancillary Duties (23) |
| 5 | `equipment` | II.B | Equipment Sterilization and Maintenance | 16 | II. Ancillary Duties |
| 6 | `anatomy` | III.A | Anatomy and Physiology | 18 | III. Basic Science (30) |
| 7 | `micro` | III.B | Microbiology | 6 | III. Basic Science |
| 8 | `pharm` | III.C | Surgical Pharmacology | 6 | III. Basic Science |
| | | | **Total** | **150** | |

**Subtopic code format:** `<domain>.<area>.<task>[.<sub-letter>]`, e.g. `I.A.15`, `III.A.2.b`, `III.B.1.e`. Content is tagged with **leaf** codes: a task with no sub-letters is a leaf; a task with sub-letters (a, b, c, ...) is tagged at the sub-letter level.

Task wording below is condensed from the ECO. The *Study focus* lines are our own notes on what each task tends to test. They are not from the ECO.

---

## 1. Preoperative Care — I.A Preoperative Preparation (19 items, 27 tasks)

| Code | Task (condensed) |
|---|---|
| I.A.1 | Perform basic hand wash |
| I.A.2 | Review surgeon's preference card |
| I.A.3 | Verify availability of surgery equipment (reserve equipment) |
| I.A.4 | Use preop documentation: informed consent, advance directives, allergies, lab results |
| I.A.5 | Consider patient needs: bariatric, geriatric, pediatric, immunocompromised, allergies (e.g. latex) |
| I.A.6 | Prepare OR environment: temperature, humidity, lights, suction, damp-dusting, traffic patterns |
| I.A.7 | Obtain extra SCDs, case carts, OB/C-section packs from central supply |
| I.A.8 | Coordinate additional equipment: ESU dispersive pad, pneumatic tourniquet, SCDs, thermoregulatory and positioning devices |
| I.A.9 | Obtain and inspect instruments and supplies |
| I.A.10 | Don PPE |
| I.A.11 | Check packages for sterile integrity and expiration (event-related sterility) |
| I.A.12 | Open sterile supplies/instruments with aseptic technique |
| I.A.13 | Perform surgical scrub (initial, waterless/brushless) |
| I.A.14 | Don gown and gloves (closed gloving) |
| I.A.15 | Drape Mayo stand and back table; reinforce with towels |
| I.A.16 | Set up secondary Mayo stand to prevent cross-contamination (e.g. bowel technique) |
| I.A.17 | Assemble and set up sterile instruments and supplies |
| I.A.18 | Transfer patient to OR table |
| I.A.19 | Apply safety devices: ESU pad, safety strap, padding, x-ray safety |
| I.A.20 | Apply compression hose / SCDs |
| I.A.21 | Participate in positioning (supine, prone, lithotomy, lateral, Trendelenburg, Fowler/beach chair, jackknife) |
| I.A.22 | Prepare surgical site: hair removal (clippers), skin prep agents and patterns |
| I.A.23 | Gown and glove sterile team members (open-assisted gloving) |
| I.A.24 | Participate in draping the patient |
| I.A.25 | Secure cords/tubing to drapes; apply light handles |
| I.A.26 | Drape specialty equipment: C-arm, robot, microscope |
| I.A.27 | Participate in Universal Protocol (time out) |

*Study focus:* scrub methods (timed vs counted strokes), sterile field rules (table height and edges, the 1-inch border), gowning and gloving sequences, positioning injuries and padding, prep patterns (clean to dirty, stoma/umbilicus last), time-out elements.

## 2. Intraoperative Procedures — I.B (68 items, 29 tasks)

| Code | Task (condensed) |
|---|---|
| I.B.1 | Maintain aseptic technique; handle breaks in sterile technique |
| I.B.2 | Follow Standard and Universal Precautions |
| I.B.3 | Anticipate steps of surgical procedures |
| I.B.4 | Perform counts with circulator at appropriate intervals |
| I.B.5 | Prepare hemostatic agents (e.g. Floseal, Arista, Surgicel) |
| I.B.6 | Verify, receive, mix and label all medications and solutions |
| I.B.7 | Provide intraop assistance under the direction of the surgeon |
| I.B.8 | Identify types of operative incisions |
| I.B.9 | Identify instruments by function, application, classification |
| I.B.10 | Assemble, test, operate, disassemble specialty equipment: microscopes, ultrasonic (harmonic scalpel, phaco), endoscopic, power, robotic |
| I.B.11 | Assemble and maintain retractors |
| I.B.12 | Perform second-scrub role (hold retractors/scopes) |
| I.B.13 | Pass instruments and supplies |
| I.B.14 | Identify appropriate sutures/needles and stapling devices |
| I.B.15 | Prepare, pass and cut suture as directed |
| I.B.16 | Assist with stapling devices |
| I.B.17 | Differentiate methods of hemostasis: mechanical, thermal, chemical |
| I.B.18 | Irrigate, suction and sponge the site |
| I.B.19 | Monitor medication and solution use |
| I.B.20 | Verify implant type/size with surgeon |
| I.B.21 | Prepare bone and tissue grafts (allograft, autograft, synthetic) |
| I.B.22 | Verify, prepare and label specimens |
| I.B.23 | Prepare drains, catheters and tubing |
| I.B.24 | Observe intraop status: blood colour, blood loss, position |
| I.B.25 | Perform appropriate actions in an emergency (MH, cardiac arrest, fire, hemorrhage) |
| I.B.26 | Initiate preventive actions in potentially harmful situations |
| I.B.27 | Connect and activate drains to suction |
| I.B.28 | Prepare dressings and wound site |
| I.B.29 | Assist with casts, splints, braces |

*Study focus:* procedure sequences for common cases across specialties (general, OB/GYN, ortho, GU, ENT, ophtho, neuro, CV, thoracic, plastics, peds), instrument identification and use, suture materials and sizes (absorbable vs non-absorbable, mono vs multifilament), needles, staplers, ESU and hemostasis, count timing and discrepancies, specimen handling (fresh vs formalin, frozen section), drains (Penrose, JP, Hemovac, chest tube), emergencies.

## 3. Postoperative Procedures — I.C (10 items, 18 tasks)

| Code | Task (condensed) |
|---|---|
| I.C.1 | Remove drapes and equipment from patient |
| I.C.2 | Assist in postop cleaning of patient |
| I.C.3 | Report abnormal postop findings (bleeding, hematoma, rash) |
| I.C.4 | Report medication and solution amounts used |
| I.C.5 | Report quantitative blood loss (QBL) |
| I.C.6 | Assist removing positioning devices |
| I.C.7 | Transfer patient from OR table to stretcher |
| I.C.8 | Dispose of sharps per Standard Precautions |
| I.C.9 | Dispose of contaminated waste and drapes per Standard Precautions |
| I.C.10 | Participate in case debrief |
| I.C.11 | Perform room clean-up and restock |
| I.C.12 | Dock suction apparatus for cleaning |
| I.C.13 | Return unused supplies to storage |
| I.C.14 | Chemically wipe surfaces housekeeping can't touch (ESU, warmer, anesthesia machine, computers) |
| I.C.15 | Clean and wipe consoles |
| I.C.16 | Reset OR after environmental disinfection (bed linen, arm boards, suction, layout) |
| I.C.17 | Assist with sterile inventory; verify expiration dates |
| I.C.18 | Restock and organise each OR at end of day |

*Study focus:* drape removal technique (away from the incision, protecting the dressing), safe transfer (number of staff, logrolling, controlling lines), QBL methods (weighing sponges at 1 g = 1 mL, subtracting irrigation), sharps and red-bag rules, turnover vs terminal cleaning, debrief elements.

## 4. Administrative & Personnel — II.A (7 items, 13 tasks)

| Code | Task (condensed) |
|---|---|
| II.A.1 | Revise surgeon's preference card |
| II.A.2 | Follow cost-containment processes |
| II.A.3 | Create, maintain and use preference cards |
| II.A.4 | Follow hospital and national disaster plans |
| II.A.5 | Recognise safety and environmental hazards: fire, chemical spill, laser, smoke |
| II.A.6 | Apply basic electricity and electrical-safety principles |
| II.A.7 | Apply ethical and legal practices (negligence, consent, scope of practice, documentation) |
| II.A.8 | Use interpersonal skills and group dynamics |
| II.A.9 | Apply cultural diversity |
| II.A.10 | Demonstrate knowledge of death and dying (stages of grief, organ procurement, postmortem care) |
| II.A.11 | Serve as preceptor to staff and students |
| II.A.12 | Assist other OR rooms as needed |
| II.A.13 | Mentor new or traveling personnel |

*Study focus:* fire triangle and RACE/PASS, laser safety, smoke evacuation, SDS for chemicals, electrical concepts (circuit, ground, monopolar vs bipolar, isolated power), legal terms (res ipsa loquitur, respondeat superior, captain of the ship, battery, sentinel events), Kübler-Ross stages.

## 5. Equipment, Sterilization & Maintenance — II.B (16 items, 8 tasks)

| Code | Task (condensed) |
|---|---|
| II.B.1 | Troubleshoot equipment malfunctions |
| II.B.2 | Decontaminate and clean instruments and equipment |
| II.B.3 | Pre-clean instruments with enzymatic cleaner |
| II.B.4 | Separate instruments into a basin with water |
| II.B.5 | Take dirty instruments and equipment to central supply |
| II.B.6 | Inspect, test and assemble instruments and equipment |
| II.B.7 | Interpret chemical and biological indicators |
| II.B.8 | Restock leftover supplies and instruments |

*Study focus:* Spaulding classification, cleaning methods (manual, ultrasonic, washer-sterilizer), steam sterilization parameters (gravity vs pre-vacuum, IUSS), EtO, hydrogen peroxide plasma, peracetic acid, high-level disinfectants (glutaraldehyde, OPA), indicator classes, biological indicator organisms (*G. stearothermophilus*, *B. atrophaeus*), Bowie-Dick test, packaging and shelf life, instrument care and inspection.

## 6. Anatomy & Physiology — III.A (18 items, 4 tasks, 33 leaf codes)

| Code | Task (condensed) |
|---|---|
| III.A.1 | Use medical terminology and abbreviations |
| III.A.2.a–n | Anatomy as it relates to surgery, by system (see the list below) |
| III.A.3.a–n | Physiology as it relates to surgery, by system (same list) |
| III.A.4.a | Surgical pathology: abnormal anatomy |
| III.A.4.b | Surgical pathology: disease processes |
| III.A.4.c | Surgical pathology: malignancies |
| III.A.4.d | Surgical pathology: traumatic injuries |

System letters (used for both 2 and 3): **a** A&P general (body organisation, planes, cavities, cells, tissues) · **b** cardiovascular · **c** gastrointestinal · **d** genitourinary · **e** integumentary · **f** lymphatic · **g** muscular · **h** neurological · **i** ophthalmic · **j** otorhinolaryngology · **k** peripheral vascular · **l** pulmonary · **m** reproductive · **n** skeletal

*Study focus:* surgically relevant anatomy (abdominal wall layers, biliary tree, coronary arteries, cranial nerves, bones and joints, the eye, the ear, pelvic organs), directional terms, word roots, prefixes and suffixes.

## 7. Microbiology — III.B (6 items, 2 tasks, 6 leaf codes)

| Code | Task (condensed) |
|---|---|
| III.B.1.a | Classification and pathogenesis of microorganisms (incl. cultures, pelvic washings) |
| III.B.1.b | Infection-control procedures (aseptic technique) |
| III.B.1.c | Principles of tissue handling: Halsted principles, tissue manipulation, traction/countertraction |
| III.B.1.d | Stages of, and factors influencing, wound healing (patient condition, wound type) |
| III.B.1.e | Surgical wound classification |
| III.B.2 | Identify and address factors influencing an infectious process |

*Study focus:* bacterial morphology and Gram stain, aerobes/anaerobes, spore-formers (*Clostridium*, *Bacillus*), key pathogens (*S. aureus*/MRSA, *E. coli*, *Pseudomonas*, *C. diff*, *M. tuberculosis*), viruses (HIV, HBV, HCV), prions (CJD), chain of infection, culture specimen handling, Halsted's principles, phases of healing (inflammatory, proliferative, maturation), first/second/third intention, wound classes I–IV (clean, clean-contaminated, contaminated, dirty/infected), SSI risk factors.

## 8. Surgical Pharmacology — III.C (6 items, 2 tasks, 5 leaf codes)

| Code | Task (condensed) |
|---|---|
| III.C.1.a | Anesthesia agents and medications; drug-interaction complications (malignant hyperthermia) |
| III.C.1.b | Methods of anesthesia administration: general, local, regional block, MAC |
| III.C.1.c | Types, uses, actions, interactions of drugs and solutions: hemostatics, antibiotics, IV solutions |
| III.C.1.d | Weights, measures and conversions |
| III.C.2 | Maximum dosages: lidocaine (Xylocaine), bupivacaine (Marcaine), heparin, epinephrine |

*Study focus:* phases of general anesthesia, induction agents, neuromuscular blockers (succinylcholine and MH trigger, dantrolene), reversal agents, local anesthetics with and without epinephrine, contrast media, dyes (methylene blue, indigo carmine, ICG), anticoagulants/heparin/protamine, topical hemostatics, irrigation solutions, metric conversions (mL/cc, kg/lb, °C/°F), drug labelling on the sterile field, the "rights" of medication administration.

## Leaf code count (for coverage checks)

| Category | Leaf codes |
|---|---|
| preop | 27 |
| intraop | 29 |
| postop | 18 |
| admin | 13 |
| equipment | 8 |
| anatomy | 33 (1, 2.a–n, 3.a–n, 4.a–d) |
| micro | 6 |
| pharm | 5 |
| **Total** | **139** |
