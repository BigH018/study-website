// Run from repo root: node scripts/authoring/admin-b4.mjs content-batches
// Admin batch 4 (bank doubling): II.A.1 revise cards (5), II.A.2 cost containment (8), II.A.3 use cards (5),
// II.A.4 disaster plans (8), II.A.5 hazards (14), II.A.6 electricity (10).
import { author } from './lib.mjs';
const OUT = process.argv[2];
const { q, write } = author('admin', { outDir: OUT, stateFile: 'content-batches/admin-state.json', initialKeys: [25, 25, 25, 25] });
const F = (topic) => `Fuller – Surgical Technology, ${topic}`;
const AORN = (topic) => `AORN Guidelines, ${topic}`;

// ───────── II.A.1 Revise preference cards (5)
let N = 'II.A.1';
q(N, 2, 'A supply item on many preference cards has been discontinued and replaced. What should happen to the cards?',
  ['Update them to the replacement item', 'Leave them, since staff will learn the new item over time', 'Delete the line, so the item is no longer pulled at all', 'Keep the old item listed so that the surgeon notices the change'],
  ['Cards are updated when products change so the right items are pulled.', 'Outdated cards cause wrong picks and delays.', 'Deleting the line means the needed item isn’t pulled.', 'Listing an unavailable item causes confusion.'],
  'Keep preference cards current when products change.', F('preference cards'));
q(N, 1, 'How often should preference cards be reviewed, as good practice?',
  ['On a schedule, such as yearly, and when practice changes', 'Only when a surgeon complains that something is missing from the cart', 'Never, once a card has been approved by the surgeon', 'Only when the surgeon retires or leaves the facility'],
  ['Regular review plus updates when practice changes keeps cards accurate.', 'Waiting for complaints leads to errors and waste.', 'Practice changes, so cards must too.', 'That is far too rare.'],
  'Review cards on a schedule and when changes occur.', F('preference cards'));
q(N, 2, 'A surgeon develops a latex allergy. What should happen to their preference cards?',
  ['Update every card to latex-free items, clearly marked', 'Add a note only on the card for the surgeon’s most common case', 'Leave the cards as they are, since the surgeon will tell the team each time', 'Remove the surgeon’s glove size so no gloves are pulled at all'],
  ['All cards need latex-free items and a clear allergy alert.', 'Every procedure needs the change.', 'Relying on memory risks exposure.', 'Gloves are still needed.'],
  'Allergy changes must be reflected on every card.', F('preference cards'));
q(N, 2, 'At a debrief, the team notes the surgeon always needs a specific positioning device not on the card. What should happen?',
  ['Request a card update so the device is ready next time', 'Remember it personally for the next time this case comes up', 'Tell the surgeon to bring the device to each case', 'Leave it off, since it is only needed in this one procedure'],
  ['Debrief findings should update the card so the whole team benefits.', 'Personal memory doesn’t help other staff.', 'Surgeons don’t bring equipment.', 'Procedure-specific items belong on that procedure’s card.'],
  'Use debriefs to improve preference cards.', F('preference cards'));
q(N, 1, 'Why is the date of the last revision often shown on a preference card?',
  ['So staff can see how current it is', 'So the surgeon can bill for updates', 'So the card can expire like a drug', 'So the card can’t be changed again'],
  ['A revision date shows when the card was last checked.', 'Updates aren’t billed.', 'Cards don’t expire like drugs.', 'Cards can always be updated.'],
  'Track preference card revisions with the date of each review or change.', F('preference cards'));

// ───────── II.A.2 Cost containment (8)
N = 'II.A.2';
q(N, 2, 'What is the role of a value analysis committee in a hospital?',
  ['To review products for quality, safety and cost before purchase', 'To set the salaries of the surgical team based on their yearly output', 'To decide which patients will be offered elective surgery', 'To inspect the OR rooms for cleanliness each morning'],
  ['Value analysis teams evaluate products on clinical value and cost.', 'Salaries aren’t set this way.', 'Patient selection isn’t their role.', 'Cleanliness checks are separate.'],
  'Value analysis balances quality, safety and cost.', AORN('product evaluation'));
