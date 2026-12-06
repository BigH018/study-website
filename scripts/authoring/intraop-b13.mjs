// Run from repo root: node scripts/authoring/intraop-b13.mjs content-batches
// Intraop batch 13 (bank doubling): I.B.9 instrument identification (55).
import { author } from './lib.mjs';
const OUT = process.argv[2];
const { q, write } = author('intraop', { outDir: OUT, stateFile: 'content-batches/intraop-state.json', initialKeys: [188, 188, 187, 187] });
const F = 'Fuller – Surgical Technology';
const ref = (topic) => `${F}, ${topic}`;
const N = 'I.B.9';
const R = ref('surgical instrumentation');

// ── Knives, blades, scissors
q(N, 1, 'Which knife blade is small with a curved cutting edge, used for short, precise incisions such as in plastic or pediatric surgery?',
  ['#15 blade', '#10 blade', '#20 blade', '#11 blade'],
  ['The #15 is a small curved blade for short, delicate incisions.', 'The #10 is larger, used for long skin incisions.', 'The #20 is a large blade on a #4 handle.', 'The #11 is pointed, for stab incisions.'],
  'Blades: #10 general skin, #15 small precise, #11 pointed stab, #12 hooked, #20–25 large on #4 handle.', R);
q(N, 2, 'Which knife blade has a hooked (crescent) shape and is often used in ENT and oral procedures?',
  ['#12 blade', '#15 blade', '#22 blade', '#10 blade'],
  ['The #12 blade is hooked, cutting on its inner curve, useful in the mouth and throat.', 'The #15 is small and curved but not hooked.', 'The #22 is a large belly blade.', 'The #10 is a general skin blade.'],
  'The #12 hooked blade is used for tonsil, palate and similar work.', R);
q(N, 2, 'The surgeon needs a knife to reach deep into the pelvis with a small blade. Which handle should the scrub load?',
  ['A #7 handle with a #15 blade', 'A #4 handle with a #20 blade', 'A #3 handle with a #22 blade', 'A #4 handle with a #11 blade'],
  ['The #7 handle is long and slender, takes #10–15 blades, and suits deep, narrow areas.', 'A #20 is too large for deep, fine work.', 'A #3 handle doesn’t take #22 blades.', 'A #4 handle takes only #20–25 blades.'],
  '#3 and #7 handles take #10–15 blades; #7 is longer and slimmer for deep work. #4 takes #20–25.', R);
q(N, 2, 'Which small, specialty blades on a pencil-like handle are often used in eye and hand surgery?',
  ['Beaver blades', 'Bard-Parker #20s', 'Liston amputation', 'Gigli wire saws'],
  ['Beaver blades are tiny blades on a round handle, designed for fine, precise cuts.', '#20 blades are large belly blades.', 'A Liston knife is a large amputation knife.', 'A Gigli saw cuts bone.'],
  'Beaver blades: small precise blades for ophthalmic, hand and plastic surgery.', R);
q(N, 1, 'Which small, sharp scissors are used for delicate work in eye and plastic surgery?',
  ['Iris scissors', 'Mayo scissors', 'Lister scissors', 'Jorgenson scissors'],
  ['Iris scissors are small with sharp tips for fine tissue.', 'Mayo scissors are heavy, for tough tissue or suture.', 'Lister scissors cut bandages.', 'Jorgenson scissors cut heavy tissue such as the vaginal cuff.'],
  'Iris and tenotomy scissors: fine work; Metzenbaum: delicate dissection; Mayo: heavy tissue/suture.', R);
q(N, 1, 'Which scissors have a blunt, flattened tip on one blade so they can slide under a dressing without cutting the skin?',
  ['Lister bandage scissors', 'Metzenbaum scissors', 'Potts vascular scissors', 'Iris scissors'],
  ['The blunt lower blade of Lister scissors protects the skin when cutting dressings.', 'Metzenbaums are for tissue dissection.', 'Potts scissors are for vessels.', 'Iris scissors are sharp-tipped.'],
  'Lister bandage scissors have a blunt lower blade for cutting dressings safely.', R);
q(N, 2, 'The surgeon is tying a series of sutures and says, “Cut.” Which scissors does the scrub hand to the assistant for cutting suture?',
  ['Straight Mayo scissors', 'Curved Metzenbaum scissors', 'Fine iris scissors', 'Potts-Smith scissors'],
  ['Straight Mayo scissors are the standard suture scissors.', 'Metzenbaums are for tissue and are dulled by suture.', 'Iris scissors are for fine tissue, not routine suture.', 'Potts scissors are for vessels.'],
  'Use straight Mayo scissors for suture; keep tissue scissors for tissue.', R);
