// Run from repo root: node scripts/authoring/micro-b4.mjs content-batches
// Micro batch 4 (bank doubling): III.B.1.a organisms (18), b infection control (16), c tissue handling (10),
// d wound healing (13), e wound classification (11), III.B.2 factors influencing infection (12).
import { author } from './lib.mjs';
const OUT = process.argv[2];
const { q, write } = author('micro', { outDir: OUT, stateFile: 'content-batches/micro-state.json', initialKeys: [20, 20, 20, 20] });
const F = (topic) => `Fuller – Surgical Technology, ${topic}`;
const CDC = (topic) => `CDC, ${topic}`;
const MB = (topic) => `Tortora – Microbiology: An Introduction, ${topic}`;
const AORN = (topic) => `AORN Guidelines, ${topic}`;

// ───────── III.B.1.a Microorganisms (18)
let N = 'III.B.1.a';
q(N, 1, 'A Gram stain shows Gram-positive cocci in chains. Which genus is most likely?',
  ['Streptococcus', 'Staphylococcus', 'Escherichia', 'Clostridium'],
  ['Streptococci form chains of cocci.', 'Staphylococci form grape-like clusters.', 'Escherichia are Gram-negative rods.', 'Clostridium are Gram-positive rods.'],
  'Cocci in chains = streptococci; cocci in clusters = staphylococci.', MB('bacterial morphology'));
q(N, 1, 'What shape are spirilla and spirochetes?',
  ['Spiral or corkscrew-shaped', 'Round, in grape-like clusters', 'Straight rods with flat ends', 'Comma-shaped curved rods only'],
  ['Spiral bacteria include spirilla and spirochetes.', 'Round clusters are staphylococci.', 'Rods are bacilli.', 'Comma shapes are vibrios.'],
  'Basic shapes: cocci (round), bacilli (rods), spirals.', MB('bacterial morphology'));
q(N, 1, 'Which Gram-negative rod is a normal gut organism and a common cause of urinary tract infections?',
  ['Escherichia coli', 'Staphylococcus aureus', 'Streptococcus pyogenes', 'Candida albicans'],
  ['E. coli is a Gram-negative bowel organism and the leading cause of UTIs.', 'Staph aureus is a Gram-positive coccus.', 'Strep pyogenes is a Gram-positive coccus.', 'Candida is a yeast.'],
  'E. coli: Gram-negative rod, gut flora, UTIs and abdominal wound infections.', MB('enteric bacteria'));
q(N, 2, 'What is a facultative anaerobe?',
  ['An organism that can grow with or without oxygen', 'An organism that dies in the presence of any oxygen', 'An organism that needs very high oxygen levels', 'An organism that only grows inside other cells'],
  ['Facultative anaerobes switch between aerobic and anaerobic metabolism.', 'That is an obligate anaerobe.', 'That is an obligate aerobe.', 'That is an obligate intracellular organism.'],
  'Oxygen needs: obligate aerobes, obligate anaerobes, facultative anaerobes.', MB('microbial growth'));
q(N, 2, 'What makes prions different from all other infectious agents?',
  ['They are misfolded proteins with no DNA', 'They are bacteria with very thick, waxy cell walls', 'They are viruses that only infect animals', 'They are fungi that form spores in the soil'],
  ['Prions are abnormal proteins that cause other proteins to misfold.', 'They aren’t bacteria.', 'They aren’t viruses.', 'They aren’t fungi.'],
  'Prions (e.g. CJD) resist standard sterilization.', MB('prions'));
q(N, 2, 'Which mold can cause serious lung infections in immunocompromised patients?',
  ['Aspergillus', 'Lactobacillus', 'Streptococcus', 'Treponema'],
  ['Aspergillus spores in the air can infect people with weak immunity.', 'Lactobacillus is a normal bacterium.', 'Streptococcus is a bacterium.', 'Treponema is a spirochete.'],
  'Opportunistic fungi: Candida (yeast), Aspergillus (mold).', MB('fungi'));
q(N, 2, 'Which anaerobe is a major part of normal colon flora and is often found in intra-abdominal abscesses?',
  ['Bacteroides fragilis', 'Streptococcus pneumoniae', 'Mycobacterium tuberculosis', 'Neisseria gonorrhoeae'],
  ['Bacteroides fragilis is a common anaerobe in colon-related infections.', 'S. pneumoniae is a respiratory pathogen.', 'M. tuberculosis is a respiratory pathogen.', 'N. gonorrhoeae is a sexually transmitted pathogen.'],
  'Colon surgery: cover Gram-negatives and anaerobes such as Bacteroides.', MB('anaerobes'));
q(N, 2, 'What is the difference between pathogenicity and virulence?',
  ['Pathogenicity is the ability to cause disease; virulence is how severe it is', 'Pathogenicity is how severe the disease is; virulence is the ability to cause it', 'They mean exactly the same thing in microbiology', 'Pathogenicity applies to viruses; virulence applies only to bacteria'],
  ['A pathogen can cause disease; virulence describes the degree of that ability.', 'This reverses them.', 'They are related but distinct terms: one is ability, the other is degree.', 'Both apply to all microbes.'],
  'Virulence factors include toxins, capsules and enzymes.', MB('pathogenicity'));
