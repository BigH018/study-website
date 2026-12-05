// Run from repo root: node scripts/authoring/intraop-b4.mjs content-batches
// Intraop batch 4: I.B.9 identify instruments by function, application and classification (55).
import { author } from './lib.mjs';
const OUT = process.argv[2];
const { q, write } = author('intraop', { outDir: OUT, stateFile: 'content-batches/intraop-state.json', initialKeys: [47, 46, 47, 46] });
const F = 'Fuller – Surgical Technology';
const INS = `${F}, surgical instrumentation`;
const I = 'I.B.9';

// Cutting and dissecting
q(I, 1, 'Which knife blade is most often used for the skin incision of an adult laparotomy?',
  ['#10 blade on a #3 handle', '#11 blade on a #7 handle', '#15 blade on a #3 handle', '#12 blade on a #7 handle'],
  ['The #10 is a large curved blade for long skin incisions; it fits a #3 handle.', 'The #11 is a pointed stab blade, used for small punctures such as drain sites.', 'The #15 is small and curved, used for short, fine incisions.', 'The #12 is a hooked blade used for special tasks such as in the mouth.'],
  'Blade by task: #10 large skin incisions, #11 stab, #12 hooked, #15 small fine incisions, #20 large heavy work on a #4 handle.', INS);
q(I, 2, 'The surgeon needs a small stab incision for a drain exit site. Which blade should be ready?',
  ['#11', '#10', '#20', '#22'],
  ['The pointed #11 blade makes stab incisions, such as for drains, trocars and arteriotomies.', 'The #10 is curved for long skin incisions.', 'The #20 is a large blade for a #4 handle.', 'The #22 is also a large #4-handle blade.'],
  'The pointed #11 blade is the stab blade, used for drain sites, trocar sites and arteriotomies.', INS);
q(I, 2, 'Which knife handle accepts the larger #20–#25 blades?',
  ['#4 handle', '#3 handle', '#7 handle', 'Beaver handle'],
  ['The #4 handle has a larger fitting for the #20–#25 blade family.', 'The #3 handle takes #10, #11, #12 and #15 blades.', 'The #7 is a longer, slimmer handle for the same small blades as the #3.', 'Beaver handles take small specialty blades (e.g., for eye and hand).'],
  '#3 and #7 handles take blades 10–15; #4 handles take blades 20–25.', INS);
q(I, 1, 'Which scissors are designed for fine dissection of delicate tissue?',
  ['Metzenbaum scissors', 'Curved Mayo scissors', 'Straight Mayo scissors', 'Lister bandage scissors'],
  ['Metzenbaums have long handles and fine blades for dissecting delicate tissue.', 'Curved Mayos are heavy scissors for tough tissue such as fascia.', 'Straight Mayos are used to cut suture.', 'Lister scissors have a blunt tip for cutting dressings.'],
  'Metzenbaum for delicate tissue; curved Mayo for heavy tissue; straight Mayo for suture.', INS);
q(I, 2, 'During an anterior abdominal wall closure, the surgeon wants to trim tough fascia. Which scissors should be passed?',
  ['Curved Mayo scissors', 'Metzenbaum scissors', 'Iris scissors', 'Potts scissors'],
  ['Curved Mayo scissors are heavy enough for fascia and muscle.', 'Metzenbaums are for delicate tissue and are damaged by heavy tissue.', 'Iris scissors are fine scissors for small delicate work.', 'Potts scissors are fine angled vascular scissors.'],
  'Choose scissors by tissue: heavy (Mayo) or delicate (Metzenbaum).', INS);
q(I, 2, 'After an arteriotomy is started with a #11 blade, which scissors extend the opening in the vessel?',
  ['Potts scissors', 'Curved Mayo scissors', 'Jorgenson scissors', 'Lister bandage scissors'],
  ['Potts scissors have fine, angled blades for extending incisions in vessels.', 'Mayo scissors are far too heavy for vessels.', 'Jorgenson scissors are heavy, curved scissors used in hysterectomy.', 'Lister scissors are for dressings.'],
  'Potts scissors are angled vascular scissors for arteriotomy.', `${F}, peripheral vascular surgery`);
