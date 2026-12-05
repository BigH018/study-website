// Run from repo root: node scripts/authoring/intraop-b2.mjs content-batches
// Intraop batch 2: I.B.5 hemostatic agents (15), I.B.17 methods of hemostasis (20),
// I.B.6 verify/receive/mix/label medications (20), I.B.19 monitor medication and solution use (8).
import { author } from './lib.mjs';
const OUT = process.argv[2];
const { q, write } = author('intraop', { outDir: OUT, stateFile: 'content-batches/intraop-state.json', initialKeys: [17, 17, 17, 16] });
const F = 'Fuller – Surgical Technology';
const AORN = 'AORN Guidelines for Perioperative Practice';
const MED = `${AORN}, medication safety`;

// ───────── I.B.5 Prepare hemostatic agents (15)
const H = 'I.B.5';
q(H, 2, 'The surgeon asks for absorbable gelatin sponge (Gelfoam) soaked in topical thrombin. How should the scrub prepare it?',
  ['Cut it to size, then dip it in thrombin and squeeze out air bubbles before passing', 'Pass it dry and pour the thrombin straight onto the bleeding site afterwards', 'Soak it in sterile water first so the thrombin can’t be absorbed into it too quickly', 'Microwave the sponge until warm so it can absorb the thrombin faster'],
  ['Gelatin sponge is cut to the needed size and soaked in thrombin (or saline); squeezing removes air so the sponge fills with the agent and conforms to the site.', 'The surgeon asked for a soaked sponge; pouring thrombin separately wastes it and is not the requested preparation.', 'Pre-soaking in water dilutes or blocks the thrombin that the surgeon asked for.', 'Gelatin sponges are not heated; heat has no role in preparing them.'],
  'Gelatin sponge is cut to size and moistened with thrombin or saline, compressed to remove air, then passed on a forceps or in the hand.', `${F}, hemostatic agents`);
q(H, 2, 'Why should oxidized regenerated cellulose (Surgicel) NOT be soaked in thrombin?',
  ['Its low pH inactivates the thrombin', 'It dissolves completely once it touches thrombin', 'Thrombin turns it into a solid that can’t be shaped', 'It is already pre-soaked in thrombin by the maker'],
  ['Oxidized cellulose is acidic, and that acidity inactivates topical thrombin, so it is applied dry.', 'It does not dissolve on contact with thrombin; the problem is chemical inactivation.', 'Thrombin does not harden it.', 'Surgicel contains no thrombin; it is plain oxidized cellulose.'],
  'Oxidized regenerated cellulose is applied dry; its acidity inactivates thrombin and other biologic agents.', `${F}, hemostatic agents`);
q(H, 2, 'The surgeon wants microfibrillar collagen (Avitene) applied to an oozing liver bed. What should the scrub keep in mind?',
  ['Handle it with dry gloves and dry instruments, because it sticks to anything wet', 'Wet it thoroughly with saline first so that it spreads more evenly', 'Mix it with thrombin until it becomes a liquid that can be injected', 'Warm it in the solution warmer so that it molds to the liver bed'],
  ['Microfibrillar collagen clings to wet gloves and instruments, so it is handled dry and applied with dry forceps.', 'Wetting it before use makes it clump and stick to gloves and instruments.', 'It is never made into an injectable liquid.', 'It is not heated before use.'],
  'Microfibrillar collagen attracts platelets; it is handled dry because it adheres to wet surfaces.', `${F}, hemostatic agents`);
q(H, 1, 'How should topical thrombin be labeled on the sterile field?',
  ['With its name and strength, and marked "topical"', 'With the patient’s name and medical record number', 'It needs no label once it is mixed with a sponge', 'With the time it was opened by the circulator'],
  ['Topical thrombin can be fatal if injected, so its container is labeled with name and strength and clearly marked topical.', 'Patient identifiers are not what makes a field medication safe; the drug name and strength are.', 'Every medication on the field is labeled, including those in cups used for soaking sponges.', 'Opening time alone does not identify the drug or its route.'],
  'Topical thrombin is never injected; it is labeled with name, strength and "topical" on the field.', MED);
q(H, 3, 'During a lumbar laminectomy, the surgeon packs gelatin sponge around the exposed dura to control oozing. What should the scrub be ready for once bleeding stops?',
  ['The surgeon will usually remove excess sponge so swelling can’t compress the nerves', 'Leaving every piece in place, since the sponge cannot swell in a closed space', 'Covering the sponge with a layer of bone wax so that it can’t move', 'Pouring sterile water on the sponge to dissolve it fast'],
  ['Gelatin sponge swells as it absorbs fluid. Near the spinal cord, nerves or the optic nerve the excess is removed so it can’t compress neural tissue.', 'The sponge does swell, which is exactly the risk in a confined space.', 'Bone wax is for bone edges and does not hold sponge in place.', 'Water does not dissolve gelatin sponge.'],
  'Absorbable hemostats swell; near neural structures in confined spaces the excess is removed after hemostasis.', `${F}, neurosurgery – hemostasis`);
q(H, 2, 'Bone wax is requested during a sternotomy. How is it prepared?',
  ['Softened by kneading it in the gloved hands and passed in small pieces', 'Melted in the warmer until runny, then poured on the bone edges', 'Soaked in thrombin so that it hardens quickly once in the bone', 'Mixed with warm saline in a cup until it forms a smooth, soft paste'],
  ['Bone wax is warmed and softened by kneading, then small pieces are passed (often on a finger or Penfield) for pressing into bleeding bone.', 'It is not melted to a liquid; it is pressed in as a soft solid.', 'Thrombin is not added to bone wax.', 'It does not mix with saline.'],
  'Bone wax mechanically seals bleeding bone; it is softened in the hands before use.', `${F}, hemostatic agents`);