q(N, 3, 'How do exotoxins differ from endotoxins?',
  ['Exotoxins are secreted proteins; endotoxins are in Gram-negative walls', 'Exotoxins are part of Gram-negative walls; endotoxins are secreted proteins', 'Exotoxins come only from viruses; endotoxins come only from fungi in soil', 'Exotoxins are harmless; endotoxins are the only toxins that cause disease'],
  ['Exotoxins (e.g. tetanus toxin) are released proteins; endotoxin is lipid A of the Gram-negative outer membrane.', 'This reverses them.', 'Both are bacterial.', 'Exotoxins can be deadly.'],
  'Endotoxin → fever and septic shock; exotoxins → specific effects (tetanus, botulism).', MB('toxins'));
q(N, 1, 'What is a healthcare-associated infection (HAI)?',
  ['An infection acquired while receiving care', 'An infection the patient already had before admission', 'An infection only staff can catch at work', 'An infection that can’t be treated at all'],
  ['HAIs develop in connection with healthcare, such as SSIs.', 'Pre-existing infections aren’t HAIs.', 'HAIs affect patients.', 'Many HAIs are treatable.'],
  'Surgical site infections are among the most common healthcare-associated infections.', CDC('healthcare-associated infections'));
q(N, 2, 'What does a bacterial capsule do for the bacterium?',
  ['It helps it resist being engulfed', 'It lets it make energy without any oxygen at all', 'It lets it swim using a whip-like tail', 'It turns it purple in the Gram stain'],
  ['Capsules are antiphagocytic, increasing virulence.', 'Metabolism isn’t the capsule’s role.', 'Flagella give motility.', 'The cell wall determines Gram reaction.'],
  'Capsules increase virulence by resisting phagocytosis.', MB('bacterial structures'));
q(N, 2, 'Why is a culture and sensitivity test ordered on a wound sample?',
  ['To identify the organism and effective antibiotics', 'To sterilize the wound before it is closed again', 'To measure how much blood was lost from the wound site', 'To show how old the wound is'],
  ['C&S identifies the pathogen and its antibiotic susceptibility.', 'Testing doesn’t sterilize.', 'It doesn’t measure blood loss.', 'It doesn’t date wounds.'],
  'Collect cultures before antibiotics when possible.', MB('laboratory diagnosis'));
q(N, 2, 'Which bloodborne virus has no vaccine available?',
  ['Hepatitis C virus', 'Hepatitis B virus', 'Measles virus', 'Influenza virus'],
  ['There is no vaccine for hepatitis C.', 'A hepatitis B vaccine exists and is offered to staff.', 'Measles has a vaccine and isn’t bloodborne.', 'Influenza has a vaccine and isn’t bloodborne.'],
  'Bloodborne pathogens: HBV (vaccine), HCV (no vaccine), HIV (no vaccine).', CDC('bloodborne pathogens'));
q(N, 2, 'How well does HIV survive outside the body?',
  ['Poorly; common disinfectants kill it', 'Very well; it lasts for years on dry surfaces in the OR', 'It survives only in sterile water basins', 'It survives steam sterilization unharmed'],
  ['HIV is an enveloped virus that is easily inactivated.', 'It doesn’t last for years.', 'That isn’t true.', 'Steam kills it.'],
  'Enveloped viruses are among the easiest organisms to kill.', CDC('bloodborne pathogens'));
q(N, 2, 'Which organism appears as Gram-negative diplococci?',
  ['Neisseria gonorrhoeae', 'Staphylococcus aureus', 'Clostridium difficile', 'Escherichia coli'],
  ['Neisseria are Gram-negative diplococci.', 'Staph are Gram-positive clusters.', 'C. diff is a Gram-positive rod.', 'E. coli is a Gram-negative rod.'],
  'Diplococci are cocci that occur in pairs, like Neisseria.', MB('Gram-negative cocci'));
q(N, 1, 'Which organism is the most common cause of surgical site infections?',
  ['Staphylococcus aureus', 'Mycobacterium tuberculosis', 'Clostridium tetani', 'Treponema pallidum'],
  ['Staph aureus, often from the patient’s own skin or nose, is the leading SSI pathogen.', 'TB rarely causes SSIs.', 'Tetanus is rare in surgical wounds.', 'Treponema causes syphilis.'],
  'S. aureus (including MRSA) is the top SSI organism.', CDC('surgical site infection'));
q(N, 2, 'Joseph Lister is known for which contribution to surgery?',
  ['Antiseptic surgery with carbolic acid', 'The discovery of penicillin', 'The first vaccine against smallpox virus', 'The invention of the microscope'],
  ['Lister introduced antisepsis with carbolic acid (phenol) in the 1860s.', 'Penicillin was Fleming.', 'Smallpox vaccination was Jenner.', 'Early microscopes were van Leeuwenhoek and others.'],
  'History: Semmelweis (handwashing), Lister (antisepsis), Halsted (gloves, tissue handling).', MB('history of microbiology'));
q(N, 2, 'Ignaz Semmelweis reduced deaths from childbed fever by introducing what?',
  ['Handwashing with chlorinated lime', 'Steam sterilization of all instruments', 'Surgical masks for all staff', 'Antibiotics before delivery'],
  ['He required physicians to wash hands in chlorinated lime, cutting deaths sharply.', 'Steam sterilization came later.', 'Masks came later.', 'Antibiotics came much later.'],
  'Hand hygiene remains the most important infection-control measure.', MB('history of microbiology'));

// ───────── III.B.1.b Infection control (16)
N = 'III.B.1.b';
q(N, 1, 'A patient has MRSA in a wound. Which transmission-based precautions are used?',
  ['Contact precautions (gloves, gown)', 'Airborne precautions with an N95', 'Droplet precautions with a surgical mask only', 'No precautions beyond hand hygiene'],
  ['MRSA spreads by contact; gloves and gowns are used.', 'MRSA isn’t airborne.', 'It isn’t mainly droplet-spread.', 'Contact precautions are added to standard ones.'],
  'Contact precautions: MRSA, VRE, C. diff.', CDC('isolation precautions'));