q(I, 2, 'Which scissors are used to cut across the vaginal cuff during an abdominal hysterectomy?',
  ['Jorgenson scissors', 'Iris scissors', 'Potts scissors', 'Stevens tenotomy scissors'],
  ['Jorgenson scissors are heavy, sharply curved scissors suited to the vaginal cuff.', 'Iris scissors are small and delicate.', 'Potts scissors are fine vascular scissors.', 'Tenotomy scissors are fine scissors for delicate work.'],
  'Jorgenson scissors are a gynecologic instrument for heavy, deep cutting.', `${F}, gynecologic surgery`);
q(I, 1, 'Which instrument is a cutting instrument?',
  ['Kerrison rongeur', 'Allis clamp', 'Babcock clamp', 'Richardson retractor'],
  ['A Kerrison rongeur bites away bone in small pieces, so it is a cutting instrument.', 'The Allis grasps tissue.', 'The Babcock grasps tubular structures.', 'The Richardson is a retractor.'],
  'Classify instruments by function: cutting, grasping, clamping, retracting, suturing, suctioning, dilating, measuring.', INS);
q(I, 3, 'During a lumbar laminectomy the surgeon needs to remove small, controlled bites of lamina near the dura. Which instrument is best?',
  ['Kerrison rongeur', 'Liston bone cutter', 'Large osteotome and mallet', 'Bone rasp'],
  ['The Kerrison has a footplate that slides under the bone edge and punches out small bites, protecting the dura.', 'The Liston bone cutter is a heavy cutter for large bones such as ribs or limb bones.', 'An osteotome and mallet are too forceful to use next to the dura.', 'A rasp smooths bone surfaces rather than removing lamina.'],
  'Kerrison rongeurs bite bone in small, controlled pieces near neural structures.', `${F}, neurosurgery – spine`);
q(I, 2, 'Which instrument cleans bone of soft tissue by scraping, such as debris from a bone cavity?',
  ['Curette', 'Osteotome', 'Rongeur', 'Bone hook'],
  ['A curette is a spoon-shaped scraper used to remove tissue from bone or a cavity.', 'An osteotome cuts or shapes bone with a mallet.', 'A rongeur bites off pieces of bone.', 'A bone hook retracts or holds bone.'],
  'Curettes scrape; osteotomes cut; rongeurs bite.', `${F}, orthopedic instrumentation`);
q(I, 2, 'What distinguishes an osteotome from a chisel?',
  ['An osteotome is tapered on both sides; a chisel on one', 'An osteotome is used without a mallet', 'A chisel is curved, but an osteotome is straight', 'An osteotome cuts soft tissue, and a chisel cuts only bone'],
  ['The osteotome is bevelled on both sides to cut through bone, while a chisel is bevelled on one side to shave or shape it.', 'Both are usually driven with a mallet.', 'Both come straight or curved.', 'Both are bone instruments.'],
  'Osteotome: double bevel (cuts through). Chisel: single bevel (shaves).', `${F}, orthopedic instrumentation`);
q(I, 2, 'Which instrument strips periosteum off bone?',
  ['Periosteal elevator (e.g., Freer or Cobb)', 'Kerrison rongeur', 'Bone-holding clamp', 'Hohmann retractor'],
  ['Periosteal elevators lift the periosteum and muscle attachments from bone.', 'The Kerrison bites bone.', 'Bone-holding clamps grip bone fragments.', 'The Hohmann is a retractor placed around bone.'],
  'Periosteal elevators lift periosteum from bone.', `${F}, orthopedic instrumentation`);

// Grasping and holding
q(I, 2, 'Which clamp grasps tubular structures such as the appendix or fallopian tube atraumatically?',
  ['Babcock clamp', 'Allis clamp', 'Kocher clamp', 'Backhaus towel clip'],
  ['The Babcock has rounded, fenestrated jaws without teeth, so it holds tubular structures without crushing them.', 'The Allis has rows of short teeth and is more traumatic.', 'The Kocher has heavy teeth at the tip for tough tissue.', 'The Backhaus has sharp points that penetrate.'],
  'Babcock for delicate tubular structures; Allis for tissue edges that can tolerate light teeth.', INS);