q(H, 2, 'A flowable gelatin-thrombin matrix (e.g., Floseal) is requested. Which statement is true?',
  ['It needs blood at the site to work and must never be injected into vessels', 'It works best on a site that is first rinsed and then dried completely with sponges', 'It is mixed with alcohol so that it sets within a few seconds', 'It can be given IV if bleeding continues after topical use'],
  ['The matrix works with the patient’s own blood to form a clot; it is topical only and must not enter vessels (risk of thrombosis or embolism).', 'It needs contact with active bleeding; a dry site gives it nothing to work with.', 'It is prepared with thrombin, not alcohol.', 'It is never given intravenously.'],
  'Flowable hemostatic matrices are prepared just before use, kept topical, and need contact with blood.', `${F}, hemostatic agents`);
q(H, 1, 'Which hemostatic agent is a powder made from plant starch that is applied dry?',
  ['Microporous polysaccharide hemospheres (Arista)', 'Absorbable gelatin sponge (Gelfoam)', 'Oxidized regenerated cellulose (Surgicel)', 'Microfibrillar collagen hemostat flour (Avitene)'],
  ['Arista is a plant-derived polysaccharide powder that absorbs water from blood and concentrates clotting factors.', 'Gelfoam is made from purified gelatin, not starch.', 'Surgicel is oxidized cellulose fabric.', 'Avitene is collagen from bovine sources.'],
  'Polysaccharide hemospheres are plant-based powders applied dry to oozing surfaces.', `${F}, hemostatic agents`);
q(H, 2, 'A fibrin sealant kit (e.g., Tisseel) is opened for a case. What is the key preparation step?',
  ['Prepare both components per the instructions and mix them only as they are applied', 'Mix both components in a cup at the start of the case so they are ready', 'Dilute the sealant with irrigation so that it covers a larger area', 'Freeze the applicator so the sealant stays liquid until it is used'],
  ['Fibrin sealants have two components (fibrinogen and thrombin) prepared per the maker’s directions, often thawed or warmed, and combined in the applicator as they are applied.', 'Mixed early, the components clot in the cup and become useless.', 'Diluting the sealant reduces its effect.', 'Freezing is how some kits are stored, not how they are used.'],
  'Two-component sealants are combined at the moment of application, not ahead of time.', `${F}, hemostatic agents`);
q(H, 1, 'How does absorbable gelatin sponge help control bleeding?',
  ['It forms a framework that holds platelets and lets a clot form', 'It contains a drug that constricts the bleeding vessels', 'It seals bleeding by burning the tissue surface', 'It dissolves the clot so that blood drains out of the wound more easily'],
  ['Gelatin sponge acts physically: it absorbs blood and provides a framework (matrix) on which a clot forms.', 'It has no vasoconstrictor unless one is added.', 'It does not use heat.', 'It promotes clotting rather than dissolving clots.'],
  'Gelatin sponge is a physical scaffold for clot formation, and it is absorbed in a few weeks.', `${F}, hemostatic agents`);
q(H, 3, 'The scrub has a cup of reconstituted thrombin and a cup of local anesthetic on the back table. What best prevents a wrong-drug injection?',
  ['Label both cups and keep thrombin out of syringes, or in one clearly marked', 'Keep the cups at opposite ends of the back table and remember which is which', 'Use cups of different colors so the team can tell them apart easily', 'Label only the thrombin, since the local anesthetic is the expected drug'],
  ['Every medication is labeled. Thrombin is kept in a labeled cup, or only drawn into a clearly labeled syringe, so it can’t be mistaken for an injectable.', 'Memory and position are not safe ways to identify drugs.', 'Container color is not a label and can be misread.', 'All medications on the field are labeled, not just one.'],
  'Label every container; topical-only drugs are kept separate from injectables.', MED);
q(H, 2, 'Which statement about bone wax is correct?',
  ['It is a mechanical hemostat that can slow bone healing if overused', 'It is fully absorbed by the body within a few days of surgery', 'It works by activating the clotting cascade in the bone marrow', 'It is safe to use in large amounts because it is chemically inert'],
  ['Bone wax (beeswax-based) works by plugging bony channels. It is not absorbed and acts as a foreign body, so it is used sparingly because it can slow healing and raise infection risk.', 'Bone wax is not absorbed; it stays in place.', 'It works mechanically, not chemically.', 'Being a foreign body is exactly why large amounts are avoided.'],
  'Bone wax plugs bleeding bone mechanically; it is not absorbed, so small amounts are used.', `${F}, hemostatic agents`);
q(H, 2, 'Pieces of oxidized cellulose remain on the field after a thyroidectomy. How should the scrub manage them?',
  ['Keep them in a dry spot and tell the circulator what was used for the record', 'Return them to the original package so they can be used for another case', 'Soak them in saline so they are ready if the surgeon needs more later', 'Discard them in the kick bucket without telling anyone on the team'],
  ['Unused pieces stay dry for possible later use in the same case, and the circulator records what was implanted for documentation.', 'Opened items can’t be returned for use in another patient.', 'Oxidized cellulose is applied dry; wetting ruins it.', 'Hemostatic agents left in the patient are documented, so the team needs to know.'],
  'Track hemostatic agents used and report them for documentation; keep unused oxidized cellulose dry.', `${F}, hemostatic agents`);
