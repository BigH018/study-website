// Run from repo root: node scripts/authoring/admin-b3.mjs content-batches
// Admin batch 3: II.A.8 interpersonal skills and group dynamics (8), II.A.9 cultural diversity (6),
// II.A.10 death and dying (7), II.A.11 preceptor (4), II.A.12 assist other ORs (3), II.A.13 mentor (4).
import { author } from './lib.mjs';
const OUT = process.argv[2];
const { q, write } = author('admin', { outDir: OUT, stateFile: 'content-batches/admin-state.json' });
const F = 'Fuller – Surgical Technology';
const AORN = 'AORN Guidelines for Perioperative Practice';
const COM = `${F}, communication and teamwork`;
const DD = `${F}, death and dying`;
const ED = `${F}, the surgical technologist as educator`;

// ───────── II.A.8 Interpersonal skills and group dynamics (8)
let T = 'II.A.8';
q(T, 2, 'The surgeon asks for a 3-0 silk tie. How does closed-loop communication work here?',
  ['The scrub repeats "3-0 silk tie" back before passing it', 'The scrub passes it silently, since speaking slows the case', 'The circulator writes it down without saying anything', 'The scrub nods and passes whichever suture is nearest'],
  ['Repeating the request back confirms it was heard correctly.', 'Silent passing misses the check.', 'Closed-loop is a spoken confirmation between sender and receiver.', 'Passing the wrong item is unsafe.'],
  'Closed-loop communication: the receiver repeats the message back to confirm it.', COM);
q(T, 1, 'What does SBAR stand for?',
  ['Situation, Background, Assessment, Recommendation', 'Safety, Bleeding, Airway, Resuscitation status', 'Surgeon, Bedside, Anesthesia, Recovery', 'Sterile, Barrier, Asepsis, Routine'],
  ['SBAR is a structured format for clear, concise communication.', 'These are not the SBAR terms.', 'These are not the SBAR terms.', 'These are not the SBAR terms.'],
  'SBAR structures handoffs and urgent communication.', COM);
q(T, 2, 'Two team members disagree about how to set up the back table. What is the best way to resolve it?',
  ['Talk privately, using policy or a supervisor if needed', 'Argue about it in front of the patient so everyone can see', 'Ignore each other for the rest of the shift to avoid trouble', 'Complain about the other person to the patient’s family'],
  ['Private, respectful discussion and escalation through the right channels resolve conflict professionally.', 'Arguing in front of patients is unprofessional.', 'Avoidance harms teamwork and safety.', 'Involving families is inappropriate.'],
  'Resolve conflict privately and respectfully, escalating through the chain of command if needed.', COM);
q(T, 3, 'A scrub believes the surgeon is about to use an instrument that touched the floor. What should the scrub do?',
  ['Speak up clearly at once', 'Say nothing, because the surgeon outranks the scrub', 'Mention it after the case, during the debrief only', 'Write it on the count board for someone to notice'],
  ['Any team member must speak up immediately about a safety risk (e.g., "I’m concerned… this is a safety issue").', 'Rank does not override patient safety.', 'Waiting lets harm happen.', 'A written note may not be seen in time.'],
  'Speak up immediately about safety concerns, whatever the hierarchy (CUS: Concerned, Uncomfortable, Safety issue).', `TeamSTEPPS, mutual support`);
q(T, 2, 'Why is assertive communication better than aggressive communication in the OR?',
  ['It is clear while respecting others', 'It wins every argument quickly and firmly', 'It avoids talking to the surgeon at all', 'It lets others decide everything for you'],
  ['Assertive communication is clear and respectful, supporting teamwork.', 'Winning arguments is not the goal; safety is.', 'Avoidance is passive, not assertive.', 'That is passive communication.'],
  'Assertive communication is clear and respectful; aggressive communication harms teamwork.', COM);
q(T, 1, 'Why can communication be harder in the OR than elsewhere?',
  ['Masks and noise make speech hard to hear', 'Team members are not allowed to talk to each other', 'Everyone speaks a different language in surgery', 'The lights stop people from hearing well'],
  ['Masks muffle speech and hide expressions, and equipment adds noise, so clear speech and repeating back matter.', 'Team members do communicate.', 'Language is not the usual barrier.', 'Lights do not affect hearing.'],
  'Masks and noise make OR communication harder, so speak clearly and confirm.', COM);
q(T, 2, 'A colleague is repeatedly rude and belittling to junior staff. What is the appropriate step?',
  ['Report it through the facility’s process', 'Copy the behavior, so juniors learn to cope', 'Ignore it, because it is part of OR culture', 'Post about it on social media to warn others'],
  ['Disruptive behavior threatens safety and teamwork and is reported through proper channels.', 'Copying it spreads harm.', 'It should not be accepted as normal.', 'Social media posts are unprofessional and may breach privacy.'],
  'Disruptive behavior is reported through the facility’s process.', `The Joint Commission, behaviors that undermine a culture of safety`);