q(I, 2, 'Which clamp has rows of short teeth and is used to grasp tissue edges, such as fascia or breast tissue?',
  ['Allis clamp', 'Babcock clamp', 'Mosquito clamp', 'DeBakey vascular clamp'],
  ['The Allis has multiple short teeth that grip tissue firmly with limited crushing.', 'The Babcock has no teeth.', 'The mosquito is a fine hemostat for small vessels.', 'DeBakey clamps are atraumatic vascular clamps.'],
  'Allis: grasping with short teeth; slightly traumatic.', INS);
q(I, 2, 'Which clamp has teeth at the tip and is used for heavy tissue, such as grasping fascia or the edge of a hernia sac?',
  ['Kocher (Ochsner) clamp', 'Crile hemostat', 'Babcock clamp', 'Mosquito (Halsted) hemostat'],
  ['The Kocher has transverse serrations plus 1×2 teeth at the tip for a secure grip on tough tissue.', 'The Crile is a hemostat without teeth.', 'The Babcock is atraumatic.', 'The mosquito is a fine hemostat.'],
  'Kocher clamps have teeth at the tip; avoid them on delicate tissue.', INS);
q(I, 1, 'Which tissue forceps are atraumatic and used on bowel and blood vessels?',
  ['DeBakey forceps', 'Adson forceps with teeth', 'Ferris Smith forceps', 'Bonney forceps'],
  ['DeBakey forceps have fine longitudinal grooves that hold delicate tissue without piercing it.', 'Toothed Adsons are for skin.', 'Ferris Smith forceps are heavy toothed forceps for fascia.', 'Bonney forceps are heavy toothed forceps.'],
  'DeBakey forceps are the standard atraumatic tissue forceps.', INS);
q(I, 2, 'The surgeon is closing skin with interrupted nylon. Which forceps are usually used to hold the skin edge?',
  ['Adson forceps with teeth', 'Russian forceps', 'DeBakey forceps', 'Bayonet forceps'],
  ['Toothed Adsons grip skin precisely with minimal crushing.', 'Russian forceps have broad, rounded tips for heavy tissue.', 'DeBakeys are for vessels and bowel, and don’t hold skin as well.', 'Bayonet forceps are angled for neuro and nasal surgery.'],
  'Toothed forceps for skin: crushing is reduced by gripping with a small bite.', INS);
q(I, 3, 'Why are bayonet forceps shaped with an offset (bent) handle?',
  ['So the hand stays out of the line of sight in a narrow field', 'So the forceps can be used as a retractor at the same time as grasping', 'So they fit into the instrument tray without bending', 'So they can be used for both hands at once'],
  ['The offset keeps the surgeon’s hand out of view when working through a narrow opening, such as in the nose or skull, or under a microscope.', 'They are not designed to retract.', 'The shape is for visibility, not storage.', 'They are used in one hand.'],
  'Bayonet forceps are used in neuro, ENT and other deep, narrow fields.', `${F}, neurosurgery`);
q(I, 1, 'Which instrument is used to hold a sponge for skin prep or for blunt dissection deep in a wound?',
  ['Sponge forceps (Foerster)', 'Backhaus towel clip', 'Heaney needle holder', 'Doyen non-crushing intestinal clamp'],
  ['Ring (sponge) forceps hold folded gauze to prep skin, sponge deep areas or blunt dissect.', 'Towel clips secure drapes.', 'The Heaney needle holder is for sutures in gyn cases.', 'The Doyen is an intestinal clamp.'],
  'Sponge forceps are used for prepping and as a "sponge stick."', INS);
q(I, 2, 'Which instrument penetrates the drape and tissue to hold drapes or towels in place?',
  ['Backhaus towel clip', 'Non-penetrating towel clip', 'Allis clamp', 'Babcock clamp'],
  ['The Backhaus has sharp, curved points that pierce drapes (and can be used on bone or tissue).', 'Non-penetrating clips have blunt ends that don’t pierce.', 'The Allis grasps tissue.', 'The Babcock grasps tubular structures.'],
  'Penetrating towel clips are contaminated once through a drape.', INS);