q(N, 2, 'Which precautions are used for a patient with influenza?',
  ['Droplet precautions, including a surgical mask', 'Contact precautions with gloves only', 'Airborne precautions with a negative-pressure room only', 'No precautions, since influenza isn’t contagious'],
  ['Influenza spreads mainly by large droplets; a mask is worn close to the patient.', 'Gloves alone don’t protect from droplets.', 'Influenza is usually droplet, not airborne, precautions.', 'Influenza is contagious.'],
  'Droplet precautions: influenza, pertussis, some meningitis.', CDC('isolation precautions'));
q(N, 3, 'Must a patient with MRSA always be scheduled as the last case of the day?',
  ['No; standard cleaning between cases works', 'Yes; the room must be closed for 24 hours afterward', 'Yes; the room needs a full terminal clean first', 'No; the surgery should be postponed instead'],
  ['Thorough standard cleaning and disinfection make scheduling order unnecessary.', 'Closing the room isn’t required.', 'Routine turnover cleaning is sufficient.', 'Surgery isn’t postponed for MRSA alone.'],
  'All rooms are cleaned to the same standard; scheduling last isn’t required.', AORN('environmental cleaning'));
q(N, 2, 'According to WHO, which is one of the “5 moments” for hand hygiene?',
  ['Before touching a patient', 'After leaving the hospital', 'Before reading a chart', 'After using the phone at home'],
  ['The 5 moments: before patient contact, before aseptic tasks, after body fluid exposure, after patient contact, after touching patient surroundings.', 'That isn’t one of the moments.', 'That isn’t one of the moments.', 'That isn’t a clinical moment.'],
  'Hand hygiene at the 5 moments prevents HAIs.', 'World Health Organization, 5 Moments for Hand Hygiene');
q(N, 2, 'Why are artificial nails banned for perioperative staff?',
  ['They harbor Gram-negative bacteria', 'They make the surgical gloves slip off the hands', 'They change the color of the surgical skin prep solution', 'They make the surgical scrub take much longer'],
  ['Artificial nails have been linked to outbreaks of Gram-negative infections.', 'Glove slipping isn’t the main reason.', 'Prep color isn’t affected.', 'Scrub time isn’t the issue.'],
  'Keep natural nails short; no artificial nails.', AORN('hand hygiene'));
q(N, 2, 'Which organism is a common resident (normal) flora of the skin?',
  ['Staphylococcus epidermidis', 'Clostridium tetani', 'Mycobacterium tuberculosis', 'Salmonella typhi'],
  ['S. epidermidis lives on normal skin and can infect implants.', 'C. tetani lives in soil.', 'TB isn’t normal flora.', 'Salmonella isn’t skin flora.'],
  'Resident skin flora can still cause infection, especially of implants.', MB('normal microbiota'));
q(N, 2, 'How do transient flora differ from resident flora on the hands?',
  ['Transient flora are picked up by contact and removed by hand hygiene', 'Transient flora live deep in the skin and can’t be removed by any method at all', 'Transient flora are always harmless and never cause infection', 'Transient flora are only found on the feet, not the hands'],
  ['Transient organisms sit on the surface and are removed by washing; resident flora live deeper.', 'That describes resident flora more.', 'Transient flora include many pathogens.', 'They are found on hands.'],
  'Hand hygiene removes transient flora; surgical scrub also reduces resident flora.', MB('normal microbiota'));
q(N, 1, 'What does “asepsis” mean?',
  ['The absence of disease-causing microbes', 'The presence of only a few harmless bacteria', 'The killing of all bacterial spores', 'The use of antibiotics before surgery'],
  ['Asepsis is freedom from pathogenic microorganisms.', 'That isn’t asepsis.', 'That is sterilization.', 'That is antibiotic prophylaxis.'],
  'Aseptic technique prevents contamination by pathogens.', F('aseptic technique'));
q(N, 2, 'How does sterile technique differ from clean technique?',
  ['Sterile technique keeps items free of microbes; clean technique reduces them', 'Sterile technique uses no gloves at all; clean technique uses sterile gloves', 'They are the same and the terms can always be swapped', 'Clean technique is stricter and is used for surgery'],
  ['Sterile technique uses sterile items and fields; clean technique limits contamination.', 'Sterile technique uses sterile gloves.', 'They differ in strictness; surgery needs fully sterile technique.', 'Surgery uses sterile technique.'],
  'Surgery requires sterile technique, not just clean technique.', F('aseptic technique'));
q(N, 1, 'What is “bioburden”?',
  ['The number of microbes on an item before sterilizing', 'The weight of an instrument tray after it has been washed', 'The cost of treating a surgical site infection', 'The amount of blood lost during an operation'],
  ['Bioburden is the microbial load on a device; cleaning reduces it.', 'It isn’t weight.', 'It isn’t cost.', 'It isn’t blood loss.'],
  'Lower bioburden makes sterilization more reliable.', F('sterilization'));
q(N, 2, 'What is a biofilm, and why does it matter for instruments?',
  ['A slimy layer of microbes that resists cleaning', 'A plastic film placed over sterile trays for storage', 'A layer of lubricant that protects instrument hinges', 'A thin film of steam left on instruments after a sterilizer cycle'],
  ['Biofilms protect bacteria and form when soil is left; prompt cleaning prevents them.', 'That is a dust cover.', 'That is instrument milk.', 'That is condensate.'],
  'Prevent biofilms by keeping instruments moist and cleaning promptly.', MB('biofilms'));
