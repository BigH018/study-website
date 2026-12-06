// Run from repo root: node scripts/authoring/intraop-b15.mjs content-batches
// Intraop batch 15 (bank doubling): I.B.14 sutures, needles, staplers (36), I.B.15 prepare/pass/cut suture (12), I.B.16 stapling devices (10).
import { author } from './lib.mjs';
const OUT = process.argv[2];
const { q, write } = author('intraop', { outDir: OUT, stateFile: 'content-batches/intraop-state.json', initialKeys: [217, 218, 218, 217] });
const F = 'Fuller – Surgical Technology';
const ref = (topic) => `${F}, ${topic}`;
const S = ref('sutures, needles and stapling devices');

// ───────────── I.B.14 Sutures, needles, staplers (36)
let N = 'I.B.14';
q(N, 2, 'How does chromic gut differ from plain gut?',
  ['It is treated with chromium salts, so it lasts longer and causes less reaction', 'It is made from a synthetic polymer, so it is absorbed by hydrolysis instead', 'It is coated with silver, so it resists infection in contaminated wounds', 'It is nonabsorbable, so it is used where permanent strength is needed'],
  ['Chromium salt treatment slows absorption and reduces tissue reaction compared with plain gut.', 'Chromic gut is still natural collagen, absorbed by enzymes.', 'It isn’t silver-coated.', 'Chromic gut is absorbable.'],
  'Plain gut absorbs fastest; chromic gut is tanned to last longer with less reaction.', S);
q(N, 2, 'Why might a surgeon choose a triclosan-coated absorbable suture?',
  ['To reduce bacterial colonization of the suture', 'To make the suture easy to see on an x-ray', 'To make the suture stronger than steel wire', 'To make the suture fully absorb within 2 days'],
  ['Triclosan is an antibacterial coating that helps reduce colonization and surgical site infection.', 'The coating isn’t radiopaque.', 'Coating doesn’t make it stronger than steel.', 'It doesn’t speed absorption that much.'],
  'Antibacterial-coated sutures (triclosan) help reduce SSI risk.', S);
q(N, 2, 'How are synthetic absorbable sutures such as polyglactin 910 broken down?',
  ['By hydrolysis, with little tissue reaction', 'By enzymes, with marked tissue reaction', 'By the kidneys, filtering intact strands', 'By the liver, after the knots dissolve'],
  ['Water breaks down synthetic absorbables steadily (hydrolysis), with little inflammation.', 'Enzymatic digestion with more reaction describes gut.', 'Sutures aren’t filtered by the kidneys.', 'The liver doesn’t break down sutures.'],
  'Synthetic absorbables: hydrolysis (predictable, low reaction). Gut: enzymatic (more reaction).', S);
q(N, 2, 'Which suture has small barbs along the strand so it holds tissue without knots?',
  ['Barbed suture', 'Braided silk', 'Stainless steel', 'Plain gut'],
  ['Barbs anchor in tissue so a running closure needs no knots.', 'Silk is smooth and needs knots.', 'Steel wire is twisted or knotted.', 'Gut needs knots.'],
  'Barbed (knotless) sutures anchor along their length; handle with care so barbs don’t catch the drapes or gloves.', S);
q(N, 2, 'Which suture size is commonly used to close adult abdominal fascia?',
  ['0 or #1', '4-0 or 5-0', '6-0 or 7-0', '9-0 or 10-0'],
  ['Strong fascia closure needs heavy sutures such as 0 or #1.', '4-0 and 5-0 are for skin or fine work.', '6-0 and 7-0 are for vessels or the face.', '9-0 and 10-0 are microsurgical.'],
  'Size runs from heavy (#5, #1, 0) to fine (2-0 … 11-0); fascia needs 0 or #1.', S);
q(N, 2, 'The surgeon is closing a laceration on the face. Which suture size is most likely?',
  ['5-0 or 6-0', '0 or #1', '2-0 or 3-0', '#2 or #5'],
  ['Fine 5-0 or 6-0 sutures leave smaller marks on the face.', 'These are fascia sizes.', '2-0 and 3-0 are too heavy for the face.', 'These are very heavy sutures.'],
  'Face: fine sutures (5-0/6-0), removed early.', S);