q(H, 1, 'Which hemostatic agent is described as bactericidal?',
  ['Oxidized regenerated cellulose (Surgicel)', 'Bone wax', 'Absorbable gelatin sponge (Gelfoam)', 'Topical thrombin (bovine, human or recombinant)'],
  ['The low pH of oxidized cellulose gives it bactericidal properties.', 'Bone wax is a foreign body that can raise infection risk.', 'Gelatin sponge has no bactericidal action.', 'Thrombin acts on clotting, not on bacteria.'],
  'Oxidized cellulose is acidic, which makes it bactericidal against many organisms.', `${F}, hemostatic agents`);
q(H, 3, 'The scrub mixes powdered thrombin with its diluent but the surgeon then wants Surgicel instead. What is the best action?',
  ['Keep the thrombin labeled for later and pass the Surgicel dry', 'Soak the Surgicel in the thrombin so that nothing is wasted', 'Discard the thrombin, because it can’t be kept once mixed', 'Pour the thrombin into the irrigation so that it isn’t wasted'],
  ['Surgicel is applied dry and its acidity would inactivate thrombin. The labeled thrombin stays on the field in case the surgeon wants it later.', 'Soaking Surgicel in thrombin inactivates the thrombin.', 'Mixed thrombin may be kept for the case, labeled.', 'Adding thrombin to irrigation is dangerous and wasteful.'],
  'Never combine oxidized cellulose with thrombin; keep each agent labeled.', `${F}, hemostatic agents`);

// ───────── I.B.17 Methods of hemostasis (20)
const M = 'I.B.17';
q(M, 1, 'Which method of hemostasis is mechanical?',
  ['Ligating clips', 'Electrosurgery', 'Topical thrombin', 'Argon beam coagulation'],
  ['Clips, clamps, ligatures, bone wax and pressure stop bleeding physically, so they are mechanical methods.', 'Electrosurgery uses heat from electrical current, so it is thermal.', 'Thrombin acts on the clotting cascade, so it is chemical.', 'Argon beam coagulation is a thermal method.'],
  'Mechanical: clamps, ligatures, clips, bone wax, pressure. Thermal: ESU, laser, ultrasonic. Chemical: drugs and agents.', `${F}, hemostasis`);
q(M, 1, 'Which method of hemostasis is thermal?',
  ['Ultrasonic (harmonic) scalpel', 'Suture ligature', 'Topical epinephrine', 'Pneumatic tourniquet'],
  ['The harmonic scalpel coagulates by friction heat from ultrasonic vibration, a thermal method.', 'A suture ligature is mechanical.', 'Epinephrine causes vasoconstriction, a chemical method.', 'A tourniquet compresses vessels, a mechanical method.'],
  'Thermal hemostasis uses heat (or cold) to seal vessels: ESU, laser, ultrasonic, argon, cryo.', `${F}, hemostasis`);
q(M, 1, 'Which method of hemostasis is chemical?',
  ['Epinephrine added to local anesthetic', 'Bipolar electrosurgery', 'Bone wax pressed into the cut edge of the bone', 'A free tie on a hemostat'],
  ['Epinephrine constricts vessels, which reduces bleeding, a chemical (pharmacologic) method.', 'Bipolar uses electrical heat, a thermal method.', 'Bone wax is mechanical.', 'Ligatures are mechanical.'],
  'Chemical hemostasis uses agents that cause vasoconstriction or promote clotting.', `${F}, hemostasis`);
q(M, 2, 'Why is bipolar electrosurgery chosen for work close to nerves, such as in neurosurgery?',
  ['Current flows only between the forceps tips, limiting spread to nearby tissue', 'It uses a much higher power setting that cuts and seals at the same time', 'It needs a dispersive pad placed on the patient’s head close to the surgical site', 'It is the only method that can be used without the surgeon’s foot pedal'],
  ['In bipolar, current passes only through tissue grasped between the tips, so heat spread is small and no dispersive pad is needed.', 'Bipolar uses low power settings.', 'Bipolar needs no dispersive (return) electrode.', 'Bipolar is commonly foot-pedal activated.'],
  'Bipolar: both electrodes in the forceps, no return pad, precise coagulation near delicate structures.', `${F}, electrosurgery`);
q(M, 2, 'Where should the dispersive (return) electrode be placed for monopolar electrosurgery?',
  ['On clean, dry skin over a large muscle mass close to the surgical site', 'Over a bony prominence so that it stays flat during the procedure', 'Over a metal hip implant so that the current has a good metal path to follow', 'On the side of the body farthest from the surgical site'],
  ['A large, well-vascularized muscle mass near the site gives a low-resistance path; the skin must be clean, dry and free of hair, scars and implants.', 'Bony prominences have poor contact and cause burns.', 'Metal implants concentrate current and can cause burns.', 'A far site makes the current travel through more tissue, including possibly the heart.'],
  'Return electrode: large muscle mass, close to the site, good contact, away from bone, scars, hair, metal and fluids.', `${F}, electrosurgery`);
q(M, 2, 'The surgeon grasps a bleeder with a DeBakey forceps and asks you to "buzz" it with the ESU pencil. What is correct?',
  ['Touch the pencil tip to the forceps, away from other tissue, then activate', 'Activate the pencil first and then bring it toward the forceps tip', 'Touch the forceps with the side of the pencil while it rests on tissue', 'Ask the surgeon to let go of the forceps so you can buzz the vessel directly'],
  ['The active tip touches the forceps before activation, so current passes through the forceps to the grasped vessel without arcing or burning other tissue.', 'Activating before contact causes sparks (arcing) that can burn tissue or glove.', 'Contact with other tissue lets current go where it isn’t wanted.', 'The forceps must hold the vessel; that is how current reaches it.'],
  'Coaptation: touch the forceps first, then activate, keeping clear of other tissue.', `${F}, electrosurgery`);