// Clamping and occluding
q(I, 3, 'Two curved hemostats look alike. What distinguishes a Crile from a Kelly?',
  ['The Crile has serrations along the whole jaw; the Kelly only on the distal half', 'The Crile has teeth at the tip, but the Kelly does not have any teeth', 'The Kelly is always smaller than the Crile, with finer serrations', 'The Kelly has longitudinal serrations, while the Crile has none'],
  ['Crile jaws are fully serrated with transverse serrations; Kelly jaws are serrated only on the distal half.', 'Neither has teeth at the tip; that is a Kocher.', 'They are about the same size.', 'Both have transverse serrations.'],
  'Crile: full-length serrations. Kelly: serrations on the distal half.', INS);
q(I, 1, 'Which hemostat is used to clamp the smallest superficial bleeding vessels?',
  ['Mosquito (Halsted) hemostat', 'Rochester-Pean clamp', 'Kocher clamp', 'Mixter (right-angle) dissecting clamp'],
  ['Mosquitos have fine, short jaws for very small vessels.', 'The Pean is a large clamp for heavy tissue and pedicles.', 'The Kocher has teeth and is for heavy tissue.', 'The right angle is for dissecting behind and around vessels.'],
  'Hemostat size runs from mosquito (smallest) to Crile/Kelly to Pean (largest).', INS);
q(I, 2, 'The surgeon dissects behind a vessel and wants to pass a tie around it. Which clamp is typically used?',
  ['Mixter right-angle clamp', 'Mosquito hemostat', 'Babcock clamp', 'Allis clamp'],
  ['The right-angle jaws reach behind structures to dissect and pull a tie around a vessel or duct.', 'Mosquitos are too short and straight or slightly curved for this.', 'The Babcock grasps tubular structures; it doesn’t pass ties.', 'The Allis grasps tissue.'],
  'Right-angle clamps dissect behind structures and pass ties around them.', INS);
q(I, 2, 'Which clamp is used on large tissue pedicles, such as the broad ligament during a hysterectomy?',
  ['Heaney clamp', 'Mosquito hemostat', 'Bulldog clamp', 'Babcock clamp'],
  ['The Heaney has heavy jaws with teeth at the tip that hold large tissue pedicles securely.', 'Mosquitos are for tiny vessels.', 'Bulldogs are small clamps for vessels.', 'The Babcock is atraumatic and can’t secure a pedicle.'],
  'Heaney clamps hold heavy gyn pedicles before they are cut and ligated.', `${F}, gynecologic surgery`);
q(I, 2, 'Which clamp partially occludes a large vessel, such as the aorta, so blood can keep flowing past it?',
  ['Satinsky clamp', 'Bulldog clamp', 'Kocher clamp', 'Mosquito hemostat'],
  ['The Satinsky is a side-biting clamp that isolates part of a vessel wall while flow continues.', 'Bulldogs occlude small vessels completely.', 'The Kocher is a heavy toothed clamp, not a vascular clamp.', 'Mosquitos are for small superficial vessels.'],
  'Side-biting (partial-occlusion) vascular clamps allow flow to continue during an anastomosis.', `${F}, cardiovascular surgery`);
q(I, 1, 'Which small, spring-loaded clamp temporarily occludes small vessels, such as in vascular or plastic surgery?',
  ['Bulldog clamp', 'Satinsky clamp', 'Heaney clamp', 'Rochester-Pean clamp'],
  ['Bulldogs are small, spring-loaded, atraumatic clamps for temporary occlusion.', 'The Satinsky is a large side-biting clamp.', 'The Heaney is a heavy gyn clamp.', 'The Pean is a heavy hemostat.'],
  'Bulldog clamps temporarily occlude small vessels.', `${F}, peripheral vascular surgery`);
q(I, 2, 'Which clamp is used to occlude bowel without crushing it, before an anastomosis?',
  ['Doyen intestinal clamp', 'Kocher clamp', 'Payr pylorus crushing clamp', 'Allis clamp'],
  ['Doyen clamps have long, flexible jaws with longitudinal serrations that occlude bowel without crushing.', 'The Kocher crushes and has teeth.', 'The Payr is a crushing clamp used on the part being removed.', 'The Allis grasps but doesn’t occlude the bowel.'],
  'Non-crushing intestinal clamps protect the bowel that stays; crushing clamps go on the part being removed.', `${F}, gastrointestinal surgery`);