q(N, 3, 'Why are absorbable sutures used inside the bladder rather than nonabsorbable ones?',
  ['Nonabsorbable suture in urine can become a nidus for stones', 'Nonabsorbable suture dissolves too fast when it is in urine', 'Absorbable suture is stronger than any nonabsorbable suture', 'Absorbable suture is the only kind that can be dyed blue'],
  ['Permanent material in contact with urine can form a core for stone formation.', 'Nonabsorbable suture doesn’t dissolve.', 'Absorbables aren’t stronger than all permanent sutures.', 'Dyeing isn’t the reason.'],
  'Urinary and biliary tracts: use absorbable suture to avoid stone formation.', S);
q(N, 1, 'What does the tensile strength of a suture describe?',
  ['The pull it can withstand before it breaks', 'The time it takes to be fully absorbed', 'The way it returns to its packed shape', 'The ease with which it slides through tissue'],
  ['Tensile strength is the force a strand can take before breaking.', 'Absorption time is different.', 'That is memory.', 'That is drag or smoothness.'],
  'Know the terms: tensile strength, memory, capillarity, pliability, knot security.', S);
q(N, 1, 'Which information is printed on a suture packet?',
  ['Material, size, length, needle type and expiry', 'The patient’s name and medical record number', 'The surgeon’s preferred knot and tail length', 'The tray it belongs to and the sterilizer load'],
  ['Packets show material, size, length, needle shape and point, lot and expiry.', 'Patient details aren’t on suture packs.', 'Surgeon preferences are on the card, not the packet.', 'Sterilizer load info is for reprocessed trays.'],
  'Read the packet: material, size, needle, length and expiry date.', S);
q(N, 2, 'Why shouldn’t a needle holder grasp a needle at the swage?',
  ['The swage is the weakest point and may bend or break', 'The swage is the sharpest point and cuts the glove', 'The swage is coated with a lubricant and slips off', 'The swage is magnetic and sticks to the holder jaws'],
  ['The swage (where the suture attaches) is weak and can bend or release the suture.', 'The point, not the swage, is sharp.', 'Slipping isn’t the reason.', 'Needles aren’t magnetic for this reason.'],
  'Grasp the needle about one-third from the swage, never at the swage or the point.', S);
q(N, 1, 'Which straight needle is used by hand, without a needle holder, often to secure drains to skin?',
  ['Keith needle', 'Spatula needle', 'Taper needle', 'Blunt needle'],
  ['The Keith is a straight cutting needle used by hand.', 'Spatula needles are for the eye.', 'A curved taper needle is used with a holder.', 'A blunt needle is curved and used with a holder.'],
  'Keith needles: straight, cutting, used by hand on skin.', S);
q(N, 2, 'Which needle curvature is best in a deep, confined space such as the pelvis?',
  ['5/8 circle', '1/4 circle', 'Straight', 'Half-curved'],
  ['A 5/8 circle needle turns sharply, so it can be driven in tight, deep spaces.', 'A 1/4 circle is shallow, used in the eye.', 'Straight needles are for accessible tissue like skin.', 'Half-curved (ski) needles aren’t for deep spaces.'],
  'Deeper, tighter spaces need more curvature (1/2 and 5/8 circle).', S);
q(N, 2, 'Which needle has a cutting tip with a round taper body, for tough tissue like tendon or calcified vessels?',
  ['Taper-cut needle', 'Blunt-point needle', 'Spatula needle', 'Keith needle'],
  ['A taper-cut has a small cutting tip to penetrate, then a round body that doesn’t cut further.', 'A blunt needle can’t penetrate tough tissue easily.', 'Spatula needles are for eye layers.', 'A Keith is a straight cutting skin needle.'],
  'Taper-cut: penetrates dense tissue without enlarging the track like a cutting needle.', S);