q(N, 3, 'Why are infections of implants such as joint replacements so hard to treat?',
  ['Bacteria form biofilms on the implant that antibiotics can’t reach', 'Implants are made of a metal that destroys all antibiotics nearby', 'Implants make the patient allergic to every antibiotic', 'Implants always contain bacteria from the factory'],
  ['Biofilm on the implant protects bacteria, often requiring removal of the device.', 'Metal doesn’t destroy antibiotics.', 'Implants don’t cause universal allergy.', 'Implants are sterile when made.'],
  'Strict asepsis is critical in implant surgery.', MB('biofilms'));
q(N, 1, 'How do Standard Precautions relate to transmission-based precautions?',
  ['Transmission-based precautions are added on top of Standard ones', 'Transmission-based precautions replace Standard Precautions', 'Standard Precautions are only for those patients with known infections', 'Neither is used in the operating room'],
  ['Standard Precautions apply to everyone; extra precautions are layered on as needed.', 'They don’t replace them.', 'Standard Precautions apply to all patients.', 'Both are used in the OR.'],
  'Standard for all; add contact, droplet or airborne as needed.', CDC('isolation precautions'));
q(N, 2, 'What is vancomycin-resistant Enterococcus (VRE)?',
  ['A gut bacterium resistant to vancomycin; contact precautions', 'A virus that causes pneumonia and needs full airborne isolation', 'A fungus resistant to every antifungal drug', 'A skin bacterium that is harmless to all patients'],
  ['VRE is a resistant enterococcus spread by contact.', 'It isn’t a virus.', 'It isn’t a fungus.', 'It can cause serious infections.'],
  'Multidrug-resistant organisms: MRSA, VRE, CRE; contact precautions.', CDC('multidrug-resistant organisms'));
q(N, 1, 'When should hand hygiene be performed in relation to putting on clean gloves?',
  ['Before putting gloves on and after taking them off', 'Only after taking gloves off at the end of the day', 'Never, since gloves replace the need for hand hygiene', 'Only if the gloves were visibly soiled'],
  ['Gloves don’t replace hand hygiene; it is done before and after use.', 'It is needed more often.', 'Gloves can have defects and hands get contaminated removing them.', 'It is needed every time.'],
  'Hand hygiene before and after glove use.', CDC('hand hygiene'));
q(N, 3, 'A surgical technologist has herpetic whitlow (a herpes infection) on a finger. What is appropriate?',
  ['They should avoid direct patient contact until it heals', 'They can scrub as long as they wear two pairs of sterile gloves', 'They can scrub if the lesion is covered with a bandage', 'They should only work on patients who have herpes'],
  ['Active herpetic lesions on the hands are a transmission risk, so direct patient care is restricted.', 'Double gloving isn’t enough.', 'A bandage isn’t enough.', 'That isn’t an acceptable approach.'],
  'Staff with active infections follow occupational health restrictions.', CDC('infection control in healthcare personnel'));

// ───────── III.B.1.c Tissue handling (10)
N = 'III.B.1.c';
q(N, 1, 'Which is one of Halsted’s principles?',
  ['Meticulous hemostasis', 'Large, tight sutures', 'Leaving dead space open', 'Using dry sponges on bowel'],
  ['Careful control of bleeding prevents hematoma and infection.', 'Large, tight sutures strangle tissue.', 'Dead space should be closed.', 'Dry sponges injure bowel.'],
  'Halsted: gentle handling, hemostasis, blood supply, asepsis, minimal tension, accurate approximation, close dead space.', F('tissue handling'));
q(N, 1, 'Why does the surgeon try to preserve the blood supply to tissue?',
  ['Tissue needs oxygen and nutrients to heal and resist infection', 'Blood makes the tissue easier to see in the surgical field', 'Blood vessels hold the sutures in place', 'It shortens the length of the operation'],
  ['Well-perfused tissue heals and fights infection.', 'Visibility isn’t the reason.', 'Vessels don’t hold sutures.', 'It isn’t about time.'],
  'Preserve the blood supply to tissue so it can heal and resist infection.', F('tissue handling'));
q(N, 1, 'Which Halsted principle relates to keeping microbes out of the wound?',
  ['Strict aseptic technique', 'Rapid surgery at any cost', 'Large incisions for every case', 'Avoiding all wound drains'],
  ['Asepsis prevents contamination of the wound.', 'Speed at any cost isn’t a principle.', 'Incisions should fit the need.', 'Drains are used when indicated.'],
  'Strict aseptic technique is one of Halsted’s principles of tissue handling.', F('tissue handling'));
q(N, 2, 'Why are tissue layers closed so that they line up accurately?',
  ['Accurate approximation helps it heal strongly with less scarring', 'It lets the surgeon use fewer sutures than usual', 'It makes the wound drain more fluid into the outer dressing', 'It allows the skin to be closed with tape only'],
  ['Matching layers restores anatomy and supports strong healing.', 'Fewer sutures isn’t the goal.', 'Good closure doesn’t increase drainage.', 'Closure method depends on the wound.'],
  'Approximate tissue layer to layer without tension.', F('tissue handling'));
q(N, 2, 'Why should exposed tissues not be left to dry under the OR lights?',
  ['Drying damages and kills surface cells', 'Drying makes the tissue easier to cut', 'Drying stops the tissue from bleeding forever', 'Drying makes the sutures absorb faster'],
  ['Desiccated tissue dies, raising infection and adhesion risk; tissue is kept moist.', 'Drying doesn’t help cutting.', 'It doesn’t provide hemostasis.', 'It doesn’t affect suture absorption.'],
  'Keep exposed tissue moist with warm saline.', F('tissue handling'));