q(N, 2, 'At the end of a sternotomy, the surgeon has twisted the sternal wires. Which instrument cuts the excess wire?',
  ['Wire cutters', 'Mayo scissors', 'Metzenbaum scissors', 'Bone rongeur'],
  ['Wire cutters are made to cut steel wire without damaging other instruments.', 'Mayo scissors would be damaged by steel wire.', 'Metzenbaums would be ruined.', 'A rongeur bites bone, not wire.'],
  'Never cut wire with scissors; use wire cutters.', ref('cardiac surgery'));
q(N, 2, 'Which instrument cuts small bones such as ribs or phalanges with a strong scissor-like action?',
  ['Liston bone-cutting forceps', 'Leksell double-action rongeur', 'Adson tissue forceps', 'Allis tissue clamp'],
  ['Liston bone cutters have heavy blades to cut through small bones.', 'A Leksell rongeur bites out pieces of bone rather than cutting through it.', 'Adson forceps hold tissue.', 'An Allis clamp grasps tissue.'],
  'Bone cutters (Liston) cut through bone; rongeurs (Leksell, Kerrison) remove bites of bone.', ref('orthopedic instrumentation'));
q(N, 2, 'The surgeon needs to remove larger bites of bone, such as trimming a rib end. Which double-action instrument fits?',
  ['Leksell rongeur', 'Kerrison rongeur', 'Pituitary rongeur', 'Liston bone cutter'],
  ['The Leksell is a double-action rongeur with cupped jaws for larger bites of bone.', 'The Kerrison takes small, controlled bites near the dura.', 'The pituitary rongeur removes disc material.', 'A Liston cuts through bone rather than taking bites.'],
  'Leksell: big bites; Kerrison: small controlled bites; pituitary: soft disc material.', ref('orthopedic instrumentation'));
q(N, 1, 'Which instrument smooths rough bone edges, such as after an amputation?',
  ['Bone rasp', 'Bone hook', 'Bone tamp', 'Bone awl'],
  ['A rasp (file) smooths rough bone edges.', 'A bone hook pulls or holds bone.', 'A bone tamp impacts graft or implants.', 'A bone awl makes a starter hole.'],
  'Rasps and files smooth bone; awls start holes; tamps impact; hooks pull.', ref('orthopedic instrumentation'));
q(N, 2, 'The surgeon positions an osteotome on the bone and holds out a hand. What should be passed?',
  ['A mallet', 'A rasp', 'A curette', 'A drill'],
  ['An osteotome is driven with a mallet.', 'A rasp smooths bone and isn’t used with an osteotome.', 'A curette scrapes bone.', 'A drill makes holes.'],
  'Osteotomes, chisels and gouges are struck with a mallet.', ref('orthopedic instrumentation'));
q(N, 2, 'Which instrument is designed to cut through a rib during a thoracotomy?',
  ['Bethune rib shears', 'Bailey approximator', 'Finochietto spreader', 'Duval lung clamp'],
  ['Rib shears cut the rib.', 'The Bailey brings ribs together.', 'The Finochietto spreads ribs apart.', 'A Duval grasps lung tissue.'],
  'Thoracic set: rib shears (cut), Doyen raspatory (strip), Finochietto (spread), Bailey (approximate).', ref('thoracic surgery'));
q(N, 3, 'Before a rib is cut, which curved instrument is passed around the rib to strip the periosteum from its underside?',
  ['Doyen rib raspatory', 'Cobb spinal elevator', 'Penfield dissector', 'Hohmann retractor'],
  ['The Doyen’s hooked shape fits around the rib to strip the inner periosteum.', 'A Cobb strips muscle from the spine.', 'A Penfield is a fine neurosurgical dissector.', 'A Hohmann levers around bone for exposure, not stripping.'],
  'Doyen raspatory: strips periosteum from the underside of ribs.', ref('thoracic surgery'));