q(N, 2, 'How is tissue adhesive (2-octyl cyanoacrylate) used for skin closure?',
  ['On dry skin edges held together, not inside the wound', 'Poured inside the wound to seal all of its deeper layers', 'Mixed with saline first to make it easier to spread', 'Applied over wet skin so it sets more evenly'],
  ['The edges are held together and the adhesive goes on the surface; it must not enter the wound.', 'Adhesive inside the wound prevents healing.', 'It isn’t mixed with saline.', 'Moisture makes it set too fast or poorly.'],
  'Skin adhesive: hemostasis, dry edges, approximate, thin layers on top, keep out of the wound and eyes.', S);
q(N, 2, 'Before skin closure strips (e.g. Steri-Strips) are applied, what is often put on the skin beside the wound?',
  ['Tincture of benzoin, to help them stick', 'Povidone-iodine scrub, to sterilize it', 'Antibiotic ointment, to prevent infection', 'Lidocaine jelly, to numb the incision'],
  ['Benzoin makes the skin tacky so the strips adhere; it isn’t put into the wound.', 'Prep solution isn’t used this way.', 'Ointment would stop the strips sticking.', 'Lidocaine jelly isn’t used for this.'],
  'Skin tapes: benzoin beside the wound (not in it), strips across the incision.', S);
q(N, 1, 'Which stapler places staple rows and cuts between them in one firing?',
  ['GIA (linear cutting) stapler', 'TA (linear, non-cutting) stapler', 'Disposable skin stapler', 'Ligating clip applier'],
  ['The GIA places double rows of staples and cuts between them.', 'The TA staples but doesn’t cut.', 'A skin stapler closes skin.', 'A clip applier places single clips.'],
  'GIA: staple and divide. TA: staple only. EEA: circular anastomosis.', S);
q(N, 3, 'Before a circular (EEA) anastomosis, the surgeon wants a purse-string placed quickly around the open bowel end. What may be used?',
  ['A purse-string clamp (device) with a straight needle', 'A TA stapler fired across the open bowel end', 'A ligating clip applier loaded with large titanium clips', 'A skin stapler fired around the bowel edge'],
  ['A purse-string device clamps the bowel and guides a straight needle and suture through it evenly.', 'A TA would close the bowel end, leaving no opening for the anvil.', 'Clips don’t make a purse-string.', 'Skin staplers aren’t used on bowel.'],
  'Purse-string device: places an even purse-string to tie the EEA anvil in place.', S);
q(N, 2, 'Which pretied loop with a slip knot is used to ligate the appendix base during laparoscopy?',
  ['An endoloop', 'A vessel loop', 'A Penrose drain', 'A barbed suture'],
  ['An endoloop is passed over the structure and the knot pushed down to tighten it.', 'A vessel loop retracts vessels.', 'A Penrose is a drain.', 'A barbed suture is for running closure.'],
  'Endoloops: pretied slip-knot ligatures for laparoscopy.', ref('minimally invasive surgery'));
q(N, 2, 'In laparoscopy, the surgeon ties a knot outside the body. What is used to slide it down to the tissue?',
  ['A knot pusher', 'A clip applier', 'A Veress needle', 'A suction tip'],
  ['A knot pusher slides each extracorporeal throw down the port to the tissue.', 'A clip applier places clips.', 'A Veress needle insufflates.', 'Suction tips remove fluid.'],
  'Extracorporeal knots are tied outside and pushed down with a knot pusher.', ref('minimally invasive surgery'));
q(N, 2, 'Why is a double-armed suture (a needle at each end) often used for vascular anastomoses?',
  ['So the surgeon can sew from the middle out in both directions', 'So one needle can be kept as a spare if the first one breaks', 'So the suture can be cut in half and used for two patients', 'So the strand doesn’t need a knot at the end of the closure'],
  ['A needle at each end lets the surgeon run the suture both ways around the anastomosis.', 'The second needle isn’t a spare.', 'Suture is never shared between patients.', 'The two ends are tied together at the end.'],
  'Double-armed sutures (e.g. polypropylene) are standard for vascular anastomoses.', ref('peripheral vascular surgery'));