q(N, 2, 'Why are crushing clamps such as Kochers avoided on tissue that will remain in the patient?',
  ['They damage tissue and its blood supply', 'They are too short to reach the deep tissue', 'They can’t be sterilized in steam', 'They are only for holding drapes'],
  ['Crushing injures tissue that must heal; atraumatic instruments are used instead.', 'Length isn’t the issue.', 'They can be steam sterilized.', 'Towel clips hold drapes.'],
  'Use atraumatic instruments on tissue that stays.', F('tissue handling'));
q(N, 3, 'Why are large “mass” ligatures that bundle a lot of tissue avoided?',
  ['They strangle tissue, leaving dead tissue that can get infected', 'They take too long to tie and slow down the whole case', 'They use up suture that could be saved', 'They are harder for the scrub to count'],
  ['Mass ligatures cause ischemic necrosis; small bites are used.', 'Time isn’t the main concern.', 'Saving suture isn’t the reason.', 'Counting isn’t the issue.'],
  'Ligate precisely, with minimal tissue in each tie.', F('tissue handling'));
q(N, 1, 'Why is excessive traction on tissue avoided?',
  ['It can tear tissue and damage vessels', 'It makes the tissue heal much more quickly', 'It reduces the need for retractors', 'It helps the anesthetic work faster'],
  ['Too much pulling injures tissue and vessels.', 'It doesn’t speed healing.', 'Retractors are still needed.', 'It doesn’t affect anesthesia.'],
  'Use gentle, controlled traction to avoid tearing tissue and vessels.', F('tissue handling'));
q(N, 2, 'Why is excess foreign material, such as extra suture or hemostatic agent, avoided in the wound?',
  ['Foreign bodies increase the risk of infection', 'Foreign bodies make the wound heal faster', 'Foreign bodies are needed for scar formation', 'Foreign bodies help the patient feel less pain'],
  ['Foreign material lowers the number of bacteria needed to cause infection.', 'It doesn’t speed healing.', 'It isn’t needed for scarring.', 'It doesn’t relieve pain.'],
  'Leave as little foreign material as possible.', F('tissue handling'));
q(N, 2, 'When closing skin, why are the edges usually everted (turned slightly outward)?',
  ['Everted edges heal with a flatter, stronger scar', 'Inverted edges are always less painful for patients', 'Everted edges let the wound drain into the skin', 'Everted edges make the sutures easier to remove'],
  ['Eversion brings the dermis together and avoids a depressed scar.', 'Inverted edges heal poorly.', 'Eversion isn’t for drainage.', 'Suture removal isn’t the reason.'],
  'Evert the skin edges during closure for the best healing and a flat scar.', F('wound closure'));

// ───────── III.B.1.d Wound healing (13)
N = 'III.B.1.d';
q(N, 2, 'About how long does the inflammatory phase of wound healing last?',
  ['About the first 3–5 days', 'About 6 months to 1 year', 'Only the first 5 minutes after injury', 'About 3 to 4 weeks'],
  ['Inflammation starts at injury and lasts several days.', 'That is the maturation phase.', 'Hemostasis is immediate, but inflammation lasts longer.', 'That overlaps the proliferative phase.'],
  'Healing phases: inflammatory (days), proliferative (to ~3 weeks), maturation (up to 1–2 years).', F('wound healing'));
q(N, 2, 'How long can the maturation (remodeling) phase of wound healing last?',
  ['Up to 1–2 years', 'About 24 hours in all', 'About 1 week', 'About 2 days'],
  ['Collagen remodels and the scar strengthens for months to years.', '24 hours is far too short.', 'A week is too short.', 'Two days is too short.'],
  'Scars keep remodeling and gaining strength for a year or more.', F('wound healing'));
q(N, 1, 'What is wound dehiscence?',
  ['Partial or complete separation of the wound', 'Protrusion of organs out through an open wound', 'Excess scar tissue growing above the skin', 'A collection of blood under the incision'],
  ['Dehiscence is the wound coming apart.', 'That is evisceration.', 'That is a keloid or hypertrophic scar.', 'That is a hematoma.'],
  'Dehiscence may lead to evisceration, a surgical emergency.', F('wound healing'));
q(N, 2, 'Why does a low serum albumin (protein deficiency) delay wound healing?',
  ['Protein is needed to build tissue and collagen', 'Protein makes the sutures dissolve much too quickly', 'Protein lowers the patient’s oxygen levels', 'Protein causes the wound to bleed more'],
  ['Collagen synthesis and immune function need protein.', 'It doesn’t affect suture dissolution like that.', 'It doesn’t lower oxygen.', 'It doesn’t cause bleeding.'],
  'Nutrition (protein, vitamin C, zinc) supports healing.', F('wound healing'));
q(N, 2, 'Why are obese patients at higher risk of wound complications?',
  ['Fatty tissue has a poor blood supply', 'Fatty tissue produces extra collagen far too quickly', 'Fatty tissue blocks the effect of skin prep', 'Fatty tissue makes antibiotics work too well'],
  ['Adipose tissue is poorly vascularized; dead space and tension raise infection and dehiscence risk.', 'Collagen overproduction isn’t the issue.', 'Prep still works on skin.', 'Antibiotic dosing may need adjusting, not working too well.'],
  'Obesity: higher SSI and dehiscence risk.', F('wound healing'));