q(I, 3, 'During a bowel resection, the surgeon places a non-crushing clamp on each side to stay and a crushing clamp on the segment being removed. Why?',
  ['Crushing would damage the bowel that will be joined back together', 'Crushing clamps cost less, so they are used on the removed part', 'Non-crushing clamps are better at stopping spillage of bowel contents', 'Crushing clamps are only allowed on tissue sent to pathology'],
  ['Tissue that will be anastomosed must stay healthy, so it is held atraumatically; the specimen side can be crushed to prevent spillage.', 'Cost isn’t the reason.', 'Crushing clamps actually give a tighter seal against spillage; that is why they go on the specimen.', 'The rule is about protecting tissue that stays, not pathology.'],
  'Protect the bowel that stays; crush only what is being removed.', `${F}, gastrointestinal surgery`);

// Suturing
q(I, 1, 'Which needle holder is most commonly used for general surgery?',
  ['Mayo-Hegar', 'Castroviejo', 'Webster', 'Heaney'],
  ['The Mayo-Hegar is the standard general-purpose needle holder.', 'The Castroviejo is a spring-handled micro needle holder.', 'The Webster is a small needle holder for fine sutures in plastics.', 'The Heaney is curved for gyn pedicles.'],
  'Mayo-Hegar: general needle holder. Castroviejo: microsurgery. Webster: small, fine sutures.', INS);
q(I, 2, 'Which needle holder is used with very fine suture under a microscope?',
  ['Castroviejo needle holder', 'Mayo-Hegar needle holder', 'Heaney needle holder', 'Crile-Wood needle holder'],
  ['The Castroviejo has a spring handle and fine jaws for micro sutures such as 8-0 to 10-0.', 'The Mayo-Hegar is too large for micro sutures.', 'The Heaney is for heavy gyn sutures.', 'The Crile-Wood is for medium-to-fine sutures in general use.'],
  'Micro needle holders (Castroviejo) are spring-handled.', `${F}, ophthalmic surgery`);
q(I, 2, 'What does a gold-coloured handle on a needle holder or scissors usually indicate?',
  ['Tungsten carbide inserts in the jaws or blades', 'The instrument is made of solid gold', 'The instrument is for single use only', 'The instrument can’t be steam sterilized safely'],
  ['Gold handles mark tungsten carbide inserts, which last longer and grip better.', 'The colour is a coding, not the metal.', 'Gold-handled instruments are reusable.', 'They are steam sterilized like other stainless steel.'],
  'Gold handles = tungsten carbide inserts; black handles often = "supercut" scissors.', INS);
q(I, 3, 'The surgeon needs to place a suture in a deep pelvic pedicle where a straight needle holder can’t reach the right angle. Which needle holder may be preferred?',
  ['Heaney needle holder', 'Webster needle holder', 'Castroviejo needle holder', 'Halsey needle holder'],
  ['The Heaney has curved jaws that help place sutures deep in the pelvis.', 'The Webster is a short, fine needle holder.', 'The Castroviejo is a micro needle holder.', 'The Halsey is a small, fine needle holder.'],
  'Heaney needle holders have curved jaws for deep pelvic work.', `${F}, gynecologic surgery`);

// Suction
q(I, 1, 'Which suction tip is used to clear the mouth and throat?',
  ['Yankauer', 'Frazier', 'Poole', 'Baron'],
  ['The Yankauer has a large rigid tip suited to the mouth and pharynx, and for superficial wounds.', 'The Frazier is a fine tip for neuro and ENT.', 'The Poole is for large volumes in the abdomen.', 'The Baron is a fine tip for ear surgery.'],
  'Yankauer: oral and superficial. Poole: abdomen. Frazier: fine work.', INS);
q(I, 2, 'Which suction tip is designed to remove large amounts of fluid from the abdomen?',
  ['Poole suction', 'Frazier suction', 'Baron suction', 'Yankauer, with its outer sheath removed'],
  ['The Poole has an outer sheath with many holes so that bowel or omentum doesn’t block the suction.', 'The Frazier is fine and gets blocked by large volumes.', 'The Baron is a very fine tip.', 'The Yankauer has no sheath; the Poole sheath is what protects tissue.'],
  'Poole suction: multi-holed sheath for abdominal fluid.', INS);