q(N, 2, 'Retention sutures are placed. What is threaded onto them to keep them from cutting into the skin?',
  ['Bolsters (bumpers)', 'Pledgets of Teflon felt', 'Skin staples', 'Vessel loops'],
  ['Plastic or rubber bolsters spread the pressure on the skin.', 'Felt pledgets buttress vascular sutures.', 'Staples don’t protect retention sutures.', 'Vessel loops are for retraction.'],
  'Retention sutures use bridges or bolsters to protect the skin.', S);
q(N, 2, 'Which material is used for the tension band around a patella fracture?',
  ['Stainless steel wire', 'Plain gut suture', 'Polyglactin 910 suture', 'Poliglecaprone 25 suture'],
  ['Steel wire provides strong, lasting fixation around bone.', 'Plain gut absorbs within days.', 'Polyglactin loses strength too soon.', 'Poliglecaprone is a fine absorbable for skin.'],
  'Steel wire: sternal closure, tension bands, cerclage.', ref('orthopedic surgery'));
q(N, 3, 'What is true about the strength of an absorbable suture compared with how long it takes to be absorbed?',
  ['It loses its strength well before it is fully absorbed', 'It keeps full strength until the last of it is absorbed', 'It gains strength while it is absorbed by the body', 'It is absorbed fully before any strength is lost'],
  ['Most absorbables lose useful tensile strength weeks before the material disappears.', 'Strength fades steadily, not all at once at the end.', 'Sutures don’t gain strength.', 'Strength is lost first, then mass.'],
  'Absorbable suture: strength loss comes well before complete absorption.', S);
q(N, 2, 'Which suture is commonly chosen for oral mucosa, so it doesn’t need removal?',
  ['A fast-absorbing suture such as chromic gut', 'A permanent suture such as polypropylene', 'A steel wire suture twisted together at the ends', 'A heavy braided polyester suture on a cutting needle'],
  ['Fast-absorbing sutures dissolve in the mouth and don’t need removal.', 'Permanent sutures would need removal.', 'Wire isn’t used on mucosa.', 'Polyester is permanent and stiff.'],
  'Mucosa: fast-absorbing suture (chromic or fast-absorbing synthetic).', S);
q(N, 3, 'Why is undyed (clear) absorbable suture often chosen for a subcuticular skin closure?',
  ['Dyed suture may show through the thin skin', 'Undyed suture is stronger than dyed suture', 'Dyed suture causes allergic reactions', 'Undyed suture is absorbed in a few hours'],
  ['A dark strand just under the skin can show through, so clear suture gives a better result.', 'Dye doesn’t change strength.', 'Dye allergy isn’t the usual reason.', 'It isn’t absorbed in hours.'],
  'Subcuticular closures often use undyed absorbable suture.', S);
q(N, 1, 'What is a multifilament suture?',
  ['Several strands braided or twisted together', 'A single solid strand with no spaces in it', 'A strand that has a needle at both of its ends', 'A strand that dissolves in a few days in tissue'],
  ['Multifilament sutures are made of many fibers braided or twisted.', 'That describes monofilament.', 'That describes double-armed.', 'Absorption time isn’t what multifilament means.'],
  'Multifilament: good handling and knot security, more capillarity. Monofilament: smooth, less drag.', S);
q(N, 2, 'Why are many braided sutures coated?',
  ['To reduce drag as they pass through tissue', 'To make them absorb in only a few hours', 'To show the suture size by its colour', 'To keep them sterile after the packet is opened'],
  ['A coating smooths the braid so it slides through tissue more easily.', 'Coating doesn’t make absorption that fast.', 'Size is printed, not shown by coating.', 'Coating doesn’t preserve sterility.'],
  'Coatings reduce tissue drag of braided sutures.', S);
q(N, 2, 'How is the size of a circular (EEA) stapler chosen for the bowel?',
  ['With sizers passed into the bowel lumen', 'From the patient’s height and weight', 'From the length of the specimen removed', 'By the colour of the staple cartridge'],
  ['Lumen sizers show the largest stapler that will fit safely.', 'Body size doesn’t decide it.', 'Specimen length doesn’t set lumen size.', 'Cartridge colour shows staple height, not diameter.'],
  'Choose the circular stapler diameter with lumen sizers passed into the bowel.', S);