q(M, 2, 'Between uses during a laparotomy, where should the active monopolar pencil be kept?',
  ['In an insulated safety holster on the field', 'Lying on the drapes near the incision', 'In a basin of saline on the back table', 'Clipped to the Mayo stand cover with a towel clip'],
  ['A holster prevents accidental activation burns and fires when the pencil is not in use.', 'A pencil left on the drapes can be activated by accident and cause burns or a fire.', 'Saline conducts electricity and doesn’t make the pencil safe.', 'Clipping it doesn’t stop accidental activation.'],
  'The ESU active electrode is always kept in a holster when not in use.', `${AORN}, electrosurgical safety`);
q(M, 2, 'The ESU pencil tip has a heavy build-up of charred tissue (eschar). Why should it be cleaned?',
  ['Eschar increases resistance, so more power is needed and sparking is likelier', 'Eschar blocks the smoke evacuator tubing and makes the room fill with surgical smoke', 'Eschar makes the dispersive pad lose contact with the patient’s skin', 'Eschar is a source of infection that must be removed for sterility'],
  ['Eschar raises impedance, which leads to higher settings, sparking and fire risk. Clean the tip with a scratch pad (or a wet sponge for coated tips).', 'Smoke evacuation is a separate issue.', 'Eschar on the tip doesn’t affect the return pad.', 'Efficiency and safety, not sterility, are the reasons.'],
  'Keep the active tip clean so the ESU works at the lowest effective setting.', `${F}, electrosurgery`);
q(M, 1, 'What is a "stick tie" (suture ligature)?',
  ['A tie on a needle passed through the vessel before it is tied', 'A free tie handed to the surgeon on its own in the palm', 'A clip placed on a vessel with a clip applier', 'A strand of suture loaded onto the tip of a long hemostat'],
  ['A suture ligature has the needle passed through the vessel or pedicle, which anchors it and stops it slipping off large vessels.', 'A free tie has no needle and is just a strand.', 'A clip is not a suture.', 'That is a tie on a pass (instrument tie).'],
  'Suture ligatures anchor ties on large vessels or pedicles so they can’t slip.', `${F}, sutures – ligatures`);
q(M, 2, 'Which technique is used to drain blood from a limb before inflating a pneumatic tourniquet?',
  ['Wrapping it with an Esmarch bandage from the distal end toward the cuff', 'Applying warm packs to the limb to dilate the vessels', 'Lowering the limb below heart level for several minutes', 'Wrapping it from the tourniquet cuff down toward the fingers'],
  ['The Esmarch wrap pushes blood out of the limb toward the heart (exsanguination) before the cuff is inflated, giving a bloodless field.', 'Warmth dilates vessels and adds blood to the limb.', 'Lowering the limb fills it with blood.', 'Wrapping toward the fingers pushes blood the wrong way.'],
  'Exsanguinate distal to proximal with an Esmarch (or elevation), then inflate the tourniquet.', `${F}, orthopedic surgery – tourniquets`);
q(M, 3, 'During a long knee procedure under a thigh tourniquet, what should the team do about tourniquet time?',
  ['Track the time and tell the surgeon at set intervals per policy', 'Leave the cuff inflated until the end, since time does not matter', 'Deflate and reinflate every few minutes to rest the limb', 'Let the patient decide when the cuff should be let down'],
  ['Tourniquet time is tracked from inflation, and the surgeon is told at set intervals, because long ischemia can injure nerves and muscle.', 'Prolonged ischemia causes nerve and muscle damage, so time matters.', 'Frequent deflation causes bleeding and isn’t standard practice.', 'The patient is anesthetized; the surgeon and team decide.'],
  'Record inflation and deflation times and report elapsed time to the surgeon at intervals.', `${AORN}, pneumatic tourniquet safety`);
q(M, 2, 'Which device seals vessels using bipolar energy and pressure, then cuts with a built-in blade?',
  ['A vessel-sealing device (e.g., LigaSure)', 'An argon beam coagulator', 'A cryoprobe', 'A pneumatic tourniquet'],
  ['Vessel-sealing devices combine pressure and bipolar energy to fuse vessel walls, and many have a blade to divide the seal.', 'The argon beam is a non-contact monopolar coagulator for surface bleeding.', 'A cryoprobe freezes tissue.', 'A tourniquet compresses a limb.'],
  'Vessel sealers fuse vessel walls with bipolar energy and pressure.', `${F}, energy devices`);
q(M, 2, 'Why is the argon beam coagulator useful on the cut surface of the liver?',
  ['It coagulates a broad oozing surface without touching it', 'It ties off large vessels with an automatic suture loop', 'It cools the tissue to stop bleeding with no heat', 'It works without any dispersive pad on the patient’s skin'],
  ['The argon beam carries monopolar current through ionized argon gas to coagulate wide raw surfaces without contact.', 'It does not place sutures.', 'It is a thermal method, not a cooling method.', 'It is monopolar and requires a dispersive pad.'],
  'Argon beam: non-contact monopolar coagulation of large bleeding surfaces.', `${F}, energy devices`);
q(M, 1, 'What is the simplest method of controlling bleeding?',
  ['Direct pressure with a sponge', 'Applying topical thrombin', 'Ligating the vessel with suture', 'Coagulating with the ESU'],
  ['Direct pressure is the first, simplest mechanical method for most bleeding.', 'Thrombin is an added chemical agent.', 'Ligation takes time and instruments.', 'Electrosurgery requires equipment.'],
  'Pressure is the simplest form of mechanical hemostasis.', `${F}, hemostasis`);