q(I, 2, 'Why does a Frazier suction tip have a thumb port (hole) near the handle?',
  ['The surgeon covers it to control the suction strength', 'It lets air escape so that the tubing doesn’t collapse', 'It is where the stylet attaches during use', 'It allows irrigation to flow through the tip'],
  ['Covering the port increases suction at the tip; uncovering it reduces suction near delicate tissue such as the brain or dura.', 'Collapse isn’t the purpose.', 'The stylet goes down the shaft to clear clots, not into the port.', 'The Frazier doesn’t irrigate.'],
  'Frazier tips have a thumb port to vary suction and a stylet to clear blockages.', `${F}, neurosurgery`);

// Retracting / exposing (instrument identification only; retractor care is I.B.11)
q(I, 1, 'Which handheld retractor is used for superficial layers such as skin and subcutaneous tissue?',
  ['Senn retractor', 'Deaver retractor', 'Balfour retractor', 'Harrington retractor'],
  ['The Senn is a small double-ended retractor (one end rake, one end blade) for superficial tissue.', 'The Deaver is a large curved retractor for deep abdominal work.', 'The Balfour is a self-retaining abdominal retractor.', 'The Harrington is a large deep retractor.'],
  'Small superficial retractors: Senn, Army-Navy, skin hooks.', INS);
q(I, 2, 'Which large curved handheld retractor is used in deep abdominal cases, such as to retract the liver?',
  ['Deaver retractor', 'Senn retractor', 'Weitlaner retractor', 'Army-Navy retractor'],
  ['The Deaver has a deep curved blade that holds back organs in the abdomen or chest.', 'The Senn is small and superficial.', 'The Weitlaner is a small self-retaining retractor.', 'The Army-Navy is for superficial layers.'],
  'Deaver and Harrington retractors give deep abdominal exposure.', INS);
q(I, 2, 'Which retractor is self-retaining?',
  ['Weitlaner retractor', 'Senn retractor', 'Army-Navy retractor', 'Richardson retractor'],
  ['The Weitlaner has a ratchet that holds its toothed blades apart without a person holding it.', 'The Senn is handheld.', 'The Army-Navy is handheld.', 'The Richardson is handheld.'],
  'Self-retaining retractors (Weitlaner, Gelpi, Balfour, Bookwalter) free the assistant’s hands.', INS);
q(I, 2, 'Which instrument is used to spread the ribs during a thoracotomy?',
  ['Finochietto rib spreader', 'Bailey rib approximator (contractor)', 'Doyen rib raspatory', 'Bethune rib shears'],
  ['The Finochietto is a self-retaining spreader that opens the rib space.', 'The Bailey brings the ribs together at closure.', 'The Doyen strips periosteum from the rib.', 'Rib shears cut the rib.'],
  'Thoracotomy: Finochietto spreads, Bailey approximates, Doyen strips, Bethune cuts.', `${F}, thoracic surgery`);
q(I, 3, 'At the end of a thoracotomy, the surgeon wants to bring the ribs together to place pericostal sutures. Which instrument is needed?',
  ['Bailey rib approximator', 'Finochietto rib spreader', 'Duval lung clamp', 'Alexander periosteal elevator'],
  ['The Bailey approximator draws the ribs together so the closure sutures can be tied.', 'The Finochietto spreads ribs; it is removed before closure.', 'The Duval grasps lung tissue.', 'The Alexander elevator strips periosteum.'],
  'Rib approximators help close the chest wall.', `${F}, thoracic surgery`);

// Dilating, probing, measuring
q(I, 1, 'Which instruments are used to dilate the cervix?',
  ['Hegar dilators', 'Bakes dilators', 'Van Buren sounds', 'Lacrimal probes'],
  ['Hegar (and Pratt) dilators gradually open the cervical canal.', 'Bakes dilators dilate the common bile duct.', 'Van Buren sounds dilate the male urethra.', 'Lacrimal probes dilate the tear ducts.'],
  'Dilators are specialty-specific: Hegar cervix, Bakes bile duct, Van Buren urethra.', `${F}, gynecologic surgery`);