q(N, 2, 'How can custom procedure packs help contain costs?',
  ['They bundle common items, saving time and packaging', 'They let staff open extra items without them being charged', 'They remove the need to count the sponges and sharps in a case', 'They are always cheaper than any single item bought alone'],
  ['Custom packs reduce setup time and packaging when designed well.', 'Items are still tracked.', 'Counts are still required.', 'Not every item is cheaper in a pack; they must be reviewed.'],
  'Design custom packs to include only items regularly used.', AORN('product evaluation'));
q(N, 2, 'How can showing item costs on preference cards help?',
  ['Surgeons and staff can make cost-aware choices', 'Patients can choose the cheapest surgeon', 'Vendors can raise their prices on the most popular items', 'Staff can be paid by how much they save'],
  ['Cost visibility encourages thoughtful use of supplies.', 'Patients don’t use cards.', 'It isn’t for vendors.', 'Pay isn’t based on this.'],
  'Cost transparency supports value-based choices.', F('cost containment'));
q(N, 2, 'Which practice saves energy without affecting patient safety?',
  ['Turning off equipment and lights in unused ORs', 'Turning off the ventilation during surgery to save power', 'Running fewer suction units during a busy case', 'Lowering the OR temperature below the safe range'],
  ['Unused rooms can have lighting and equipment off (and approved HVAC setbacks).', 'Ventilation during surgery protects patients.', 'Suction must be available.', 'Temperature must stay in range.'],
  'Save energy only where safety isn’t affected.', AORN('environmental responsibility'));
q(N, 1, 'Why should OR staff avoid stockpiling extra supplies in rooms?',
  ['Items expire or get damaged and are thrown away', 'It makes the room too heavy for the floor to hold', 'It is the only way to make sure supplies run out', 'It makes the room warmer than the recommended safe temperature'],
  ['Excess stock in rooms leads to expired or damaged items and waste.', 'Floor load isn’t the issue.', 'Stockpiling doesn’t make supplies run out.', 'Temperature isn’t affected.'],
  'Keep room stock at par levels to avoid expired or damaged supplies.', F('cost containment'));
q(N, 2, 'Why is accurate charge capture of supplies used in a case important?',
  ['It keeps billing and inventory correct', 'It lets staff take leftover supplies home', 'It tells the surgeon which scrub was faster at setup', 'It shows how long the patient stayed asleep'],
  ['Accurate charging supports correct billing and restocking.', 'Supplies aren’t taken home.', 'It isn’t about speed.', 'It doesn’t measure anesthesia time.'],
  'Document supplies used accurately for billing and inventory.', F('cost containment'));
q(N, 2, 'How does efficient room turnover help control costs?',
  ['OR time is expensive, so less idle time lowers cost', 'Fast turnover lets cleaning steps be skipped safely', 'It means fewer instruments need to be sterilized', 'It removes the need for staff breaks during the day'],
  ['Shorter safe turnover means less costly idle OR time.', 'Cleaning steps are never skipped.', 'Instrument use doesn’t change.', 'Breaks are still needed.'],
  'Turn rooms over efficiently, never at the cost of safety.', F('cost containment'));
q(N, 1, 'Which practice reduces waste of linen and drapes?',
  ['Opening only the drapes and towels the case needs', 'Opening two of every drape in case one is dropped', 'Using towels to wipe up every small drop on the floor', 'Throwing away any towel that has been unfolded'],
  ['Opening only what is needed reduces waste.', 'Doubling up wastes supplies.', 'Floors are cleaned with proper tools.', 'Unused clean towels can be returned per policy.'],
  'Avoid opening supplies the case doesn’t need; it wastes money and material.', F('cost containment'));