q(N, 2, 'How does prior radiation therapy to an area affect surgical wound healing?',
  ['It damages small vessels, slowing healing', 'It speeds healing by sterilizing all of the tissue', 'It has no effect after a few weeks', 'It makes the skin heal with no scar'],
  ['Radiation causes fibrosis and poor blood supply, impairing healing.', 'It doesn’t speed healing.', 'Effects can last years.', 'It doesn’t prevent scarring.'],
  'Irradiated tissue heals poorly and infects more easily.', F('wound healing'));
q(N, 3, 'How does a hypertrophic scar differ from a keloid?',
  ['A hypertrophic scar stays within the edges; a keloid grows beyond', 'A hypertrophic scar grows beyond the edges; a keloid stays within them', 'A hypertrophic scar is flat; a keloid is sunken below the skin', 'They are the same and the terms mean the same thing'],
  ['Hypertrophic scars are raised but confined; keloids extend past the original wound.', 'This reverses them.', 'Both are raised.', 'They differ in whether the scar spreads past the wound edges.'],
  'Keloids extend beyond the wound and often recur.', F('wound healing'));
q(N, 3, 'About how soon is a clean, closed incision sealed by new epithelium?',
  ['Within about 24 to 48 hours', 'Only after about 3 to 4 weeks', 'Only after about 6 months', 'Never, until sutures are removed'],
  ['Epithelial cells bridge a well-approximated incision within 1–2 days, which is why dressings protect it early.', 'Sealing occurs much sooner.', 'That is far too long.', 'Epithelialization doesn’t wait for suture removal.'],
  'Keep the dressing on to protect the incision while it seals.', F('wound healing'));
q(N, 1, 'What does healthy granulation tissue look like?',
  ['Red, moist, beefy', 'Black and dry', 'Yellow, stringy and soft', 'White and shiny'],
  ['Healthy granulation tissue is red and moist with new capillaries.', 'Black and dry suggests necrosis (eschar).', 'Yellow, stringy tissue suggests slough.', 'White and shiny suggests poor perfusion or tendon.'],
  'Granulation tissue fills wounds healing by second intention.', F('wound healing'));
q(N, 2, 'In a wound healing by second intention, what helps pull the wound edges together?',
  ['Contraction by myofibroblasts', 'Sutures placed every few days', 'Steri-Strips placed across the open wound', 'Skin staples placed after one week'],
  ['Myofibroblasts contract the wound, shrinking it as it fills.', 'Second intention wounds aren’t sutured.', 'Strips don’t close open wounds.', 'Staples aren’t used.'],
  'Second intention: granulation, contraction, epithelialization.', F('wound healing'));
q(N, 1, 'How does age usually affect wound healing?',
  ['Older adults tend to heal slower', 'Older adults always heal much faster', 'Age has no effect on healing', 'Only children heal slowly'],
  ['Aging slows cell turnover, circulation and immunity.', 'They don’t heal faster.', 'Age does affect healing through circulation and cell turnover.', 'Children usually heal quickly.'],
  'Advanced age is a risk factor for delayed healing.', F('wound healing'));
q(N, 2, 'Why does poor oxygen delivery (from anemia or poor circulation) delay healing?',
  ['Cells need oxygen to make collagen and kill bacteria', 'Oxygen makes the scar too thick and raised', 'Oxygen stops the wound from closing properly at all', 'Oxygen is only needed in the first hour'],
  ['Oxygen is required for collagen synthesis and white-cell killing of bacteria.', 'Oxygen doesn’t cause thick scars.', 'Oxygen helps closure.', 'Oxygen is needed throughout healing.'],
  'Good perfusion and oxygenation support healing.', F('wound healing'));
q(N, 1, 'How can chemotherapy affect wound healing?',
  ['It slows cell division, impairing healing', 'It speeds healing by killing all of the bacteria', 'It has no effect on surgical wounds', 'It makes scars disappear completely'],
  ['Chemotherapy targets dividing cells, including those that repair wounds.', 'It doesn’t speed healing.', 'It affects healing.', 'It doesn’t erase scars.'],
  'Timing of surgery and chemotherapy is planned to protect healing.', F('wound healing'));

// ───────── III.B.1.e Wound classification (11)
N = 'III.B.1.e';
q(N, 2, 'What is the wound class for an uncomplicated cesarean section?',
  ['Class II – Clean-contaminated', 'Class I – Clean', 'Class III – Contaminated', 'Class IV – Dirty/infected'],
  ['The genital tract is entered under controlled conditions.', 'Class I doesn’t enter a tract.', 'No gross spillage or break occurred.', 'There is no existing infection.'],
  'Entering GI, respiratory, genital or urinary tracts under control = Class II.', CDC('surgical wound classification'));
q(N, 2, 'A cystoscopy is done on a patient with sterile urine. What is the wound class?',
  ['Class II – Clean-contaminated', 'Class I – Clean', 'Class III – Contaminated', 'Class IV – Dirty/infected'],
  ['The urinary tract is entered without infection.', 'Class I doesn’t enter a tract.', 'No spillage or infected urine.', 'Class IV needs an existing infection, which isn’t present.'],
  'A cystoscopy in a patient with infected urine would raise the wound class.', CDC('surgical wound classification'));
q(N, 1, 'What is the wound class for an excisional breast biopsy?',
  ['Class I – Clean', 'Class II – Clean-contaminated', 'Class III – Contaminated', 'Class IV – Dirty/infected'],
  ['No hollow tract is entered and there is no inflammation.', 'Class II needs a tract to be entered, which doesn’t happen here.', 'No contamination occurred.', 'Class IV needs an existing infection, which isn’t present.'],
  'Class I: no tract entered, no inflammation, no break in technique.', CDC('surgical wound classification'));