q(M, 2, 'The surgeon is about to divide a large vascular pedicle and asks for "a tie on a pass." What is passed?',
  ['A tie clamped in the tip of a long hemostat', 'A free tie, laid flat across the palm of the surgeon’s hand', 'A suture with a needle on a needle holder', 'A ligating clip on a clip applier'],
  ['A tie on a pass is a strand clamped in the tip of an instrument (e.g., a long Kelly or tonsil) so it can be passed around a deep vessel.', 'A free tie is passed in the hand without an instrument.', 'That is a stick tie or suture ligature.', 'That is a clip.'],
  'A tie on a pass is used to reach around deep structures.', `${F}, sutures – ligatures`);
q(M, 3, 'A patient has an implanted cardiac device and monopolar ESU is needed. Which precaution helps most?',
  ['Placing the return pad so current doesn’t pass across the device', 'Turning the ESU setting to its maximum to keep activations short', 'Placing the return pad on the chest directly over the device', 'Switching off the smoke evacuator for the duration of the case'],
  ['Current is kept away from the device by placing the return pad so the current path doesn’t cross it (and bipolar is used when possible). The device may also be reprogrammed.', 'High settings increase the risk of interference and burns.', 'A pad over the device sends current straight through it.', 'Smoke evacuation is unrelated to the device risk.'],
  'With pacemakers or ICDs: keep the current path away from the device, use bipolar where possible, and follow the device plan.', `${AORN}, electrosurgical safety`);
q(M, 2, 'A Teflon felt pledget is requested during a vascular repair. What is its purpose?',
  ['To buttress the suture so it doesn’t tear through fragile tissue', 'To absorb blood as a sponge inside the vessel lumen', 'To act as a chemical hemostat that releases thrombin', 'To mark the vessel for later imaging studies'],
  ['Pledgets are small felt pads threaded on sutures to spread tension and stop the suture cutting through fragile vessel walls.', 'Pledgets are not placed inside the lumen.', 'Teflon felt has no thrombin.', 'They are not markers.'],
  'Pledgets reinforce sutures in fragile tissue (mechanical support).', `${F}, cardiovascular surgery`);
q(M, 3, 'The surgeon uses an ultrasonic scalpel to divide the short gastric vessels. Which statement about this device is true?',
  ['Its blade stays hot after use and can burn tissue it touches', 'It passes electrical current through the patient to a return pad', 'It is safe to use as a retractor right after it is activated', 'It produces no plume, so no smoke evacuation is ever needed'],
  ['The ultrasonic blade vibrates to cut and coagulate; it gets hot and stays hot briefly, so it must not touch tissue right after use.', 'No current passes through the patient, so no return pad is needed.', 'A hot blade used as a retractor can burn tissue.', 'It produces a vapor or plume, which is evacuated.'],
  'Ultrasonic devices use vibration (no current through the patient), but the blade gets hot.', `${F}, energy devices`);
q(M, 1, 'What is the name for small balls of cotton tape on a clamp, used to blunt-dissect and press on bleeding points?',
  ['Peanut (Kittner) dissectors', 'Cottonoid patties', 'Laparotomy sponges', 'Raytec sponges'],
  ['Peanuts or Kittners are small rolled sponges held in a clamp for blunt dissection and spot pressure.', 'Cottonoids are flat neuro patties.', 'Laps are large abdominal sponges.', 'Raytecs are 4×4 x-ray detectable sponges.'],
  'Peanuts (Kittners) are small sponges always used mounted on a clamp, and counted.', `${F}, sponges`);
q(M, 3, 'Cryosurgery is used on a lesion. How does it achieve hemostasis?',
  ['Freezing causes vessel thrombosis and tissue destruction', 'It vibrates the tissue at high frequency to make heat', 'It injects a drug that makes the vessels constrict', 'It passes electrical current between two small electrodes'],
  ['Extreme cold freezes cells and causes clotting in small vessels, so it is a thermal (cold) method.', 'That is ultrasonic energy.', 'That is a chemical method.', 'That is bipolar electrosurgery.'],
  'Cryosurgery is a thermal hemostasis method using cold rather than heat.', `${F}, hemostasis`);

// ───────── I.B.6 Verify, receive, mix and label medications and solutions (20)
const D = 'I.B.6';
q(D, 1, 'When the circulator delivers a medication to the sterile field, what must the scrub and circulator do?',
  ['Verify aloud the drug name, strength, amount and expiration date', 'Check only the expiration date, since the surgeon ordered it', 'Verify the drug silently to avoid distracting the surgeon', 'Have the circulator read the label while the scrub keeps working'],
  ['Both verify the medication aloud (name, strength, dose, expiration) as it is transferred, so errors are caught at the point of transfer.', 'An order does not prove the right drug was pulled.', 'Silent checks can’t be confirmed by the second person.', 'Both people must take part in the check.'],
  'Medication transfer to the field is a two-person, read-back verification.', MED);
q(D, 1, 'How should medications on the sterile field be labeled?',
  ['Every container and syringe, right away, with name and strength', 'Only syringes, since cups and basins are easy to tell apart by sight', 'Only when more than one drug is on the field at a time', 'Only at the end of the case, before handing them off'],
  ['All medications and solutions on and off the field are labeled as soon as they are received, including saline and water.', 'Unlabeled cups and basins are a common source of errors.', 'Labeling is required even if only one drug is on the field.', 'Labels go on immediately, not later.'],
  'Label every container immediately, even if there is only one medication.', `${MED}; The Joint Commission National Patient Safety Goals`);