// ───────── II.A.3 Create, maintain and use cards (5)
N = 'II.A.3';
q(N, 2, 'There is no preference card for a procedure a surgeon is doing for the first time. What is the best approach?',
  ['Start from a standard card and confirm it with the surgeon', 'Guess from a different surgeon’s card for a different procedure entirely', 'Wait until the surgeon arrives, then pull everything at once', 'Open every instrument set in the department just in case'],
  ['A standard card plus surgeon input gives a safe starting point, then a new card is made.', 'Guessing from unrelated cards misses items.', 'Waiting delays the case.', 'Opening everything wastes supplies.'],
  'Use standard cards and surgeon input to create new ones.', F('preference cards'));
q(N, 1, 'How are items usually grouped on a preference card?',
  ['By type, such as instruments, supplies and sutures', 'By cost, with the most expensive items listed first', 'By color, to make the card easier to read quickly', 'By supplier, so that items can be ordered from one single vendor'],
  ['Grouping by category makes cards easy to use.', 'Cost order isn’t the standard layout.', 'Color isn’t the grouping.', 'Supplier isn’t the grouping.'],
  'Organize preference cards in logical categories so items are easy to find.', F('preference cards'));
q(N, 1, 'Why are electronic preference cards often linked to the OR schedule?',
  ['So the right card loads for each scheduled case', 'So that patients can read the card before their surgery', 'So surgeons can change the schedule from the card', 'So the card can be deleted after each case ends'],
  ['Linking ensures the correct card is used for each case.', 'Patients don’t use cards.', 'Cards don’t change schedules.', 'Cards are kept, not deleted.'],
  'Electronic cards integrate with scheduling and pick lists.', F('preference cards'));
q(N, 1, 'How can preference cards help new staff?',
  ['They show each surgeon’s routine for each procedure', 'They replace the need for any formal orientation at all', 'They tell new staff which surgeons to avoid', 'They list the break times for the whole team'],
  ['Cards teach surgeon- and procedure-specific setups.', 'Orientation is still needed.', 'They don’t rate surgeons.', 'They don’t list breaks.'],
  'Preference cards are a key learning tool for new and traveling staff.', F('preference cards'));
q(N, 1, 'Who usually maintains the preference card system?',
  ['Designated staff, with surgeon input', 'The patients, who update the cards after each surgery', 'The vendors, who add their own products to cards', 'No one, since cards update themselves over time'],
  ['A designated person or team keeps cards accurate, with surgeon approval.', 'Patients don’t edit cards.', 'Vendors don’t control cards.', 'Cards need active maintenance.'],
  'Assign responsibility for preference card upkeep.', F('preference cards'));

// ───────── II.A.4 Disaster plans (8)
N = 'II.A.4';
q(N, 1, 'What is an “external” disaster for a hospital?',
  ['An event outside, such as a crash, that brings in many patients', 'A fire in the OR suite that forces all of the staff to evacuate', 'A power failure that affects the whole hospital', 'A flood in the hospital’s basement storage rooms'],
  ['External disasters happen outside and overwhelm the hospital with patients.', 'An OR fire is internal.', 'A power failure is internal.', 'A basement flood is internal.'],
  'Internal disasters affect the facility; external ones bring in casualties.', F('disaster preparedness'));
q(N, 2, 'In START triage, what does a yellow tag mean?',
  ['Delayed: serious injuries that can wait a short time', 'Immediate: life-threatening injuries needing care now', 'Minor: walking wounded with small injuries', 'Expectant or deceased'],
  ['Yellow is delayed care.', 'Red is immediate.', 'Green is minor.', 'Black is expectant or deceased.'],
  'START: red (immediate), yellow (delayed), green (minor), black (expectant/dead).', F('disaster preparedness'));
q(N, 1, 'In START triage, which tag color is given to the “walking wounded”?',
  ['Green', 'Red', 'Yellow', 'Black'],
  ['Green marks minor injuries in patients who can walk.', 'Red is immediate.', 'Yellow is delayed.', 'Black is expectant or deceased.'],
  'In START triage, the walking wounded with minor injuries are tagged green.', F('disaster preparedness'));