q(I, 2, 'During a common bile duct exploration, which instruments dilate the duct?',
  ['Bakes dilators', 'Hegar dilators', 'Van Buren sounds', 'Pratt dilators'],
  ['Bakes dilators are malleable, olive-tipped dilators for the bile duct.', 'Hegars are cervical dilators.', 'Van Burens are urethral sounds.', 'Pratts are cervical dilators.'],
  'Bakes dilators are for the common bile duct.', `${F}, biliary surgery`);
q(I, 2, 'Which instrument is used to measure the depth of the uterine cavity before a D&C?',
  ['Uterine sound', 'Hegar dilator', 'Sims speculum', 'Single-tooth tenaculum'],
  ['The uterine sound is a graduated probe that measures uterine depth and direction.', 'A Hegar dilates the cervix.', 'A Sims speculum retracts the vaginal wall.', 'The tenaculum grasps the cervix.'],
  'Measure with the sound, then dilate, then curette.', `${F}, gynecologic surgery`);
q(I, 1, 'Which instrument grasps the cervix to steady it during a D&C?',
  ['Single-tooth tenaculum', 'Babcock clamp', 'Bakes dilator', 'Uterine sound'],
  ['The single-tooth tenaculum grasps the anterior lip of the cervix to hold and pull it.', 'The Babcock is for tubular structures.', 'Bakes dilators are for the bile duct.', 'The sound measures the uterus.'],
  'The single-tooth tenaculum grasps and steadies the cervix for sounding, dilation and curettage.', `${F}, gynecologic surgery`);
q(I, 2, 'Which instrument is used to probe a fistula tract to find its course?',
  ['A malleable probe with a grooved director', 'A Bakes dilator', 'A Kerrison rongeur', 'A Poole suction tip'],
  ['A malleable probe follows the fistula tract; a grooved director guides the knife when the tract is opened.', 'Bakes dilators are for the bile duct.', 'The Kerrison bites bone.', 'The Poole is a suction tip.'],
  'Probes and grooved directors are used in fistula surgery.', `${F}, colorectal surgery`);

// Laparoscopic and specialty
q(I, 2, 'What is the Veress needle used for?',
  ['Insufflating the abdomen with CO₂ before trocar placement', 'Aspirating fluid from a cyst during laparoscopy', 'Injecting local anesthetic at port sites', 'Closing the fascia at port sites'],
  ['The Veress is a spring-loaded needle with a blunt inner stylet that pops out to protect bowel once the peritoneum is entered; CO₂ flows through it.', 'Cyst aspiration uses an aspiration needle.', 'Local is injected with a hypodermic needle.', 'Port fascia is closed with suture and a port-closure device.'],
  'The Veress needle creates the pneumoperitoneum in closed entry.', `${F}, minimally invasive surgery`);
q(I, 2, 'What is the advantage of the Hasson (open) technique over closed Veress entry?',
  ['The peritoneum is entered under direct vision', 'It needs no fascial sutures at the end', 'It is faster in very thin patients', 'It needs no insufflation at all'],
  ['In open entry, the surgeon cuts down to the peritoneum and places a blunt trocar under direct vision, reducing blind-entry injury.', 'Hasson entry usually uses fascial stay sutures.', 'Speed isn’t its main advantage.', 'CO₂ is still insufflated through the Hasson cannula.'],
  'Hasson open entry avoids blind needle and trocar insertion.', `${F}, minimally invasive surgery`);
q(I, 3, 'During a laparoscopic cholecystectomy, the surgeon wants to dissect Calot’s triangle with a fine curved grasper. Which instrument fits?',
  ['Maryland dissector', 'Atraumatic bowel grasper', 'Claw (toothed) grasper', 'Fan retractor'],
  ['The Maryland has fine curved jaws for dissecting around the cystic duct and artery.', 'Bowel graspers are broad and for holding bowel.', 'A claw grasper is toothed and used to extract the gallbladder.', 'A fan retractor holds back organs.'],
  'Maryland dissectors are the fine dissecting instruments of laparoscopy.', `${F}, laparoscopic cholecystectomy`);