q(N, 2, 'What is a looped suture (two strands joined at the needle) commonly used for?',
  ['A running closure of the abdominal fascia', 'A subcuticular closure of facial skin', 'A microvascular anastomosis under the scope', 'A tie on a small skin vessel'],
  ['Looped heavy sutures (e.g. looped PDS or nylon) are used for running mass fascial closure.', 'Facial skin needs fine single sutures.', 'Microvascular work uses very fine sutures.', 'A single tie isn’t looped.'],
  'Looped sutures: fast, strong running fascial closure.', S);
q(N, 3, 'A hernia repair is done in a contaminated field. Which mesh may the surgeon choose to lower the risk of a permanent infected implant?',
  ['A biologic or absorbable mesh', 'A heavyweight polypropylene mesh', 'A stainless steel wire mesh', 'A braided silk mesh patch'],
  ['Biologic or absorbable mesh is often preferred where contamination makes permanent synthetic mesh risky.', 'Permanent heavyweight mesh can become chronically infected.', 'Steel mesh isn’t used for hernias.', 'There is no silk mesh for hernias.'],
  'Contaminated fields: consider biologic or absorbable mesh.', ref('hernia repair'));
q(N, 1, 'Ligating clips come in small, medium and large sizes. How is the size chosen?',
  ['To match the size of the vessel or duct', 'By the expected length of the operation', 'By the length of the skin incision', 'By the clip colour the surgeon likes'],
  ['The clip must fully close across the structure without being too large.', 'Case length doesn’t matter.', 'Incision length doesn’t matter.', 'Preference doesn’t override fit.'],
  'Choose clip size to fit the structure being ligated.', S);
q(N, 2, 'Why might a surgeon use a suture ligature (stick tie) instead of a free tie on a large vessel?',
  ['It is anchored through the tissue so it won’t slip off', 'It is quicker to tie than any free tie would ever be', 'It is absorbed faster, so the vessel reopens later', 'It doesn’t need a needle holder or a clamp to place'],
  ['Passing the needle through the tissue anchors the tie and prevents slipping.', 'It isn’t quicker.', 'The vessel isn’t meant to reopen.', 'It needs a needle holder.'],
  'Stick ties (suture ligatures) are used on large or slippery pedicles.', S);
q(N, 1, 'Which suture is commonly used to secure a drain to the skin?',
  ['Nonabsorbable nylon or silk on a cutting needle', 'Fine absorbable polyglactin on a taper needle', 'Plain gut on a blunt-tip needle for skin', 'Steel wire on a heavy taper needle'],
  ['Drains are sutured with nonabsorbable suture that is removed with the drain.', 'Absorbable suture can let go early.', 'Plain gut absorbs quickly.', 'Wire isn’t used to secure drains.'],
  'Drain sutures: nonabsorbable (nylon or silk), cutting needle, removed with the drain.', S);
q(N, 1, 'What is a ligature reel?',
  ['Suture wound on a spool for many ties', 'A clip applier loaded with many clips', 'A spool of suture for skin closure only', 'A reel of tape for securing drains'],
  ['A reel holds a continuous strand so the surgeon can tie many small vessels quickly.', 'Clip appliers aren’t reels.', 'Reels are for ties, not skin closure.', 'It isn’t tape.'],
  'Ligature reels: quick repeated ties in superficial layers.', S);
q(N, 3, 'In a patient with infection or fever, which suture is absorbed faster than expected?',
  ['Surgical gut', 'Polypropylene', 'Stainless steel', 'Nylon'],
  ['Gut is digested by enzymes, which speed up with infection and fever.', 'Polypropylene isn’t absorbed.', 'Steel isn’t absorbed.', 'Nylon is effectively permanent.'],
  'Gut absorbs faster in infection, fever and protein deficiency.', S);
q(N, 2, 'How does the gauge number of stainless steel wire relate to its thickness?',
  ['A higher gauge number means a thinner wire', 'A higher gauge number means a thicker wire', 'The gauge only shows the length of the wire', 'The gauge only shows how stiff the wire is'],
  ['As with many wire scales, the larger the gauge number, the thinner the wire.', 'It is the reverse.', 'Gauge isn’t length.', 'Gauge describes diameter.'],
  'Wire gauge: bigger number, thinner wire.', S);