q(N, 2, 'In mass-casualty triage, what does a black tag mean?',
  ['Expectant or deceased', 'Needs immediate surgery', 'Minor injuries only', 'Delayed but stable'],
  ['Black marks those who are dead or not expected to survive with available resources.', 'Immediate is red.', 'Minor is green.', 'Delayed is yellow.'],
  'Triage aims to do the most good for the most people.', F('disaster preparedness'));
q(N, 1, 'Why do hospitals hold regular disaster drills?',
  ['So staff practice their roles before a real event', 'So staff can leave work early on drill days', 'So that the hospital can close the ORs for a whole week', 'So patients can be discharged without notice'],
  ['Drills test plans and train staff; accreditation requires them.', 'Drills aren’t time off.', 'ORs don’t close for drills.', 'Drills don’t affect discharges.'],
  'Practice disaster plans through regular drills.', 'The Joint Commission, emergency management');
q(N, 2, 'During a declared disaster, how are off-duty staff usually contacted?',
  ['Through a call-back system or list', 'By waiting for them to see it on the news', 'By sending a letter to their home address', 'They aren’t contacted until the start of their next shift'],
  ['Call-back systems bring in extra staff quickly.', 'Waiting is unreliable.', 'Letters are too slow.', 'Extra staff may be needed at once.'],
  'Know how you will be called in during a disaster.', F('disaster preparedness'));
q(N, 2, 'What does “shelter in place” mean during an emergency?',
  ['Stay inside in a safe area instead of evacuating', 'Leave the building at once by the nearest exit door', 'Move all patients to the parking garage', 'Go home and wait for further instructions'],
  ['Sheltering in place keeps people inside, protected, when leaving is more dangerous.', 'That is evacuation.', 'That isn’t sheltering.', 'Staff stay on duty.'],
  'Know when to shelter in place and when to evacuate.', F('disaster preparedness'));
q(N, 3, 'A patient exposed to anthrax spores needs surgery. Which precautions are generally used for anthrax?',
  ['Standard Precautions, as it doesn’t spread person to person', 'Airborne isolation with a negative-pressure OR for all of the staff', 'Cancel the surgery, since anthrax can’t be operated on', 'Full hazmat suits for the entire surgical team'],
  ['Anthrax isn’t spread person to person, so Standard Precautions are used (after decontamination if needed).', 'Airborne isolation isn’t needed for anthrax.', 'Needed surgery can proceed.', 'Hazmat suits aren’t routine.'],
  'Know transmission routes of bioterrorism agents.', 'CDC, bioterrorism agents');

// ───────── II.A.5 Hazards (14)
N = 'II.A.5';
q(N, 1, 'How can high noise levels in the OR affect safety?',
  ['They can distract staff and hide alarms', 'They make the sterilizers work more quickly', 'They keep the patient from waking up too soon', 'They make the instruments stay sharper for longer'],
  ['Noise distracts and can mask alarms and communication.', 'Noise doesn’t affect sterilizers.', 'It isn’t an anesthetic.', 'It doesn’t affect instruments.'],
  'Control noise, especially during critical steps.', AORN('patient safety'));
q(N, 1, 'Which is a common slip and trip hazard in the OR?',
  ['Cords and fluid on the floor', 'Lights that are far too bright', 'Drapes that are too long for the table', 'Doors that close too slowly behind staff'],
  ['Cords and spilled fluid cause many falls.', 'Brightness isn’t a trip hazard.', 'Drape length isn’t a floor hazard.', 'Slow doors aren’t a trip hazard.'],
  'Manage cords and clean spills promptly to prevent slips, trips and falls.', AORN('workplace safety'));