q(I, 3, 'In a craniotomy, which instrument is used to elevate and protect the dura while bone is being removed?',
  ['Penfield dissector', 'Kocher clamp', 'Bone hook', 'Hohmann bone retractor'],
  ['Penfield dissectors (#1–#5) are used to separate dura from bone and dissect delicate tissue.', 'Kocher clamps are heavy toothed clamps.', 'Bone hooks hold bone.', 'Hohmanns are orthopedic bone retractors.'],
  'Penfield dissectors are standard neurosurgical dissectors.', `${F}, neurosurgery`);
q(I, 2, 'Which instrument is passed with a wire saw to cut through the skull between burr holes?',
  ['Gigli saw with handles', 'Liston bone cutter', 'Kerrison rongeur', 'Oscillating sagittal saw'],
  ['A Gigli wire saw is passed between burr holes (using a guide) and drawn back and forth to cut bone.', 'The Liston cuts heavy bone with a scissor action.', 'The Kerrison bites small pieces.', 'An oscillating saw is a power saw, not a wire saw.'],
  'Gigli saws cut between burr holes; craniotomes are the powered alternative.', `${F}, neurosurgery`);
q(I, 2, 'Which instrument holds bone fragments together during open reduction and internal fixation?',
  ['Bone-holding (reduction) clamp, e.g., Lowman', 'Rochester-Pean hemostat', 'Allis clamp', 'Doyen intestinal clamp'],
  ['Reduction clamps grip bone fragments in position while plates or screws are placed.', 'Hemostats aren’t strong enough for bone.', 'The Allis grasps soft tissue.', 'The Doyen is for bowel.'],
  'Bone-holding clamps maintain reduction during fixation.', `${F}, orthopedic surgery`);
q(I, 3, 'Which instrument is a measuring instrument used in orthopedic fixation to choose screw length?',
  ['Depth gauge', 'Bone tamp', 'Countersink', 'Tap'],
  ['The depth gauge measures the drilled hole so that a screw of the correct length is chosen.', 'A tamp pushes graft or bone into place.', 'A countersink shapes the hole for the screw head.', 'A tap cuts threads in the bone.'],
  'Screw sequence: drill → measure (depth gauge) → tap → insert screw.', `${F}, orthopedic surgery`);
q(I, 2, 'Which instrument is used to grasp lung tissue during a lobectomy?',
  ['Duval lung clamp', 'Kocher clamp', 'Backhaus towel clip', 'Heaney clamp'],
  ['The Duval has triangular, atraumatic jaws for holding lung tissue.', 'The Kocher has teeth that would tear lung.', 'Towel clips pierce tissue.', 'Heaney clamps are for gyn pedicles.'],
  'Duval lung clamps have triangular jaws that hold lung tissue without tearing it.', `${F}, thoracic surgery`);
q(I, 3, 'The scrub is asked for a "Randall." In which procedure is this instrument used?',
  ['Removing stones from the kidney', 'Grasping the cervix during a D&C', 'Spreading ribs during a thoracotomy', 'Retracting the brain during a craniotomy'],
  ['Randall stone forceps have curved, fenestrated jaws for grasping renal stones during open stone surgery.', 'The cervix is held with a tenaculum.', 'Ribs are spread with a Finochietto.', 'Brain retraction uses malleable brain retractors.'],
  'Randall forceps are genitourinary stone forceps.', `${F}, genitourinary surgery`);
q(I, 2, 'During a hip procedure, the surgeon wants a retractor with a narrow, pointed tip that levers around the bone to expose it. Which retractor fits?',
  ['Hohmann retractor', 'Senn retractor', 'Deaver retractor', 'Weitlaner retractor'],
  ['The Hohmann has a narrow blade with a pointed tip that is hooked around bone and used as a lever for exposure.', 'The Senn is a small retractor for superficial tissue.', 'The Deaver is a broad curved retractor for the abdomen.', 'The Weitlaner is a small self-retaining retractor for soft tissue.'],
  'Hohmann retractors lever around bone; they are standard in hip and knee surgery.', `${F}, orthopedic surgery`);

write('intraop-b4');