// ───────────── I.B.15 Prepare, pass and cut suture (12)
N = 'I.B.15';
q(N, 2, 'The surgeon is left-handed. How should a curved needle be loaded for a forehand stitch?',
  ['Mirror-image to a right-handed load, with the point toward the left thumb', 'The same as for a right-handed surgeon, with no change at all', 'With the needle point aimed down toward the surgeon’s palm', 'At the very tip of the swage so it can spin easily'],
  ['For a left-handed surgeon, the curve is reversed so the point faces the left thumb.', 'A right-handed load is awkward for a left-handed surgeon.', 'A point facing the palm is awkward and unsafe.', 'The swage is the weakest point.'],
  'Load needles for the surgeon’s dominant hand and stitch direction.', S);
q(N, 2, 'Why should instruments not clamp the working length of a suture strand?',
  ['Clamping can crush and weaken the suture', 'Clamping makes the suture absorb faster', 'Clamping turns the suture into a sharp', 'Clamping removes the suture coating'],
  ['Crushed suture can break when tied or under load.', 'Clamping doesn’t change absorption.', 'A suture strand isn’t a sharp.', 'Coating loss isn’t the main concern.'],
  'Clamp only suture ends, ideally with rubber-shod clamps.', S);
q(N, 1, 'Which part of the scissors is used to cut suture?',
  ['The tips', 'The box lock', 'The base of the blades', 'The ring handles'],
  ['Cutting with the tips keeps other tissue out of the blades.', 'The box lock is the joint.', 'Cutting at the base risks cutting tissue beyond the knot.', 'Handles don’t cut.'],
  'Cut suture with the tips, seeing both blades.', S);
q(N, 2, 'The surgeon wants an 18-inch tie cut into shorter ties. How is this usually done?',
  ['Cut into halves or thirds, as the surgeon prefers', 'Cut into 1-inch pieces so many ties are ready', 'Left whole, since all ties are used full length', 'Torn by hand into pieces at the halfway point'],
  ['Standard lengths are halved or cut into thirds depending on the depth and preference.', 'One-inch pieces are too short to tie.', 'Full-length ties are awkward in shallow fields.', 'Suture is cut with scissors, not torn.'],
  'Prepare ties to the length the surgeon prefers (often halves or thirds).', S);
q(N, 2, 'A double-armed suture is loaded. What should be done with the second needle?',
  ['Secure it so it is controlled and can’t be lost', 'Cut it off and discard it to keep things simple', 'Let it hang free off the edge of the field', 'Give it to the circulator for the count'],
  ['The second needle is controlled (e.g. in a rubber-shod clamp) for later use and the count.', 'It is needed for the other half of the anastomosis.', 'A hanging needle is lost or contaminated.', 'The circulator can’t hold a sterile needle.'],
  'Double-armed sutures: control and track both needles.', S);
q(N, 1, 'The surgeon is placing a series of interrupted stitches. What should the scrub do?',
  ['Have the next suture loaded before it is asked for', 'Wait until each stitch is tied before loading the next', 'Load every suture at once at the start of closure', 'Ask the circulator to load the next one'],
  ['Having the next one ready keeps the closure moving.', 'Waiting slows the surgeon.', 'Loading everything at once clutters the field and risks needlesticks.', 'The circulator is unsterile.'],
  'Anticipate: have the next suture loaded and ready.', S);
q(N, 2, 'How should surgical gut be handled after it is opened?',
  ['Use it soon, without soaking it', 'Soak it in saline for 10 minutes', 'Rinse it under hot sterile water', 'Stretch it hard to remove kinks'],
  ['Gut is used promptly; soaking weakens it.', 'Soaking reduces its strength.', 'Hot water damages gut.', 'Hard stretching weakens it.'],
  'Gut: use promptly after opening; don’t soak or stretch it hard.', S);