q(D, 2, 'The scrub finds an unlabeled syringe of clear liquid on the back table and no one is sure what it is. What should be done?',
  ['Discard it and obtain a new, properly labeled supply', 'Use it as saline, because that is the likeliest clear liquid', 'Ask the surgeon to smell it and decide what it most likely is', 'Label it as saline now, since that matches its clear appearance'],
  ['An unidentified medication is discarded. Guessing risks giving the wrong drug.', 'Many drugs are clear liquids; guessing is unsafe.', 'Smell is not a way to identify drugs.', 'Labeling an unknown drug is guessing.'],
  'If a medication’s identity is uncertain, it is discarded.', MED);
q(D, 2, 'How should the circulator transfer a medication from a vial with a rubber stopper to the sterile field?',
  ['Using a sterile transfer device or having the scrub draw it up', 'Removing the stopper and pouring the drug into a cup', 'Using a regular needle and syringe and squirting it into the cup', 'Pouring it from the vial over the edge of the back table'],
  ['Sterile transfer devices (spikes) or a sterile syringe held by the scrub avoid contaminating the drug and the field.', 'Removing stoppers to pour is discouraged because the vial lip isn’t sterile.', 'Squirting from a distance splashes and is imprecise.', 'Pouring from a stoppered vial risks contamination and spills.'],
  'Medications are transferred with sterile devices; stoppers are not removed to pour.', MED);
q(D, 2, 'The surgeon asks for "1% lidocaine with epinephrine." What should the label say?',
  ['Lidocaine 1% with epinephrine, plus its strength', 'Local, because the surgeon knows what it is', 'Lidocaine, since epinephrine is just an additive', 'Epinephrine, since that is the more dangerous drug'],
  ['The label must identify every component, including the epinephrine, because epinephrine changes where the drug can safely be used.', 'Abbreviations or general terms can be confused with other drugs.', 'Omitting epinephrine hides a key part of the drug.', 'Both drugs must be named.'],
  'Labels identify the drug, strength and all additives, such as epinephrine.', MED);
q(D, 2, 'Why do some surgeons avoid local anesthetic with epinephrine in fingers and toes?',
  ['Vasoconstriction in end arteries can lead to ischemia', 'Epinephrine makes the anesthetic work for a shorter time', 'Epinephrine causes much more bleeding in small digits', 'Epinephrine is absorbed too slowly from the digits'],
  ['Digits have end arteries; vasoconstriction there has traditionally been thought to risk ischemia, so many surgeons use plain local in these areas.', 'Epinephrine prolongs, not shortens, the anesthetic.', 'Epinephrine reduces bleeding.', 'Slower absorption is one of its benefits, not a problem.'],
  'Epinephrine prolongs local anesthesia and reduces bleeding; it is traditionally avoided in end-artery areas.', `${F}, pharmacology – local anesthetics`);
q(D, 1, 'How should irrigation fluid be prepared for use inside a body cavity?',
  ['Warmed to about body temperature', 'Chilled so that it slows any bleeding', 'Used at room temperature straight from the shelf', 'Heated well above body temperature'],
  ['Warm irrigation (about 98.6–104 °F / 37–40 °C) helps prevent hypothermia.', 'Cold irrigation in a body cavity causes heat loss.', 'Room-temperature fluid still cools the patient.', 'Overheated fluid can burn tissue.'],
  'Irrigation is warmed to about body temperature to prevent hypothermia.', `${F}, irrigation solutions`);
q(D, 2, 'What happens when a medication is passed to the surgeon from the field?',
  ['The scrub states the drug name and strength while passing it', 'The scrub passes it without speaking so the surgeon can focus', 'The surgeon asks the circulator to read the label aloud first', 'The scrub tells the anesthesia provider instead of the surgeon'],
  ['Stating the name and strength as the drug is handed over lets the surgeon confirm it is the right drug.', 'Silent passing skips the final check.', 'The circulator is not holding the medication at this point.', 'The surgeon is the one using the drug.'],
  'Name the medication and its strength each time it is passed.', MED);
q(D, 2, 'Why is sterile water NOT used to irrigate an open wound or body cavity in most cases?',
  ['It is hypotonic and can damage cells by making them swell', 'It is hypertonic and pulls water out of the cells, shrinking them', 'It is too expensive for use in large amounts', 'It contains salt that irritates the open tissue'],
  ['Sterile water is hypotonic; absorbed water makes cells (including red blood cells) swell and burst. Normal saline (0.9%) is isotonic and is the usual irrigant.', 'Sterile water is hypotonic, not hypertonic.', 'Cost isn’t the main reason.', 'Sterile water contains no salt.'],
  'Normal saline is isotonic; sterile water is hypotonic and can cause hemolysis if absorbed.', `${F}, irrigation solutions`);
q(D, 2, 'The circulator opens a medication but the scrub notices it expired last month. What should happen?',
  ['Do not accept it; obtain a medication that is in date', 'Accept it, because drugs are still effective for a year', 'Use it, but write the expiration date on the label', 'Ask the surgeon whether to use it or discard it'],
  ['Expired medications are not used; the drug is replaced with one that is in date.', 'Expired drugs may be less effective or unsafe.', 'Documenting it doesn’t make it safe to use.', 'Expired drugs are not used, whatever the preference.'],
  'Check expiration dates and never use expired drugs or solutions.', MED);
q(D, 3, 'A contrast agent and saline, both clear, are on the back table in identical syringes. How are errors best prevented?',
  ['Label each syringe as soon as it is filled, not after', 'Fill them both first and then label them once the case is underway', 'Keep the contrast syringe in your hand so you know which is which', 'Put the contrast syringe in a cup of saline to set it apart'],
  ['Each syringe is labeled immediately after it is filled, before the next drug is drawn up.', 'Filling several before labeling invites mix-ups.', 'Holding a syringe isn’t a reliable or safe identification method.', 'Placing a syringe in saline doesn’t identify it.'],
  'Draw up one drug and label it before drawing the next.', MED);