// ── Grasping, holding and clamping
q(N, 2, 'During a thyroidectomy, which instrument grasps and lifts the thyroid lobe?',
  ['Lahey thyroid tenaculum', 'Single-tooth tenaculum', 'Babcock intestinal clamp', 'Backhaus towel clip'],
  ['The Lahey thyroid tenaculum holds the gland firmly for retraction.', 'The single-tooth tenaculum grasps the cervix.', 'A Babcock grasps tubular structures.', 'A towel clip holds drapes.'],
  'Thyroid set: Lahey tenaculum, Green retractor, small vascular clamps.', ref('endocrine surgery'));
q(N, 2, 'Which heavy tissue forceps have strong teeth and are used on dense tissue such as fascia?',
  ['Ferris-Smith forceps', 'DeBakey forceps', 'Russian forceps', 'Bishop-Harmon forceps'],
  ['Ferris-Smith forceps are heavy, toothed forceps for thick tissue.', 'DeBakeys are atraumatic.', 'Russian forceps have a rounded, serrated tip.', 'Bishop-Harmons are fine forceps for delicate tissue.'],
  'Ferris-Smith: heavy toothed. DeBakey: atraumatic. Adson: fine.', R);
q(N, 2, 'Which forceps have a broad, rounded, serrated tip and are often used in gynecologic surgery?',
  ['Russian forceps', 'Adson forceps', 'Bayonet forceps', 'Jeweler’s forceps'],
  ['Russian forceps have a wide, round, serrated tip to grip tissue well.', 'Adsons are small and fine.', 'Bayonets have an offset handle.', 'Jeweler’s forceps are very fine.'],
  'Russian forceps: round, serrated tip; common in GYN.', R);
q(N, 2, 'Which forceps have many fine interlocking teeth along the tip edges and are used on skin and delicate tissue?',
  ['Brown-Adson forceps', 'Ferris-Smith forceps', 'Russian forceps', 'Sponge forceps'],
  ['Brown-Adsons have rows of tiny teeth that grip with little trauma.', 'Ferris-Smiths are heavy with large teeth.', 'Russian forceps have a broad round tip.', 'Sponge forceps hold sponges.'],
  'Brown-Adson: multiple fine teeth for gentle holding of skin.', R);
q(N, 2, 'Which large straight or curved clamp with horizontal serrations is used on large vessels or heavy tissue?',
  ['Pean (Rochester-Pean)', 'Mosquito hemostat', 'Bulldog spring clamp', 'Babcock clamp'],
  ['The Pean is a large crushing clamp for heavy tissue and large vessels.', 'A mosquito is for tiny vessels.', 'A bulldog is a small spring clamp.', 'A Babcock is atraumatic.'],
  'Clamp sizes: mosquito < Crile/Kelly < Pean (Rochester-Pean).', R);
q(N, 2, 'Which clamp has longitudinal (lengthwise) serrations and is used to clamp tissue pedicles, such as in a hysterectomy?',
  ['Carmalt clamp', 'Crile clamp', 'Allis clamp', 'Kelly clamp'],
  ['The Carmalt’s lengthwise serrations let the tie slide off the tip as it is removed.', 'A Crile has crosswise serrations.', 'An Allis has teeth for grasping tissue edges.', 'A Kelly has crosswise serrations at the tips.'],
  'Carmalt: lengthwise serrations for pedicles; Heaney: heavy pedicle clamp in GYN.', R);
q(N, 2, 'During a tonsillectomy, the surgeon clamps a bleeding vessel deep in the tonsil bed. Which long curved clamp is used?',
  ['Schnidt tonsil hemostat', 'Halsted mosquito clamp', 'Allis tissue clamp', 'Backhaus towel clip'],
  ['The Schnidt is a long, curved clamp designed for the tonsil bed.', 'A mosquito is too short to reach.', 'An Allis grasps tissue rather than vessels.', 'A towel clip holds drapes.'],
  'Tonsil set: Crowe-Davis gag, Schnidt clamps, tonsil snare, suction cautery.', ref('otorhinolaryngologic surgery'));
q(N, 2, 'During an open aortic aneurysm repair, which clamp completely occludes the aorta?',
  ['An aortic cross-clamp such as a DeBakey', 'A Satinsky side-biting vascular clamp', 'A small bulldog clamp', 'A long Kocher clamp with toothed jaws'],
  ['An atraumatic aortic cross-clamp stops all flow above the aneurysm.', 'A Satinsky partially occludes a vessel.', 'Bulldogs are for small vessels.', 'A Kocher has teeth and would injure the aorta.'],
  'Vascular clamps are atraumatic: cross-clamps (full), Satinsky (partial), bulldogs (small vessels).', ref('peripheral vascular surgery'));