q(N, 2, 'If the surgeon asks the scrub to tie a knot, which knot is the basic secure knot?',
  ['A square knot, with throws laid flat', 'A granny knot, tightened very hard', 'A slip knot, left loose for later', 'A single throw, held with a clamp'],
  ['A square knot with flat throws is secure.', 'A granny knot can slip.', 'A slip knot isn’t a secure final knot.', 'One throw won’t hold.'],
  'The square knot, laid flat, is the basic secure knot.', S);
q(N, 3, 'The surgeon places buried absorbable sutures in the subcutaneous layer and says, “Cut on the knot.” Why?',
  ['To leave as little foreign material as possible', 'To leave long tails that can be found later', 'To let the scrub reuse the leftover strand', 'To help the knot dissolve before the skin heals'],
  ['Short tails on buried sutures reduce foreign material and palpable knots.', 'Buried sutures aren’t retrieved later.', 'Suture isn’t reused.', 'Cutting short doesn’t change absorption timing in a meaningful way.'],
  'Buried absorbables: cut close to the knot when asked.', S);
q(N, 1, 'How should a needle be taken out of the suture packet?',
  ['Grasped with the needle holder, not the fingers', 'Pulled out by the strand with the fingertips', 'Tipped out onto the Mayo stand cover', 'Picked out with a pair of tissue forceps'],
  ['The needle holder takes the needle so fingers stay away from the point.', 'Pulling by the strand can drop the needle or detach it.', 'Loose needles get lost.', 'Forceps can damage the needle and are less secure.'],
  'Mount the needle directly from the packet with the needle holder.', S);
q(N, 1, 'While passing a loaded needle holder, what should the scrub do with the suture strand?',
  ['Hold the free end so it doesn’t drag across the field', 'Let it hang down off the side of the Mayo stand', 'Wrap it around the needle holder ring handle', 'Cut it short first so it is easier to control on the way'],
  ['Controlling the strand keeps it from dragging, tangling or hanging off the field.', 'A hanging strand becomes contaminated.', 'Wrapping it around the rings tangles it.', 'Cutting it shortens the usable suture.'],
  'Control the strand as the needle holder is passed.', S);
q(N, 2, 'While loading, the scrub notices the needle is bent. What should be done?',
  ['Replace it with a new suture', 'Straighten it with the needle holder', 'Use it, since it will still pass', 'Hand it to the surgeon to decide'],
  ['A bent needle is weaker and may break; it is replaced and kept for the count.', 'Straightening weakens it further.', 'A bent needle can break in tissue.', 'The scrub replaces damaged needles.'],
  'Never straighten a bent needle; replace it and keep it for the count.', S);

// ───────────── I.B.16 Stapling devices (10)
N = 'I.B.16';
q(N, 3, 'Before firing a linear cutting stapler across thick tissue, why may the surgeon hold the jaws closed for several seconds?',
  ['To let tissue fluid move out so staples form properly', 'To warm the staples so that they bend more easily', 'To let the knife cool after the last firing', 'To let the circulator record the cartridge used'],
  ['Pre-compression lets thick tissue thin out so the staples form fully.', 'Staples aren’t warmed.', 'The knife doesn’t need cooling.', 'Documentation doesn’t require waiting with closed jaws.'],
  'Pre-compression before firing improves staple formation in thick tissue.', S);
q(N, 2, 'After a TA stapler is fired across the bowel, what is done before the stapler is released?',
  ['The tissue is cut along the stapler’s edge with a knife', 'The stapler is fired a second time to be sure', 'The tissue is cauterized with the ESU over the staples', 'The jaws are reopened and fired again lower down'],
  ['The TA doesn’t cut, so the surgeon cuts along its edge while it is still closed.', 'A second fire isn’t routine.', 'Cautery over staples can damage the line.', 'Reopening loses the staple line position.'],
  'TA: fire, then cut along the stapler edge, then release.', S);
q(N, 3, 'Before an EEA stapler is fired for a low colorectal anastomosis in a woman, what must be checked?',
  ['That no vaginal wall is caught between the anvil and cartridge', 'That the cartridge color matches the skin stapler on the field', 'That the anvil has been removed from the proximal bowel', 'That the patient has been turned prone for the firing'],
  ['Catching the posterior vaginal wall would cause a rectovaginal fistula.', 'Skin stapler color doesn’t matter.', 'The anvil must be in place to fire.', 'The patient isn’t turned.'],
  'Before EEA firing: check no adjacent tissue (vagina, bladder) is trapped.', ref('colorectal surgery'));