q(D, 2, 'The scrub draws up heparinized saline for a vascular case. What should the label include?',
  ['The drug name and its concentration, such as units per mL', 'Only the word "heparin" in large letters', 'The patient’s weight and the dose ordered', 'The color of the cap on the syringe'],
  ['Heparin is a high-alert drug; the label shows its name and concentration so the correct amount is given.', 'Without the concentration, the dose can’t be verified.', 'Weight and order are in the record, not on the field label.', 'Cap color isn’t identification.'],
  'High-alert drugs such as heparin are labeled with name and concentration.', MED);
q(D, 1, 'Which solution is isotonic and commonly used to irrigate the surgical wound?',
  ['0.9% sodium chloride (normal saline)', 'Sterile water for irrigation', '3% sodium chloride', 'Glycine 1.5%'],
  ['Normal saline (0.9%) matches body fluid tonicity and is the usual wound irrigant.', 'Sterile water is hypotonic.', '3% saline is hypertonic.', 'Glycine is a non-electrolyte used for some endoscopic procedures, not routine wound irrigation.'],
  'Normal saline is isotonic, the routine irrigant.', `${F}, irrigation solutions`);
q(D, 3, 'For a monopolar TURP, why is a non-electrolyte irrigant such as glycine or sorbitol used instead of saline?',
  ['Saline conducts current and would disperse the monopolar energy', 'Saline is too thick to flow through the resectoscope', 'Glycine and sorbitol stop bleeding much better than saline does', 'Saline causes the bladder to contract during resection'],
  ['Saline conducts electricity, which spreads monopolar current and makes cutting ineffective. Bipolar resection systems can use saline.', 'Viscosity isn’t the issue.', 'These solutions are not hemostatic.', 'Bladder contraction isn’t the reason.'],
  'Monopolar resection needs non-conductive irrigant; bipolar systems can use saline.', `${F}, genitourinary surgery`);
q(D, 2, 'The circulator tells the scrub that a medication on the field is "the same as the last case." What should the scrub do?',
  ['Still verify name, strength and expiration with the circulator', 'Accept it without checking, since it was used before', 'Check it after the case when there is more time', 'Assume it is correct if the vial looks the same'],
  ['Every transfer is verified, because look-alike packages and changes in stock are common.', 'Previous use doesn’t confirm what is in this vial.', 'Checks happen at transfer, before use.', 'Similar packaging is a known cause of errors.'],
  'Verify every medication at every transfer, without shortcuts.', MED);
q(D, 2, 'The scrub is being relieved for lunch partway through a case. What must be included in the handoff about medications?',
  ['Each drug on the field, its strength and where it is', 'Only the drugs that the surgeon has already used in the case', 'Nothing, since medications are the circulator’s job', 'Only the drugs that are about to expire'],
  ['A handoff covers every medication on the field, its strength and location (and amounts used) so the incoming scrub knows exactly what is there.', 'All drugs on the field are included, not just those used.', 'The scrub manages the drugs on the field.', 'All drugs are included, not just those about to expire.'],
  'Medication information is part of every intraoperative handoff.', MED);
q(D, 1, 'Before accepting a medication, what should the scrub check on the label?',
  ['Drug name, strength and expiration date', 'Only the manufacturer’s name', 'Only the color of the label', 'Only the lot number'],
  ['These three identify the right drug at the right strength and in date.', 'The manufacturer doesn’t identify the drug or dose.', 'Label color can be misleading.', 'The lot number is for tracking, not for identifying the drug.'],
  'Check drug, strength and expiration date on every medication.', MED);
q(D, 3, 'Methylene blue and isosulfan blue are both on the field during a breast case. Why must they be clearly labeled even though both are blue?',
  ['They are different drugs with different uses and risks', 'Their labels are needed only for billing purposes', 'They can be used interchangeably, but the label is still good practice', 'One is a dye and one is an antibiotic, so they are different colors'],
  ['Look-alike drugs are a known source of error. Each has its own indication and risks (e.g., isosulfan blue can cause allergic reactions), so each is labeled.', 'Labeling is for patient safety, not billing.', 'They are not interchangeable.', 'Both are dyes, and both are blue.'],
  'Look-alike solutions must each be labeled so they can’t be confused.', MED);
q(D, 2, 'A powdered antibiotic must be reconstituted for wound irrigation. Who is responsible for confirming the correct diluent and amount?',
  ['The circulator and scrub, following the label and the order', 'Only the surgeon, who orders the antibiotic', 'Only the pharmacy, after the case is over', 'Whoever is closest to the back table'],
  ['Reconstitution follows the manufacturer’s directions and the order, verified by the team members preparing and receiving it.', 'The surgeon orders; the team prepares and verifies.', 'Verification is needed before use, not after.', 'Responsibility follows roles, not location.'],
  'Mix drugs exactly as directed and verify before use.', MED);
q(D, 1, 'What is the purpose of a graduated pitcher on the back table?',
  ['To measure the volume of irrigation used', 'To hold used sponges until they are counted', 'To store sharps until the end of the case', 'To keep instruments wet during the case'],
  ['Measuring irrigation lets the team subtract it from suction totals to estimate blood loss and track fluid use.', 'Sponges go to counter bags.', 'Sharps go in a sharps container or needle counter.', 'Instruments are kept moist in a basin with sterile water, not a pitcher.'],
  'Measure irrigation so that blood loss and fluid use can be calculated accurately.', `${F}, irrigation solutions`);