q(N, 1, 'Which helps reduce strain from standing for long cases?',
  ['Anti-fatigue mats and supportive shoes', 'Standing on one foot to rest the other', 'Leaning on the patient during the case', 'Wearing open-toed shoes for comfort'],
  ['Mats and good footwear reduce fatigue and injury.', 'Standing on one foot strains the body.', 'Leaning on patients causes injury.', 'Open-toed shoes are unsafe in the OR.'],
  'Good ergonomics, such as mats and proper footwear, protects staff health.', AORN('workplace safety'));
q(N, 3, 'Where should a staff radiation dosimeter badge usually be worn?',
  ['At the collar, outside the lead apron', 'In a pocket under the lead apron', 'Clipped to the shoe down at floor level', 'Left in the locker during cases'],
  ['A collar badge outside the apron measures the dose to unshielded areas (a second badge may be worn under the apron per policy).', 'Under the apron alone underestimates head and neck dose.', 'Shoe level isn’t representative.', 'A badge in a locker measures nothing.'],
  'Wear dosimeters as the radiation safety program directs.', AORN('radiation safety'));
q(N, 2, 'A pregnant staff member works in cases using fluoroscopy. What is appropriate?',
  ['Declare the pregnancy and wear a fetal badge', 'Hide the pregnancy so that work duties don’t change at all', 'Stand close to the C-arm to finish faster', 'Remove the lead apron so it doesn’t press'],
  ['Declaring allows dose monitoring and protection; a fetal badge is worn under the apron.', 'Hiding prevents protection.', 'Distance reduces dose.', 'The apron is needed.'],
  'Pregnant workers: declare, monitor, use time-distance-shielding.', AORN('radiation safety'));
q(N, 2, 'How should compressed gas cylinders be stored?',
  ['Upright and secured in a holder or rack', 'Lying loose on the floor behind the door', 'Stacked on their sides in a corner', 'Leaning against the anesthesia machine'],
  ['Secured cylinders can’t fall and become projectiles.', 'Loose cylinders can roll or break valves.', 'Unsecured stacking is dangerous.', 'Leaning cylinders can fall.'],
  'Secure all compressed gas cylinders upright so they can’t fall.', AORN('workplace safety'));
q(N, 2, 'What do the pictograms on chemical labels (under the Globally Harmonized System) show?',
  ['The type of hazard, such as flammable', 'The price of the chemical per container', 'The date the chemical was manufactured', 'The department that ordered the chemical from the supplier'],
  ['GHS pictograms quickly show hazards like flammability or toxicity.', 'Price isn’t shown.', 'Dates aren’t pictograms.', 'Departments aren’t shown.'],
  'Read chemical labels (GHS pictograms) and Safety Data Sheets before use.', 'OSHA Hazard Communication Standard');
q(N, 2, 'For surgical smoke, how do high-filtration masks fit into protection?',
  ['They are secondary to smoke evacuation', 'They make smoke evacuation unnecessary in the room', 'They are only needed by the patient', 'They work better than any evacuator'],
  ['Local exhaust removes most plume; masks are an extra layer.', 'Evacuation is still needed.', 'Staff need protection.', 'Evacuators are the primary control.'],
  'Hierarchy of controls: engineering controls first, PPE second.', AORN('surgical smoke safety'));
q(N, 2, 'Which PPE is used when handling hazardous drugs such as chemotherapy in the OR?',
  ['Chemo-rated gloves (often double) and an impermeable gown', 'A standard surgical mask and no gloves of any kind at all', 'A lead apron and a thyroid shield', 'Cotton gloves and a cloth cover gown'],
  ['Chemo-tested gloves and impermeable gowns protect against absorption.', 'Gloves are essential.', 'Lead doesn’t protect from chemicals.', 'Cotton absorbs the drug.'],
  'Hazardous drugs: chemo-rated gloves, gowns, eye protection as needed.', AORN('hazardous drugs'));