q(N, 2, 'What is the wound class for a tonsillectomy?',
  ['Class II – Clean-contaminated', 'Class I – Clean', 'Class III – Contaminated', 'Class IV – Dirty/infected'],
  ['The oropharynx (respiratory/alimentary tract) is entered.', 'Class I doesn’t enter a tract, but this procedure does.', 'There is no gross spillage.', 'No acute infection is present in an elective case.'],
  'Entering the oropharynx under controlled conditions is Class II.', CDC('surgical wound classification'));
q(N, 1, 'What is the wound class for an elective total knee arthroplasty?',
  ['Class I – Clean', 'Class II – Clean-contaminated', 'Class III – Contaminated', 'Class IV – Dirty/infected'],
  ['No tract is entered and there is no infection.', 'Class II needs a tract to be entered, which doesn’t happen here.', 'Class III needs gross contamination, which didn’t occur.', 'Class IV needs an existing infection or pus, which isn’t present.'],
  'Most elective orthopedic implant cases are Class I.', CDC('surgical wound classification'));
q(N, 1, 'An abscess is incised and drained. What is the wound class?',
  ['Class IV – Dirty/infected', 'Class I – Clean', 'Class II – Clean-contaminated', 'Class III – Contaminated'],
  ['An existing infection (pus) makes it Class IV.', 'Class I can’t apply when infection is present.', 'It isn’t a controlled tract entry.', 'Pus makes it Class IV.'],
  'Pus or an existing infection at the site makes the wound Class IV.', CDC('surgical wound classification'));
q(N, 3, 'During an elective clean case, a non-sterile instrument is used inside the wound before anyone notices. How may this affect the wound class?',
  ['It is a major break in technique, making it Class III', 'It doesn’t matter, so the wound stays Class I', 'It makes the wound Class IV because it is dirty', 'It makes the wound Class II because a tract was entered'],
  ['A major break in sterile technique raises the class to contaminated.', 'Major breaks change the class.', 'Class IV needs existing infection.', 'No tract was entered.'],
  'Report breaks in technique; they can change the wound class.', CDC('surgical wound classification'));
q(N, 2, 'What is the wound class for an uncomplicated lobectomy of the lung?',
  ['Class II – Clean-contaminated', 'Class I – Clean', 'Class III – Contaminated', 'Class IV – Dirty/infected'],
  ['The respiratory tract (bronchus) is entered under control.', 'Class I doesn’t enter a tract, but this procedure does.', 'Class III needs gross spillage or a major break in technique, which didn’t happen.', 'Class IV needs an existing infection or pus, which isn’t present.'],
  'Entering the respiratory tract = Class II.', CDC('surgical wound classification'));
q(N, 1, 'An elective bowel resection is done with no spillage or break in technique. What is the wound class?',
  ['Class II – Clean-contaminated', 'Class I – Clean', 'Class III – Contaminated', 'Class IV – Dirty/infected'],
  ['The GI tract is entered under controlled conditions.', 'Class I doesn’t enter a tract, but the bowel is opened here.', 'Class III needs gross spillage, which didn’t occur.', 'Class IV needs an existing infection or pus, which isn’t present.'],
  'Gross spillage from the bowel would make the wound Class III.', CDC('surgical wound classification'));
q(N, 2, 'A necrotic, infected diabetic foot ulcer is debrided. What is the wound class?',
  ['Class IV – Dirty/infected', 'Class I – Clean', 'Class II – Clean-contaminated', 'Class III – Contaminated'],
  ['Existing infection with devitalized tissue is Class IV.', 'Class I can’t apply to an infected wound.', 'It isn’t a controlled tract entry.', 'Existing infection makes it IV.'],
  'Devitalized, infected tissue = Class IV.', CDC('surgical wound classification'));
q(N, 2, 'How does wound class affect antibiotic decisions?',
  ['Higher classes carry more risk and may need treatment', 'Wound class has no effect on antibiotic use at all in surgery', 'Only Class I wounds receive any antibiotics', 'Class IV wounds never receive antibiotics'],
  ['Clean-contaminated and higher wounds carry more risk; dirty wounds are treated as infections.', 'Wound class guides antibiotic use.', 'Prophylaxis use isn’t limited to Class I.', 'Infected wounds are treated.'],
  'Wound class predicts SSI risk and guides antibiotics.', CDC('surgical site infection'));

// ───────── III.B.2 Factors influencing infection (12)
N = 'III.B.2';
q(N, 3, 'During a long case, when is a prophylactic dose of cefazolin usually repeated?',
  ['About every 4 hours, or after heavy bleeding', 'Every 30 minutes for the whole case', 'Only once the case is completely finished and closed', 'Never, since one dose lasts for 24 hours'],
  ['Redosing keeps tissue levels adequate (cefazolin about every 4 hours, or after blood loss over about 1,500 mL).', 'Every 30 minutes is too often.', 'After the case is too late for prophylaxis.', 'One dose doesn’t cover long cases.'],
  'Redose prophylactic antibiotics in long cases or with heavy blood loss.', CDC('surgical site infection'));
q(N, 2, 'Why is blood glucose controlled around the time of surgery?',
  ['High glucose impairs white cells, raising SSI risk', 'Low glucose makes the anesthetic work too well', 'High glucose makes the sutures dissolve more quickly', 'Glucose control only matters for children'],
  ['Hyperglycemia weakens immune function; glucose is kept below about 200 mg/dL.', 'That isn’t the reason.', 'It doesn’t affect suture dissolution.', 'It matters for adults too.'],
  'Perioperative glycemic control lowers SSI risk.', CDC('surgical site infection'));