q(N, 3, 'Which device is made by threading an umbilical tape around a vessel and through a short rubber tube, then clamping it?',
  ['Rummel tourniquet', 'Vessel loop sling', 'Fogarty catheter', 'Penrose drain'],
  ['A Rummel tourniquet tightens the tape around the vessel to occlude it, then is released when needed.', 'A vessel loop alone retracts but doesn’t cinch with a tube.', 'A Fogarty catheter removes clots.', 'A Penrose drain is a soft drain.'],
  'Rummel tourniquet: umbilical tape + rubber tube + clamp, used in vascular and cardiac surgery.', ref('cardiac surgery'));

// ── Suturing
q(N, 2, 'Which small needle holder with fine jaws is often used in plastic surgery for small needles?',
  ['Webster needle holder', 'Mayo-Hegar needle holder', 'Heaney needle holder', 'Wire twister'],
  ['The Webster is a short, fine needle holder for small needles.', 'A Mayo-Hegar is a general needle holder for larger needles.', 'A Heaney is curved for deep pelvic work.', 'A wire twister handles steel wire.'],
  'Needle holder size matches the needle: Webster (fine), Mayo-Hegar (general), Heaney (deep pelvic).', R);
q(N, 2, 'During sternal closure, which instrument twists the steel wires tight?',
  ['A wire twister', 'A Webster needle holder', 'A Kocher clamp', 'A Mayo scissors'],
  ['A wire twister grips and twists the wire ends.', 'A fine needle holder would be damaged.', 'A Kocher isn’t designed to twist wire.', 'Scissors don’t twist wire.'],
  'Sternal wires: heavy wire needle holder, wire twister, wire cutter.', ref('cardiac surgery'));
q(N, 3, 'Deep in the pelvis, the surgeon needs to pass a ligature around a vessel that can’t be reached with a clamp. Which instrument carries the ligature around it?',
  ['A Deschamps ligature carrier', 'A Randall stone forceps', 'A Bakes common duct dilator', 'A Yankauer suction tip'],
  ['A ligature carrier (Deschamps) has an eye at the curved tip to pass a tie around deep structures.', 'Randall forceps remove kidney stones.', 'Bakes dilators dilate the bile duct.', 'A Yankauer suctions the oropharynx.'],
  'Ligature carriers (Deschamps) pass ties around deep vessels.', R);

// ── Accessory and drapes
q(N, 2, 'The scrub needs to secure suction tubing to the drape without making a hole in it. What should be used?',
  ['A nonperforating towel clip', 'A Backhaus perforating towel clip', 'A safety pin through both layers', 'A Kocher clamp'],
  ['Nonperforating clips hold tubing without piercing the drape, so the barrier stays intact.', 'A Backhaus perforates the drape.', 'A safety pin perforates too and isn’t sterile instrumentation.', 'A Kocher has teeth that can damage the drape.'],
  'Use nonperforating clips on drapes; perforating clips break the barrier.', ref('draping'));

// ── Retractors
q(N, 1, 'Which handheld retractor with a wide, slightly curved blade is used to retract the abdominal wall?',
  ['Richardson retractor', 'Senn retractor', 'Army-Navy retractor', 'Gelpi retractor'],
  ['The Richardson has a broad blade for the abdominal wall.', 'A Senn is small, for superficial layers.', 'An Army-Navy is small, for shallow incisions.', 'A Gelpi is self-retaining.'],
  'Hand-held retractors by size: Senn < Army-Navy < Richardson < Deaver.', R);
q(N, 2, 'During fascial closure, the surgeon wants to protect the bowel from the needle. Which retractor can be bent to shape and placed under the fascia?',
  ['Malleable (ribbon) retractor', 'Volkmann rake retractor', 'Weitlaner self-retainer', 'Gelpi retractor'],
  ['A malleable is a flat, bendable strip that shields bowel during closure.', 'A rake has sharp prongs.', 'A Weitlaner is self-retaining with prongs.', 'A Gelpi has sharp tips.'],
  'The malleable (ribbon) retractor bends to shape and protects underlying structures.', R);
q(N, 2, 'Which handheld retractor has several sharp or blunt prongs, like a rake?',
  ['Volkmann retractor', 'Deaver retractor', 'Richardson retractor', 'Harrington retractor'],
  ['The Volkmann is a rake retractor with multiple prongs.', 'A Deaver has a smooth curved blade.', 'A Richardson has a smooth blade.', 'A Harrington has a heart-shaped blade.'],
  'Rakes (Volkmann) grip tissue; smooth blades (Deaver, Richardson) push it aside.', R);