q(N, 2, 'A stapler misfires and the staple line is incomplete. What should be done with the device?',
  ['Keep it and report it per policy', 'Throw it away with the trash at once', 'Clean it and return it to the shelf', 'Reload it and use it for the next case'],
  ['A malfunctioning device is kept with its packaging and reported (e.g. to risk management and the maker).', 'Discarding loses evidence for investigation.', 'A faulty device isn’t returned to stock.', 'It isn’t reused after a misfire.'],
  'Device failures: keep the device, report it, and document.', ref('equipment safety'));
q(N, 2, 'Before an articulating endoscopic stapler is removed from the port, what must be done?',
  ['Straighten the head and close the jaws', 'Open the jaws as wide as they will go', 'Fire it once more to clear the cartridge', 'Disconnect the insufflation from the port'],
  ['A bent head or open jaws can catch on the port or injure tissue.', 'Open jaws can catch tissue.', 'An extra firing isn’t needed.', 'Insufflation isn’t disconnected for this.'],
  'Endoscopic staplers: straighten and close before withdrawal.', ref('minimally invasive surgery'));
q(N, 2, 'The surgeon is about to staple across a mesenteric vessel. Which reload is chosen?',
  ['A vascular reload with shorter staples', 'A thick-tissue reload with tall staples', 'Any reload, since all reloads seal vessels', 'A skin stapler cartridge loaded sideways'],
  ['Vascular reloads use small, short staples to compress and seal vessels.', 'Tall staples won’t compress a thin vessel enough.', 'Reload choice matters for tissue thickness.', 'Skin staplers aren’t used internally.'],
  'Match staple height to tissue: vascular (short), standard, thick (tall).', S);
q(N, 2, 'Which device is commonly used for a wedge resection of the lung?',
  ['A linear cutting stapler', 'A circular (EEA) stapler', 'A disposable skin stapler', 'A ligating clip applier'],
  ['A linear cutter seals and divides the lung tissue in one step.', 'A circular stapler is for round anastomoses.', 'A skin stapler is for skin.', 'Clips don’t seal a line of lung.'],
  'Lung wedge resection: linear cutting staplers (endoscopic in VATS).', ref('thoracic surgery'));
q(N, 3, 'Which stapler is used in a stapled hemorrhoidopexy (procedure for prolapse and hemorrhoids)?',
  ['A circular stapler', 'A TA linear stapler', 'A skin stapler', 'A clip applier'],
  ['A circular stapler removes a ring of mucosa above the hemorrhoids and lifts them.', 'A TA closes straight lines.', 'A skin stapler is external.', 'Clips aren’t used.'],
  'Stapled hemorrhoidopexy uses a circular stapler with a purse-string.', ref('colorectal surgery'));
q(N, 2, 'Why must stapler reloads match the stapler brand and model?',
  ['Mismatched reloads may not fit or may misfire', 'Mismatched reloads cost the hospital more', 'Mismatched reloads are a slightly different color', 'Mismatched reloads can’t be documented on the record'],
  ['Reloads are designed for specific devices; the wrong one can malfunction.', 'Cost isn’t the safety issue.', 'Color isn’t the issue.', 'Documentation isn’t the issue.'],
  'Use only reloads designed for the stapler in use.', S);
q(N, 3, 'On a TA stapler, what is pushed in before firing to hold the tissue in the jaws?',
  ['The retaining (alignment) pin', 'The knife safety lock lever', 'The anvil shaft and trocar', 'The articulation control knob'],
  ['The pin closes the end of the jaws so tissue can’t slip out and aligns the cartridge and anvil.', 'A TA has no knife.', 'The anvil shaft belongs to the EEA.', 'TA staplers don’t articulate like endoscopic ones.'],
  'TA: place, push in the retaining pin, close, fire, cut, release.', S);

write('intraop-b15');