q(T, 2, 'What is active listening?',
  ['Giving full attention and checking you understood', 'Planning your answer while the other person talks', 'Interrupting to show you already know the answer', 'Listening only to the parts that interest you'],
  ['Active listening means attending fully and confirming understanding (e.g., summarizing).', 'Planning while listening means not truly listening.', 'Interrupting is not active listening.', 'Selective listening misses information.'],
  'Active listening: full attention plus checking understanding.', COM);

// ───────── II.A.9 Cultural diversity (6)
T = 'II.A.9';
q(T, 2, 'An adult Jehovah’s Witness patient refuses blood transfusion. What should the team do?',
  ['Respect the decision and plan around it', 'Give blood anyway if the bleeding becomes heavy', 'Ask the family to sign a consent for blood instead', 'Cancel the surgery without speaking to the patient'],
  ['A competent adult’s documented refusal is respected; alternatives (e.g., some may accept cell salvage) are discussed in advance.', 'Transfusing against a competent refusal is battery.', 'Family cannot override a competent adult’s decision.', 'The plan is discussed with the patient, not cancelled unilaterally.'],
  'Respect a competent patient’s refusal of blood and plan alternatives in advance.', `${F}, cultural and religious considerations`);
q(T, 1, 'A patient asks to keep a religious item with them in surgery. What is the usual approach?',
  ['Allow it if it is safe, securing it as policy allows', 'Always refuse, since nothing personal may enter the OR', 'Take it away without telling the patient', 'Let the patient decide where to place it on the field'],
  ['Many facilities allow religious items when safe, often taped or secured away from the field.', 'Blanket refusal ignores the patient’s needs.', 'Removing it secretly is disrespectful.', 'Personal items are never placed on the sterile field.'],
  'Accommodate religious items when safe, following policy.', `${F}, cultural considerations`);
q(T, 2, 'A patient prefers to be cared for by staff of the same gender for modesty reasons. What is appropriate?',
  ['Accommodate it when possible', 'Refuse, because the request is not medically necessary', 'Tell the patient that modesty does not matter in surgery', 'Ignore it once the patient is under anesthesia'],
  ['Respecting modesty and dignity, as far as staffing allows, is part of culturally competent care.', 'Requests are considered even if not medical.', 'Dismissing the request is disrespectful.', 'Dignity matters under anesthesia too.'],
  'Respect modesty preferences when possible and protect dignity throughout.', `${F}, cultural considerations`);
q(T, 2, 'What is cultural competence in perioperative care?',
  ['Adapting care to each patient’s beliefs', 'Treating every patient exactly the same in every way', 'Learning a single fact about each culture to apply to everyone', 'Asking patients to follow the culture of the hospital staff'],
  ['Cultural competence is awareness and respect, adapting care to the individual.', 'Identical care can ignore important needs.', 'Stereotyping is not competence.', 'Patients are not asked to adopt staff culture.'],
  'Cultural competence adapts care to each patient’s beliefs without stereotyping.', `${F}, cultural considerations`);
q(T, 3, 'A patient from another culture shows little outward sign of pain after surgery. What should the team keep in mind?',
  ['Pain expression varies, so assess it directly', 'The patient is not in pain, because they look calm', 'Pain relief should be withheld until they complain', 'The patient is being difficult and should be ignored'],
  ['Cultural norms affect how pain is shown, so it is assessed directly, not assumed.', 'Calm appearance does not mean no pain.', 'Withholding relief is poor care.', 'Labeling the patient is disrespectful.'],
  'Pain expression varies by culture; assess it directly.', `${F}, cultural considerations`);
q(T, 1, 'Why should staff avoid stereotyping patients by culture?',
  ['Each person’s beliefs and needs are individual', 'Stereotypes always make care too expensive', 'Stereotypes are only a problem in large hospitals', 'Stereotypes make the case take much longer'],
  ['People within any culture differ; care is based on the individual.', 'Cost is not the issue.', 'Stereotyping is a problem anywhere.', 'Time is not the issue.'],
  'Care is individualized; stereotypes lead to poor, disrespectful care.', `${F}, cultural considerations`);

// ───────── II.A.10 Death and dying (7)
T = 'II.A.10';
q(T, 1, 'What are the five stages of grief described by Kübler-Ross?',
  ['Denial, anger, bargaining, depression, acceptance', 'Shock, fear, sadness, relief, recovery and growth', 'Anger, guilt, blame, sorrow, peace and closure', 'Denial, panic, hope, despair, closure and healing'],
  ['Kübler-Ross described denial, anger, bargaining, depression and acceptance (DABDA).', 'These are not her stages.', 'These are not her stages.', 'These are not her stages.'],
  'Kübler-Ross stages: denial, anger, bargaining, depression, acceptance (DABDA).', DD);