q(N, 2, 'Why might a patient who carries Staph aureus in the nose be given nasal mupirocin before surgery?',
  ['To reduce the patient’s own Staph aureus', 'To numb the nose before the endotracheal tube is inserted', 'To stop nosebleeds during the surgery', 'To treat an allergy to the skin prep'],
  ['Decolonization lowers the risk of SSI from the patient’s own S. aureus.', 'Mupirocin isn’t an anesthetic.', 'It isn’t for bleeding.', 'It isn’t for allergy.'],
  'Decolonization targets endogenous S. aureus.', CDC('surgical site infection'));
q(N, 1, 'In the chain of infection, what is the surgical incision?',
  ['A portal of entry', 'A reservoir', 'A portal of exit', 'A mode of transmission'],
  ['Organisms enter the body through the incision.', 'A reservoir is where organisms live.', 'A portal of exit is where they leave.', 'Transmission is how they travel.'],
  'Chain: agent, reservoir, portal of exit, transmission, portal of entry, susceptible host.', CDC('chain of infection'));
q(N, 2, 'Why are drains often brought out through a separate stab wound rather than the incision?',
  ['To lower infection risk in the main incision', 'To make the drain easier for the patient to see and empty', 'To let the incision be closed with tape only', 'To make the drain drain more slowly'],
  ['A drain through the incision can act as a pathway for bacteria into the wound.', 'Visibility isn’t the reason.', 'Closure method isn’t the reason.', 'Speed of drainage isn’t the reason.'],
  'Drains through separate sites reduce wound contamination.', F('drains'));
q(N, 2, 'A patient scheduled for elective joint replacement has an active urinary tract infection. What is usually recommended?',
  ['Treat the infection before the elective surgery', 'Proceed, since the infection is far from the knee', 'Proceed, but skip the prophylactic antibiotic', 'Cancel joint replacement permanently'],
  ['Remote infections raise SSI risk and are treated before elective surgery.', 'Remote infection can seed the implant.', 'Prophylaxis would still be needed.', 'Surgery can proceed after treatment.'],
  'Treat remote infections before elective surgery.', CDC('surgical site infection'));
q(N, 2, 'Why does a long hospital stay before surgery increase infection risk?',
  ['The patient becomes colonized with hospital organisms', 'The patient’s skin becomes too clean to protect itself', 'The patient’s antibiotics stop working after a week', 'The patient’s blood type changes in the hospital'],
  ['Longer preoperative stays allow colonization with resistant hospital flora.', 'Skin doesn’t become “too clean”.', 'Antibiotics don’t stop working this way.', 'Blood type doesn’t change.'],
  'Shorter preoperative stays lower SSI risk.', CDC('surgical site infection'));
q(N, 3, 'About how many bacteria per gram of tissue is classically thought to overwhelm a wound and cause infection?',
  ['About 100,000 (10⁵)', 'About 10', 'About 100', 'About 1,000,000,000,000'],
  ['Around 10⁵ organisms per gram of tissue is the classic threshold for infection.', 'Ten is too few.', '100 is too few.', 'The threshold is far lower than this.'],
  'Lower bacterial load (cleaning, irrigation, asepsis) reduces infection.', F('surgical site infection'));
q(N, 3, 'How long is prophylactic antibiotic therapy usually continued after a clean surgery?',
  ['Usually not beyond 24 hours after surgery', 'For at least 2 weeks after every surgery', 'Until the sutures or staples are removed', 'For as long as the patient is in the hospital'],
  ['Prolonged prophylaxis doesn’t lower SSI and promotes resistance.', 'Two weeks is excessive.', 'Suture removal isn’t the guide.', 'Hospital stay isn’t the guide.'],
  'Short-course prophylaxis prevents resistance and C. diff.', CDC('surgical site infection'));
q(N, 3, 'Why does a foreign body, such as suture or mesh, change the risk of infection?',
  ['Far fewer bacteria are needed to cause infection', 'It makes bacteria unable to survive in the wound', 'It has no effect on the risk of infection at all', 'It increases blood flow so that infection is less likely'],
  ['Foreign material sharply lowers the infecting dose of bacteria.', 'It doesn’t kill bacteria.', 'It increases risk.', 'It doesn’t increase blood flow.'],
  'Minimize foreign material; use strict asepsis with implants.', F('surgical site infection'));
q(N, 2, 'Why do laparoscopic procedures often have lower wound infection rates than open ones?',
  ['Smaller incisions expose less tissue', 'Laparoscopic cases never need any antibiotics at all', 'The CO₂ used sterilizes the whole abdomen', 'Laparoscopic cases are always much shorter'],
  ['Small incisions reduce tissue exposure and trauma.', 'Antibiotics may still be needed.', 'CO₂ doesn’t sterilize.', 'They aren’t always shorter.'],
  'Minimally invasive approaches lower SSI risk.', F('minimally invasive surgery'));
q(N, 1, 'Compared with elective surgery, what is the infection risk of emergency surgery?',
  ['Usually higher', 'Usually lower', 'Exactly the same', 'Close to zero'],
  ['Emergency cases have less preparation and more contamination.', 'It is higher, not lower.', 'It isn’t the same.', 'It isn’t near zero.'],
  'Emergency surgery is a risk factor for SSI.', CDC('surgical site infection'));

write('micro-b4');