q(N, 1, 'Which small, double-ended handheld retractor is used in shallow incisions?',
  ['Army-Navy', 'Deaver', 'Harrington', 'Balfour'],
  ['The Army-Navy is a small, double-ended retractor for shallow areas.', 'A Deaver is for deep abdominal work.', 'A Harrington is a large deep retractor.', 'A Balfour is self-retaining.'],
  'Army-Navy: small double-ended handheld retractor.', R);
q(N, 2, 'Which self-retaining retractor has a single sharp point on each arm and is used in small, deep incisions?',
  ['Gelpi retractor', 'Balfour retractor', 'Weitlaner retractor', 'Bookwalter retractor'],
  ['The Gelpi has one sharp point on each arm, suiting small, deep wounds.', 'A Balfour is for the abdomen.', 'A Weitlaner has rake-like prongs.', 'A Bookwalter is table-mounted.'],
  'Gelpi: single-point self-retainer; Weitlaner: multi-prong self-retainer.', R);
q(N, 3, 'Which large handheld retractor with a heart-shaped blade is often used to retract the liver or spleen?',
  ['Harrington (sweetheart) retractor', 'Senn double-ended rake retractor', 'Army-Navy retractor', 'Volkmann multi-prong rake retractor'],
  ['The Harrington’s broad, heart-shaped blade holds back large organs.', 'A Senn is small.', 'An Army-Navy is small.', 'A rake would tear the liver.'],
  'Harrington (sweetheart): large organ retraction in the upper abdomen.', R);
q(N, 3, 'Which handheld retractor with a toothed blade is used to retract muscles in spinal surgery?',
  ['Meyerding retractor', 'Heaney vaginal retractor', 'Senn retractor', 'Deaver retractor'],
  ['The Meyerding has a blade with teeth at the end to hold paraspinal muscles.', 'A Heaney is a vaginal retractor.', 'A Senn is small, for superficial layers.', 'A Deaver is abdominal.'],
  'Spine set: Cobb elevators, Meyerding, Taylor, Kerrison and pituitary rongeurs.', ref('neurosurgery'));
q(N, 2, 'Which right-angled retractor is used to retract the vaginal wall during a vaginal hysterectomy?',
  ['Heaney retractor', 'Richardson retractor', 'Meyerding retractor', 'Senn retractor'],
  ['The Heaney is a right-angled vaginal retractor.', 'A Richardson is an abdominal retractor.', 'A Meyerding is a spinal retractor.', 'A Senn is too small.'],
  'Vaginal set: weighted speculum, Heaney retractors, Heaney clamps and needle holder.', ref('gynecologic surgery'));

// ── Dilators, probes, specula
q(N, 3, 'Which tapered cervical dilators are designed to dilate more gradually than blunt-ended Hegar dilators?',
  ['Pratt dilators', 'Bakes dilators', 'Van Buren sounds', 'Maloney bougies'],
  ['Pratt dilators have a long taper that dilates the cervix gradually.', 'Bakes dilators are for the bile duct.', 'Van Buren sounds dilate the urethra.', 'Maloney bougies dilate the esophagus.'],
  'Dilators: Hegar and Pratt (cervix), Van Buren (urethra), Bakes (bile duct), Maloney (esophagus).', R);
q(N, 2, 'Which curved metal instruments are used to dilate the male urethra?',
  ['Van Buren sounds', 'Hegar dilators', 'Bakes bile duct dilators', 'Bowman probes'],
  ['Van Buren sounds are curved to follow the male urethra.', 'Hegar dilators are for the cervix.', 'Bakes dilators are for the bile duct.', 'Bowman probes are for the tear duct.'],
  'Van Buren sounds: male urethral dilation.', ref('genitourinary surgery'));
q(N, 2, 'Which weighted, tapered dilators are used to dilate the esophagus?',
  ['Maloney bougies', 'Pratt dilators', 'Van Buren sounds', 'Hegar dilators'],
  ['Maloney bougies are mercury- or tungsten-weighted esophageal dilators, also used to size a fundoplication.', 'Pratt dilators are cervical.', 'Van Buren sounds are urethral.', 'Hegar dilators are cervical.'],
  'Esophageal dilators: Maloney (tapered, weighted), Savary (over a guidewire).', R);