q(T, 2, 'A patient dies in the OR and the death will be investigated by the medical examiner. What should the team do with tubes and lines?',
  ['Leave them all in place', 'Remove them all and clean the body before the family visits', 'Remove only the ones that were not working at the time', 'Cut them short and discard the removed pieces'],
  ['In medical examiner cases, tubes and lines are left in place as evidence.', 'Removing and cleaning can destroy evidence.', 'All are left in place.', 'Cutting and discarding alters evidence.'],
  'In medical examiner cases, leave all tubes, lines and drains in place.', DD);
q(T, 2, 'Who determines and documents the time of death?',
  ['A physician or authorized provider', 'The scrub, at the end of the case', 'The circulator, from the wall clock', 'The patient’s family, when they arrive'],
  ['Death is pronounced and documented by an authorized provider.', 'The scrub does not pronounce death.', 'The circulator records events but does not pronounce death.', 'The family does not pronounce death.'],
  'An authorized provider pronounces and documents death.', DD);
q(T, 3, 'During an organ procurement procedure from a brain-dead donor, why does the anesthesia team still support breathing and circulation?',
  ['To keep the organs perfused until they are removed', 'Because the donor may wake up during the procedure', 'Because the law requires anesthesia for every procedure', 'To make the procedure look like a routine operation'],
  ['Ventilation and circulation are maintained so organs stay oxygenated until procurement.', 'Brain death is irreversible.', 'Support is about organ viability, not a legal rule for all procedures.', 'Appearance is not the reason.'],
  'In brain-dead donors, support continues to keep organs viable until procurement.', `${F}, organ procurement`);
q(T, 2, 'Who is notified when a patient is a possible organ donor?',
  ['The organ procurement organization', 'The local newspaper', 'The patient’s employer', 'The hospital billing office'],
  ['Hospitals must refer possible donors to the OPO, which manages donation.', 'The press is not involved.', 'Employers are not involved.', 'Billing is not the referral point.'],
  'Possible donors are referred to the organ procurement organization.', `${F}, organ procurement`);
q(T, 2, 'After a patient death in the OR, how can staff be supported?',
  ['A debrief and access to support services', 'Going straight to the next case without discussion', 'Not mentioning the death to anyone again', 'Blaming the most junior team member'],
  ['A death in the OR is stressful; debriefing and support services help staff cope.', 'Ignoring the event can harm staff wellbeing.', 'Silence does not help.', 'Blame is harmful and unfair.'],
  'Staff support after OR deaths includes debriefing and support services.', DD);
q(T, 1, 'What is the main goal of postmortem care when there is no medical examiner case?',
  ['To prepare the body with respect', 'To return the instruments to sterile processing quickly', 'To clean the OR before anyone sees the patient', 'To remove the patient’s identification bands'],
  ['Postmortem care cleans and positions the body respectfully and keeps identification, following policy.', 'Instruments are handled separately.', 'Respect for the patient comes first.', 'Identification is kept on the body.'],
  'Postmortem care treats the body with respect and keeps identification on it.', DD);

// ───────── II.A.11 Serve as preceptor (4)
T = 'II.A.11';
q(T, 2, 'A student is about to touch the sterile field with an unsterile glove. What should the preceptor do?',
  ['Stop them at once, then explain afterward', 'Let it happen so the student learns from it', 'Wait and talk about it at the end of the day', 'Report the student to the school before saying anything'],
  ['Patient safety comes first; the preceptor intervenes immediately and teaches afterward.', 'Allowing a break endangers the patient.', 'Waiting allows contamination.', 'Teaching and correction come before formal reports.'],
  'Preceptors intervene immediately to protect the patient, then teach.', ED);
q(T, 2, 'How should a preceptor give feedback to a student about a mistake?',
  ['Promptly, privately and specifically', 'Loudly in front of the team so others learn too', 'Only in the final written evaluation at the end', 'Through other students instead of directly'],
  ['Prompt, private, specific feedback helps learning and respects the student.', 'Public criticism is humiliating and unprofessional.', 'Waiting delays learning.', 'Feedback is given directly.'],
  'Give feedback promptly, privately and specifically.', ED);
q(T, 1, 'What is the main role of a preceptor?',
  ['To guide, teach and evaluate a learner', 'To do all of the learner’s work for them', 'To grade the learner without observing them', 'To take over the surgeon’s role during cases'],
  ['A preceptor teaches, supports and evaluates learners in the clinical setting.', 'Doing their work prevents learning.', 'Evaluation needs observation.', 'Preceptors do not take over the surgeon’s role.'],
  'Preceptors guide, teach and evaluate learners in practice.', ED);