// ───────── I.B.19 Monitor medication and solution use (8)
const U = 'I.B.19';
q(U, 2, 'During an excision under local, the surgeon has injected 30 mL of 1% lidocaine. Why should the scrub tell the circulator?',
  ['The total dose must be tracked to avoid local anesthetic toxicity', 'The circulator needs to order more lidocaine from the pharmacy now', 'The amount is needed for the patient’s dressing orders', 'The surgeon must sign for every 10 mL that is used'],
  ['There is a maximum safe dose based on weight; the team tracks the running total and reports it so toxicity can be avoided.', 'Restocking isn’t the purpose.', 'Dressing orders don’t depend on the dose.', 'There’s no rule requiring signatures in 10 mL steps.'],
  'Track and report the total local anesthetic given; the dose is limited by weight.', `${F}, pharmacology – local anesthetics`);
q(U, 2, 'A patient receiving local anesthetic reports a metallic taste and ringing in the ears. What do these suggest?',
  ['Early local anesthetic toxicity', 'A normal response to the injection', 'An allergic reaction to the skin prep', 'The anesthetic is wearing off'],
  ['Circumoral numbness, metallic taste, tinnitus and lightheadedness are early signs of systemic toxicity; they can progress to seizures and cardiac arrest.', 'These are not normal effects.', 'Allergy causes rash, hives or bronchospasm.', 'Wearing off causes pain, not these symptoms.'],
  'Early CNS signs of local anesthetic toxicity: metallic taste, tinnitus, circumoral numbness.', `${F}, pharmacology – local anesthetics`);
q(U, 3, 'During operative hysteroscopy, why is the difference between irrigant used and irrigant collected monitored closely?',
  ['A large deficit means fluid absorption and risk of overload or hyponatremia', 'It tells the surgeon how much blood loss to replace after the case ends', 'The irrigant is expensive and must be accounted for at the end of the case', 'It shows whether the scope’s camera is working properly'],
  ['The deficit (fluid in minus fluid out) estimates absorbed fluid, which can cause overload and, with hypotonic fluids, hyponatremia. Procedures stop at set deficit limits.', 'Blood loss is estimated separately.', 'Cost isn’t the reason.', 'Fluid balance doesn’t reflect camera function.'],
  'Track distension fluid deficit in hysteroscopy and TURP to prevent fluid overload and hyponatremia.', `${F}, gynecologic surgery – hysteroscopy`);
q(U, 2, 'At the end of an abdominal case, the suction canisters hold 1,500 mL and 1,000 mL of irrigation was used. What is the estimated blood loss in the canisters?',
  ['500 mL', '2,500 mL', '1,000 mL', '1,500 mL'],
  ['Subtract irrigation used from total suction: 1,500 − 1,000 = 500 mL (plus blood in sponges, estimated separately).', 'Adding irrigation inflates the estimate.', 'That is the irrigation volume, not the blood.', 'That is the total canister volume, including irrigation.'],
  'Blood loss in suction = canister total − irrigation used.', `${F}, intraoperative blood loss`);
q(U, 1, 'Why does the scrub keep track of how much irrigation is used during a case?',
  ['To estimate blood loss and fluid balance accurately', 'To decide when to change the suction tubing', 'To calculate the cost of the case for billing', 'To know when the surgeon will start closing'],
  ['Irrigation volume is subtracted from suction totals; it also tells anesthesia about fluid balance.', 'Tubing changes aren’t based on irrigation used.', 'Billing isn’t the purpose.', 'It doesn’t predict closure.'],
  'Report irrigation used to the circulator and anesthesia for accurate blood-loss estimates.', `${F}, intraoperative blood loss`);
q(U, 3, 'Late in a case, the surgeon asks for more local anesthetic. The total already given is close to the maximum dose. What should the scrub do?',
  ['Tell the surgeon and circulator the total given before passing more', 'Pass more without comment, since the surgeon knows the dose', 'Dilute the drug with saline so that more can be given safely', 'Refuse to pass any more under any circumstances'],
  ['The scrub reports the running total so the surgeon and anesthesia can decide safely; that is the scrub’s role in medication monitoring.', 'The surgeon may not have tracked the total; speaking up is the scrub’s job.', 'Diluting doesn’t change the total drug dose in milligrams.', 'The scrub informs; the surgeon and anesthesia decide.'],
  'Speak up with the running total when a dose limit is near.', MED);
q(U, 2, 'Why does the scrub report the amount of heparinized saline used during a vascular case?',
  ['Heparin is absorbed and affects clotting, so anesthesia needs to know', 'The saline in it must be counted as irrigation fluid only', 'It is needed to calculate the size of the vascular graft', 'It affects how long the surgeon must hold pressure on skin'],
  ['Heparin from irrigation can be absorbed and add to systemic anticoagulation; the team tracks it.', 'It is also a drug, not just irrigation.', 'Graft size isn’t related.', 'The concern is systemic clotting, not skin pressure.'],
  'Track and report heparin (and other drug-containing irrigation) used.', MED);
q(U, 2, 'At the end of a case, the circulator asks how much contrast was injected during a cholangiogram. Why is this recorded?',
  ['Contrast can affect the kidneys and must be documented', 'It shows how long the procedure took overall', 'It is needed to label the specimen for pathology', 'It decides which type of dressing the patient will receive'],
  ['Contrast volume is documented because contrast can harm the kidneys and cause reactions, so totals matter.', 'Contrast volume doesn’t measure time.', 'It isn’t part of the specimen label.', 'It doesn’t affect the dressing.'],
  'Document medications and contrast given, including total amounts.', MED);

write('intraop-b2');