q(N, 3, 'Which fine probes are used to probe and dilate the tear duct (lacrimal system)?',
  ['Bowman probes', 'Bakes dilators', 'Fistula probes', 'Hegar dilators'],
  ['Bowman lacrimal probes are fine, double-ended probes for the tear duct.', 'Bakes dilators are for the bile duct.', 'Fistula probes trace anal tracts.', 'Hegar dilators are cervical.'],
  'Bowman probes are used to probe and dilate the lacrimal (tear) duct.', ref('ophthalmic surgery'));
q(N, 2, 'The surgeon wants to look into the nose to place pledgets. Which instrument opens the nostril?',
  ['Vienna nasal speculum', 'Graves vaginal speculum', 'Lid speculum', 'Crowe-Davis gag'],
  ['A nasal speculum (e.g. Vienna or Killian) spreads the nostril.', 'A Graves speculum is vaginal.', 'A lid speculum opens the eyelids.', 'A Crowe-Davis opens the mouth.'],
  'Specula match the opening: nasal, vaginal, ear, lid.', ref('otorhinolaryngologic surgery'));
q(N, 1, 'Which bivalve speculum is used to see the cervix?',
  ['Graves speculum', 'Vienna speculum', 'Lid speculum', 'Hill-Ferguson'],
  ['The Graves is a bivalve vaginal speculum.', 'Vienna is nasal.', 'A lid speculum is for the eye.', 'Hill-Ferguson is an anal retractor.'],
  'Graves (or Pederson) bivalve speculum for vaginal exposure.', ref('gynecologic surgery'));
q(N, 1, 'Which instrument holds the eyelids open during eye surgery?',
  ['Lid speculum', 'Iris scissors', 'Castroviejo holder', 'Bowman probe'],
  ['A lid speculum keeps the eyelids apart.', 'Iris scissors cut tissue.', 'A Castroviejo holds fine needles.', 'A Bowman probe is for the tear duct.'],
  'Eye surgery: lid speculum, fine forceps, Castroviejo needle holder.', ref('ophthalmic surgery'));

// ── Orthopedics and neuro
q(N, 2, 'Which instrument is used to drive a bone graft or implant firmly into place?',
  ['Bone tamp (impactor)', 'Bone rasp (file)', 'Bone hook', 'Screw depth gauge'],
  ['A tamp or impactor is struck with a mallet to seat graft or implants.', 'A rasp smooths bone.', 'A hook pulls bone.', 'A depth gauge measures.'],
  'Impactors (tamps) seat graft and implants.', ref('orthopedic instrumentation'));
q(N, 2, 'Which smooth pin is larger in diameter than a Kirschner wire and is used for skeletal traction or fixation?',
  ['Steinmann pin', 'Rush rod', 'Cerclage wire', 'Bone awl'],
  ['Steinmann pins are larger smooth pins used for traction and fixation.', 'A Rush rod is an intramedullary rod.', 'Cerclage wire goes around bone.', 'An awl makes a starter hole.'],
  'K-wires are thin; Steinmann pins are larger. Both are inserted with a power driver.', ref('orthopedic instrumentation'));
q(N, 3, 'During a lumbar discectomy, which instrument gently holds the nerve root aside?',
  ['A nerve root retractor', 'A Cobb elevator', 'A Hohmann retractor', 'A small Gelpi retractor'],
  ['A nerve root retractor (e.g. Love or Sachs) protects the root while the disc is removed.', 'A Cobb strips muscle.', 'A Hohmann levers around bone.', 'A Gelpi has sharp points.'],
  'Nerve root retractors protect the root during discectomy.', ref('neurosurgery'));

// ── Cardiothoracic and vascular
q(N, 2, 'After a median sternotomy, which instrument spreads the sternal edges apart?',
  ['A sternal retractor', 'A Gelpi retractor', 'A Bailey approximator', 'A rib shear'],
  ['A sternal retractor holds the split sternum open.', 'A Gelpi is too small and sharp.', 'A Bailey brings ribs together.', 'A rib shear cuts rib.'],
  'Sternotomy: sternal saw, bone wax, sternal retractor.', ref('cardiac surgery'));