q(N, 3, 'Why might staff who wear soft contact lenses take extra care when mixing methyl methacrylate bone cement?',
  ['The vapor can be absorbed by soft lenses', 'The cement makes the lenses fog over permanently for good', 'The lenses can be sterilized by the cement vapor', 'The lenses block all of the cement’s fumes'],
  ['MMA vapor can be absorbed by soft lenses and irritate the eyes.', 'Fogging isn’t the concern.', 'The vapor doesn’t sterilize lenses.', 'Lenses don’t block fumes.'],
  'MMA: ventilated or closed mixing; eye protection.', AORN('workplace safety'));
q(N, 2, 'How often are eyewash stations usually checked by flushing?',
  ['Weekly, to flush lines and confirm they work', 'Only after someone has had to use them in an accident', 'Once a year during the fire safety inspection', 'Never, since they only work in emergencies'],
  ['Weekly activation flushes stagnant water and confirms function (ANSI guidance).', 'Waiting risks failure when needed.', 'Yearly is too rare.', 'They must be tested.'],
  'Keep emergency eyewash stations working and accessible.', 'ANSI Z358.1, emergency eyewash');
q(N, 2, 'What is an oxygen-enriched atmosphere in terms of fire risk?',
  ['One with more than about 21% oxygen, where things burn more easily', 'One with less than 21% oxygen, where fires can’t start', 'One with only nitrogen, which puts out fires at once', 'One with carbon dioxide, which is used to inflate the abdomen in laparoscopy'],
  ['Above room-air oxygen, materials ignite more easily and burn hotter.', 'Lower oxygen reduces fire risk.', 'Pure nitrogen isn’t oxygen-enriched.', 'CO₂ isn’t an oxidizer.'],
  'Oxygen-enriched atmospheres (near the face, under drapes) increase fire risk.', AORN('fire safety'));
q(N, 2, 'Under OSHA’s Hazard Communication Standard, what do employees have a right to?',
  ['Information and training about their chemicals', 'Choose which chemicals the hospital buys for them', 'Refuse to wear any PPE they don’t like', 'Take chemicals home for personal use'],
  ['Workers have the right to know about workplace chemical hazards through labels, SDSs and training.', 'Purchasing isn’t their right under this rule.', 'PPE rules still apply.', 'Chemicals aren’t taken home.'],
  'Workers’ right to know is met through labels, Safety Data Sheets and training.', 'OSHA Hazard Communication Standard');
q(N, 3, 'What is the nominal hazard zone (NHZ) for a laser?',
  ['The area where laser exposure can exceed safe limits', 'The area outside the OR where visitors may wait', 'The area of skin that the laser is aimed at', 'The area where the laser unit is stored when it is not in use'],
  ['Within the NHZ, protective measures like eyewear are needed.', 'That isn’t the NHZ.', 'The target is within it, but the NHZ is larger.', 'Storage isn’t the NHZ.'],
  'Laser safety: NHZ, wavelength-specific eyewear, signage, laser safety officer.', 'ANSI Z136.3, safe use of lasers in health care');

// ───────── II.A.6 Electricity (10)
N = 'II.A.6';
q(N, 1, 'Which unit measures electrical current?',
  ['Ampere', 'Volt', 'Ohm', 'Kilowatt'],
  ['Current is measured in amperes (amps).', 'Volts measure electrical force.', 'Ohms measure resistance.', 'Watts measure power.'],
  'Current (amps), voltage (volts), resistance (ohms), power (watts).', F('electricity'));
q(N, 1, 'Which unit measures resistance to electrical flow?',
  ['Ohm', 'Ampere', 'Volt', 'Hertz'],
  ['Resistance is measured in ohms.', 'Amperes measure current.', 'Volts measure electrical force.', 'Hertz measures frequency.'],
  'Tissue resistance (impedance) affects ESU performance.', F('electricity'));