q(T, 3, 'How should a preceptor increase a student’s responsibilities over a clinical rotation?',
  ['Gradually, as the student shows competence', 'All at once, on the first day of the rotation', 'Never, so the student stays only an observer', 'Only when the preceptor wants a break'],
  ['Responsibility grows as competence is shown, keeping patients safe.', 'Too much too soon risks errors.', 'Students must practice to learn.', 'Responsibility is not given for the preceptor’s convenience.'],
  'Increase a learner’s responsibility gradually as competence is shown.', ED);

// ───────── II.A.12 Assist other OR rooms (3)
T = 'II.A.12';
q(T, 2, 'A scrub relieves another scrub for a lunch break during a case. What must happen before the first scrub leaves?',
  ['A handoff of counts, field medications and progress', 'Nothing; the relief scrub can work it out alone', 'The relief scrub counts everything after the first scrub has gone', 'The surgeon is asked to stop the case until both scrubs agree'],
  ['A structured handoff (counts, meds, specimens, plans) keeps the case safe during relief.', 'Lack of handoff causes errors.', 'Counts are done together during the handoff.', 'The case usually continues during a handoff.'],
  'Relief requires a handoff of counts, medications, specimens and progress.', `${AORN}, patient handoffs`);
q(T, 1, 'When a scrub has finished their own case, how can they help other rooms?',
  ['Offer to help with turnovers, setups or breaks', 'Leave the department early without telling anyone', 'Wait in the lounge until someone calls them', 'Open supplies for cases that are not booked'],
  ['Helping other rooms keeps the schedule moving and supports the team.', 'Leaving without telling anyone is unprofessional.', 'Waiting passively wastes time when help is needed.', 'Opening supplies for unbooked cases is waste.'],
  'Offer help with turnovers, setups and breaks when free.', COM);
q(T, 2, 'A scrub is asked to help in an emergency in another room while their own sterile field is still open but the case is not yet started. What should happen?',
  ['Someone must watch the field, per policy', 'The scrub leaves at once and the open field is left alone', 'The scrub takes their sterile back table into the other room', 'The scrub closes the doors so no one enters the empty room'],
  ['An open sterile field must be monitored (or managed per policy) if the scrub leaves.', 'An unattended field is considered contaminated.', 'Moving the back table between rooms risks contamination.', 'Closed doors do not keep the field monitored.'],
  'Never leave an open sterile field unattended when helping elsewhere.', `${AORN}, sterile technique`);

// ───────── II.A.13 Mentor new or traveling personnel (4)
T = 'II.A.13';
q(T, 1, 'What should a traveling surgical technologist be shown on their first day?',
  ['The layout, emergency equipment and policies', 'Only the location of the staff lounge and the lockers', 'The salaries of the permanent staff in the department', 'The surgeons’ personal phone numbers for after hours'],
  ['Orientation covers the layout, emergency equipment (crash cart, fire extinguishers), policies and procedures.', 'This is not enough for safe practice.', 'Salaries are not shared.', 'Personal phone numbers are not part of orientation.'],
  'Orient new and traveling staff to layout, emergency equipment and policies.', ED);
q(T, 2, 'Why does a mentor check a new staff member’s competencies early on?',
  ['To confirm they can do their tasks safely', 'To find reasons not to keep them in the department', 'To make them repeat their entire training program', 'To compare their pay with that of other staff'],
  ['Competency checks confirm safe practice and show where support is needed.', 'The aim is support, not rejection.', 'Checks are targeted, not a full retraining.', 'Pay is unrelated.'],
  'Competency validation ensures safe practice for new staff.', ED);
q(T, 2, 'A new staff member does not know where the malignant hyperthermia cart is kept. What should the mentor do?',
  ['Show them where it is and what it holds', 'Tell them to find it if an emergency ever happens', 'Assume someone else will tell them later on', 'Tell them it is only for anesthesia to know'],
  ['Every staff member needs to know where emergency carts are before an emergency happens.', 'Searching during an emergency wastes critical time.', 'Assuming others will teach it risks a gap.', 'All team members may need to help in an MH crisis.'],
  'New staff must learn emergency equipment locations before they need them.', ED);
q(T, 3, 'Which quality makes a good mentor for new or traveling staff?',
  ['Being approachable and modeling safe practice', 'Expecting them to know everything on the first day', 'Correcting them in front of patients to save time', 'Avoiding them so they learn to work independently'],
  ['Approachability, patience and role-modeling help new staff become safe and confident.', 'Unrealistic expectations create stress and errors.', 'Public correction is unprofessional.', 'Avoidance leaves them unsupported.'],
  'Good mentors are approachable, patient and model safe practice.', ED);

write('admin-b3');