q(N, 3, 'During a CABG, which instrument makes a round hole in the aorta for the vein graft?',
  ['Aortic punch', 'Potts scissors', 'Satinsky clamp', 'Bulldog clamp'],
  ['The aortic punch cuts a neat circular hole for the proximal anastomosis.', 'Potts scissors extend an arteriotomy but don’t cut round holes.', 'A Satinsky partly clamps the aorta while the punch is used.', 'A bulldog occludes small vessels.'],
  'Proximal graft: partial clamp (Satinsky) or device, aortic punch, then anastomosis.', ref('cardiac surgery'));

// ── Specialty
q(N, 2, 'Which instrument is used to retract the liver in laparoscopic upper abdominal surgery?',
  ['A fan (or Nathanson) liver retractor', 'A curved Maryland dissector', 'A claw extraction grasper', 'A suction-irrigator wand and tip'],
  ['A fan or Nathanson retractor holds the liver up to expose the hiatus or stomach.', 'A Maryland dissects.', 'A claw grasper extracts tissue.', 'A suction-irrigator removes fluid.'],
  'Lap upper-GI: liver retractor, atraumatic graspers, energy device.', ref('minimally invasive surgery'));
q(N, 2, 'Which very fine, straight forceps are used for microvascular anastomosis under the microscope?',
  ['Jeweler’s forceps', 'Russian forceps', 'Ferris-Smith forceps', 'Sponge forceps'],
  ['Jeweler’s (micro) forceps have tiny tips to handle fine suture and vessels.', 'Russian forceps are broad.', 'Ferris-Smiths are heavy.', 'Sponge forceps hold sponges.'],
  'Microsurgery: jeweler’s forceps, Castroviejo holder, micro scissors.', R);
q(N, 2, 'Which instrument is used to scrape adenoid tissue from the nasopharynx?',
  ['Adenoid curette', 'Tonsil wire snare', 'Iris scissors', 'Bowman probe'],
  ['The adenoid curette has a basket-shaped blade to scrape the adenoids.', 'A tonsil snare removes tonsils.', 'Iris scissors aren’t used for adenoids.', 'A Bowman probe is for the tear duct.'],
  'Adenoidectomy: mouth gag, adenoid curette (or suction cautery), packs for hemostasis.', ref('otorhinolaryngologic surgery'));
q(N, 3, 'Which instrument takes a punch biopsy of the cervix?',
  ['Tischler biopsy forceps', 'Single-tooth tenaculum', 'Uterine sound', 'Pratt dilator'],
  ['Tischler forceps have cutting jaws to take a small cervical biopsy.', 'A tenaculum steadies the cervix.', 'A sound measures the uterus.', 'A Pratt dilates the cervix.'],
  'Cervical biopsy: Tischler punch, endocervical curette (Kevorkian).', ref('gynecologic surgery'));

// ── Classification and parts
q(N, 1, 'In which instrument category does a needle holder belong?',
  ['Suturing', 'Cutting', 'Retracting', 'Dilating'],
  ['Needle holders are suturing instruments.', 'Cutting instruments include scissors and blades.', 'Retractors expose the site.', 'Dilators enlarge openings.'],
  'Instrument categories: cutting, grasping/holding, clamping, retracting, suturing, suctioning, dilating/probing, measuring.', R);
q(N, 1, 'A Kelly hemostat belongs to which category of instrument?',
  ['Clamping and occluding', 'Cutting and dissecting', 'Measuring', 'Suctioning'],
  ['Hemostats clamp and occlude vessels.', 'Scissors and knives are cutting.', 'Rulers and depth gauges measure.', 'Suction tips are suctioning.'],
  'Hemostats are clamping/occluding instruments.', R);
q(N, 1, 'Which part of a hemostat joins the two halves and acts as the pivot?',
  ['The box lock', 'The ratchet', 'The ring handle', 'The jaw serrations'],
  ['The box lock is the joint where the shanks cross.', 'The ratchet locks the handles closed.', 'Rings are the finger holes.', 'Serrations are on the jaws.'],
  'Hemostat parts: jaws, box lock, shanks, ratchet, ring handles.', R);
q(N, 1, 'What is the purpose of the ratchet on a hemostat?',
  ['To lock the jaws closed at set pressures', 'To make the jaws cut through the tissue', 'To keep the box lock from rusting', 'To show the size of the instrument'],
  ['The ratchet holds the clamp closed at different degrees of pressure.', 'Hemostats clamp; they don’t cut.', 'Rust prevention isn’t its job.', 'Size isn’t shown by the ratchet.'],
  'The ratchet locks the jaws; instruments are stored and sterilized unlatched or on the first ratchet.', R);

write('intraop-b13');