q(N, 3, 'According to Ohm’s law, what happens to current if resistance rises while voltage stays the same?',
  ['Current falls', 'Current rises', 'Current stays the same', 'Current reverses'],
  ['V = I × R, so with fixed voltage, higher resistance means less current.', 'Higher resistance lowers current; it doesn’t raise it.', 'With voltage fixed, a change in resistance must change the current.', 'Resistance changes the amount of current, not its direction.'],
  'Ohm’s law: voltage = current × resistance.', F('electricity'));
q(N, 3, 'Why do many ORs use an isolated power system?',
  ['To reduce shock risk if equipment fails', 'To make the lights brighter during the surgery itself', 'To lower the hospital’s electricity bill', 'To charge batteries faster during the case'],
  ['Isolated power limits current to ground during a first fault, and the LIM warns of the problem.', 'Isolated power doesn’t change how bright the lights are.', 'It is a safety system, not a way to save money.', 'It doesn’t affect how fast batteries charge.'],
  'Isolated power + line isolation monitor improve electrical safety.', F('electricity'));
q(N, 2, 'What does a ground fault circuit interrupter (GFCI) do?',
  ['It cuts power fast when it detects current leaking', 'It doubles the voltage for high-powered surgical equipment in use', 'It stores power so equipment runs during an outage', 'It converts alternating current to direct current'],
  ['GFCIs trip fast on leakage, protecting against shock, especially near water.', 'They don’t boost voltage.', 'That is a battery or UPS.', 'That is a rectifier.'],
  'GFCIs protect where water and electricity may meet.', F('electricity'));
q(N, 2, 'What is macroshock?',
  ['Current that enters through the skin, as from a faulty device', 'Current that enters directly at the heart, as through a pacing wire', 'A tiny static spark felt when touching metal', 'A shock from a fully grounded, working device'],
  ['Macroshock is current through the body via skin contact.', 'That describes microshock.', 'Static sparks aren’t macroshock.', 'Working grounded devices shouldn’t shock.'],
  'Macroshock (through skin) vs microshock (directly to the heart).', F('electricity'));
q(N, 1, 'How should an electrical plug be removed from an outlet?',
  ['By grasping the plug itself', 'By pulling hard on the cord', 'By kicking the cord loose from it', 'By yanking the device away from it'],
  ['Pulling the plug, not the cord, prevents damage to wires.', 'Pulling cords damages them.', 'Kicking damages cords and outlets.', 'Yanking damages cords.'],
  'Handle cords and plugs properly to prevent damage.', F('electricity'));
q(N, 2, 'In monopolar electrosurgery, how does current complete its circuit?',
  ['Through the patient to the pad and back to the generator', 'Only between the two tips of the forceps', 'Through the OR table frame to the floor', 'Through the surgeon’s gloves and down to the floor ground'],
  ['The patient is part of the circuit, with the pad returning current to the generator.', 'That describes bipolar.', 'Alternate paths cause burns.', 'Gloves aren’t part of the intended circuit.'],
  'Monopolar: active electrode → patient → dispersive pad → generator.', F('electrosurgery'));
q(N, 3, 'What is direct coupling in electrosurgery?',
  ['The active electrode touching another metal instrument', 'Current passing through intact insulation without any direct contact', 'Current flowing only between the bipolar tips', 'The pad sticking firmly to the patient’s skin'],
  ['If the active electrode touches another metal object, that object can burn tissue it contacts.', 'That is capacitive coupling.', 'That is normal bipolar function.', 'That is correct pad contact.'],
  'Avoid activating the ESU while touching other metal instruments.', F('electrosurgery'));
q(N, 1, 'Why should electrical equipment not be handled with wet hands?',
  ['Water lowers resistance, so shock is likelier', 'Water makes the equipment much heavier to lift', 'Water makes the screens harder to read', 'Water damages the gloves of the staff'],
  ['Wet skin conducts current more easily, raising shock risk.', 'Weight isn’t the issue.', 'Readability isn’t the issue.', 'Gloves aren’t the issue.'],
  'Keep hands and electrical equipment dry to reduce the risk of shock.', F('electricity'));

write('admin-b4');
