// Run from repo root: node scripts/authoring/intraop-b3.mjs content-batches
// Intraop batch 3: I.B.14 sutures/needles/staplers (34 new), I.B.15 prepare/pass/cut suture (12), I.B.16 assist with staplers (10).
import { author } from './lib.mjs';
const OUT = process.argv[2];
const { q, write } = author('intraop', { outDir: OUT, stateFile: 'content-batches/intraop-state.json', initialKeys: [33, 32, 33, 32] });
const F = 'Fuller – Surgical Technology';
const SUT = `${F}, sutures and needles`;
const STA = `${F}, surgical staplers`;

// ───────── I.B.14 Identify sutures, needles and stapling devices (34)
const S = 'I.B.14';
q(S, 1, 'Which suture size is the smallest in diameter?',
  ['6-0', '2-0', '0', '#2'],
  ['In the USP system, the more zeros, the finer the suture; 6-0 is the smallest here.', '2-0 has fewer zeros, so it is larger than 6-0.', 'Size 0 is larger than any of the "-0" sizes with more zeros.', '#2 is a heavy suture, larger than 0.'],
  'USP sizing: sizes with more zeros are finer; whole numbers above 0 get larger as the number rises.', SUT);
q(S, 1, 'Which suture is absorbable?',
  ['Polyglactin 910 (Vicryl)', 'Polypropylene (Prolene)', 'Nylon monofilament (Ethilon)', 'Silk'],
  ['Polyglactin 910 is a synthetic braided absorbable suture, absorbed by hydrolysis in about 2 months.', 'Polypropylene is nonabsorbable and stays permanently.', 'Nylon is nonabsorbable (it degrades only very slowly).', 'Silk is classed as nonabsorbable.'],
  'Common absorbables: gut, Vicryl, Monocryl, PDS. Common nonabsorbables: silk, nylon, Prolene, polyester, steel.', SUT);
q(S, 2, 'How is surgical gut absorbed by the body?',
  ['By enzymatic digestion, which causes more tissue reaction', 'By hydrolysis, which causes very little tissue reaction', 'By encapsulation, after which it stays in place for life', 'By being dissolved in the bloodstream and excreted unchanged'],
  ['Gut is collagen from animal intestine; enzymes break it down, which provokes more inflammation than synthetic sutures.', 'Hydrolysis is how synthetic absorbables (Vicryl, PDS, Monocryl) break down, with less reaction.', 'Encapsulation describes nonabsorbable sutures.', 'Gut is broken down locally, not excreted unchanged.'],
  'Natural absorbables (gut) are digested by enzymes; synthetic absorbables are hydrolyzed.', SUT);
q(S, 2, 'Which needle point is best for suturing bowel?',
  ['Taper (round-body) needle', 'Reverse cutting needle', 'Conventional cutting needle', 'Spatula needle used for the eye'],
  ['A taper needle spreads tissue without cutting it, so it leaves the smallest hole in soft, easily penetrated tissue such as bowel or vessels.', 'Reverse cutting needles are for tough tissue such as skin.', 'Cutting needles slice tissue and can leave larger holes that leak.', 'Spatula needles are for splitting the layers of the eye.'],
  'Taper points for soft tissue (bowel, vessels, peritoneum); cutting points for tough tissue (skin, tendon).', SUT);
q(S, 2, 'Why is a reverse cutting needle preferred for skin closure?',
  ['Its cutting edge is on the outer curve, so the suture is less likely to tear out', 'Its point is rounded, so it gently pushes the skin apart without cutting it at all', 'Its cutting edge is on the inner curve, which aims the cut toward the wound', 'It has no edge at all, which makes it safer for the scrub to handle'],
  ['The third cutting edge on the outer (convex) curve leaves the needle track away from the wound edge, so the suture is less likely to cut through.', 'That describes a taper needle.', 'That describes a conventional cutting needle, which cuts toward the wound edge.', 'That describes a blunt needle.'],
  'Reverse cutting needle: cutting edge on the outer curve, which reduces cut-out in tough tissue such as skin.', SUT);
q(S, 2, 'Which needle point is used to suture friable tissue such as liver, to avoid cutting it?',
  ['Blunt point', 'Conventional cutting', 'Reverse cutting', 'Tapercut (taper with a cutting tip)'],
  ['Blunt needles separate rather than cut friable tissue such as liver and kidney, and they also reduce glove punctures.', 'A cutting needle would slice through friable tissue.', 'Reverse cutting needles are for skin and other tough tissue.', 'Tapercut needles are for dense tissue such as tendon or calcified vessels.'],
  'Blunt needles dissect through friable tissue, and are also used for fascia to reduce needlesticks.', SUT);
q(S, 1, 'What is a swaged needle?',
  ['A needle permanently attached to the suture strand', 'A needle with an eye that is threaded before each use', 'A needle with a split eye that suture is pressed into', 'A needle that is bent by the surgeon before use'],
  ['Swaged (atraumatic) needles are joined to the suture at the factory, so a single strand passes through tissue and the hole is small.', 'That is a closed-eye needle.', 'That is a French-eye (spring-eye) needle.', 'Needles are not bent before use; bending weakens them.'],
  'Swaged needles cause less tissue trauma than eyed needles because no double strand is pulled through.', SUT);
q(S, 2, 'Which suture is commonly used for vascular anastomoses because it is smooth and very inert?',
  ['Polypropylene (Prolene)', 'Silk, in large sizes', 'Chromic gut', 'Polyglactin 910 (Vicryl)'],
  ['Polypropylene is a nonabsorbable monofilament that is inert and slides through vessel walls easily, so it is the standard vascular suture.', 'Silk is braided and reactive and loses strength over time.', 'Gut is absorbable and reactive, unsuitable for permanent vessel repairs.', 'Vicryl is absorbable, so it would not hold a permanent anastomosis.'],
  'Vascular anastomoses: fine polypropylene (e.g., 5-0 to 7-0) on taper needles.', SUT);
q(S, 2, 'Why is a monofilament suture preferred over a braided one in a contaminated wound?',
  ['Braided suture can harbor bacteria in its spaces', 'Monofilament absorbs more fluid, which helps drainage', 'Braided suture dissolves too quickly in pus', 'Monofilament has more drag, which holds tissue better'],
  ['Braided strands have spaces where bacteria can hide and wick along the strand (capillarity). Monofilament has no interstices.', 'Monofilaments are less absorbent (less capillarity), not more.', 'Braided sutures are not dissolved by pus.', 'Monofilament has less drag through tissue, not more.'],
  'Monofilament: less capillarity and less infection risk, but more memory and needs extra throws.', SUT);
q(S, 2, 'What is the main disadvantage of monofilament nylon compared with silk?',
  ['It has memory, so knots need more throws to stay secure', 'It is absorbed in about ten days, before healing finishes', 'It causes much more tissue reaction than silk does', 'It wicks fluid and bacteria along the length of the strand'],
  ['Nylon "remembers" its packaged coil, so knots slip more easily; extra throws are tied. Silk handles and knots very well.', 'Nylon is nonabsorbable.', 'Nylon causes less reaction than silk.', 'Wicking is a feature of braided sutures such as silk.'],
  'Monofilaments have memory and poorer knot security; braided sutures handle well but wick bacteria.', SUT);
q(S, 1, 'Which suture is made of a natural material?',
  ['Silk', 'Polyester (Ethibond)', 'Polydioxanone (PDS)', 'Poliglecaprone 25 (Monocryl)'],
  ['Silk is spun by the silkworm and is a natural protein fiber.', 'Polyester is synthetic.', 'PDS is synthetic.', 'Monocryl is synthetic.'],
  'Natural sutures: gut (collagen), silk. Most others are synthetic polymers.', SUT);
q(S, 2, 'The surgeon is closing a midline sternotomy in an adult cardiac case. What is usually used?',
  ['Stainless steel wire', 'Chromic gut', '4-0 polyglactin 910 (Vicryl)', 'Plain gut'],
  ['Stainless steel wire gives the strength and permanence needed to hold the sternum together while the bone heals.', 'Gut is weak and absorbs quickly.', '4-0 Vicryl is far too fine and absorbable for sternal closure.', 'Plain gut is weak and absorbs within days.'],
  'Sternal closure uses heavy stainless steel wire (or bands) for strength.', `${F}, cardiac surgery`);
q(S, 2, 'Which suture keeps its strength the longest among absorbable sutures?',
  ['Polydioxanone (PDS)', 'Plain gut', 'Chromic gut', 'Poliglecaprone 25 (Monocryl)'],
  ['PDS keeps tensile strength for about 6 weeks or more and is absorbed over about 6 months, so it suits slow-healing tissue such as fascia.', 'Plain gut loses strength in about a week.', 'Chromic gut lasts only a little longer than plain gut.', 'Monocryl loses most of its strength within 2–3 weeks.'],
  'PDS is a long-lasting absorbable monofilament, common for fascia closure.', SUT);
q(S, 2, 'Which suture is commonly chosen for a subcuticular skin closure that won’t need removal?',
  ['4-0 poliglecaprone 25 (Monocryl)', '2-0 silk on a cutting needle', '0 polypropylene on a taper needle', 'Stainless steel staples'],
  ['A fine absorbable monofilament placed in the dermis leaves no stitches to remove and gives a good cosmetic result.', 'Silk is nonabsorbable and would need removal; it is too heavy for this.', 'Heavy polypropylene on a taper is not a subcuticular choice.', 'Staples sit on the skin surface and must be removed.'],
  'Subcuticular closure: fine absorbable monofilament (e.g., 4-0 Monocryl) on a cutting needle.', SUT);
q(S, 2, 'What are retention sutures used for?',
  ['Extra support for wounds at high risk of dehiscence', 'Holding a drain in place at the skin exit site', 'Closing the subcutaneous layer to remove dead space', 'Marking the orientation of a specimen'],
  ['Heavy nonabsorbable retention sutures pass through all layers and are tied over bolsters or bridges to support wounds in high-risk patients (obesity, malnutrition, infection, steroids).', 'That is a drain suture, usually fine nylon or silk.', 'Subcutaneous closure uses fine absorbable suture.', 'Specimens are marked with tags or short sutures, not retention sutures.'],
  'Retention sutures relieve tension on the primary closure in patients at risk of dehiscence.', SUT);
q(S, 1, 'Which instrument is used to remove skin staples?',
  ['A staple remover', 'A needle holder', 'A towel clip', 'A Kocher clamp'],
  ['A staple remover bends the staple in the middle so the legs lift out of the skin.', 'Needle holders are for driving needles.', 'Towel clips secure drapes.', 'A Kocher is a toothed clamp for tough tissue.'],
  'Skin staples are removed with a dedicated staple remover.', STA);
q(S, 2, 'Which stapler places two staggered rows of staples and does NOT cut tissue?',
  ['TA (linear) stapler', 'GIA (linear cutting) stapler', 'EEA (circular) stapler', 'Skin stapler'],
  ['The TA (thoracoabdominal) stapler places linear rows of staples to close tissue, but has no knife; the surgeon cuts along it with a scalpel.', 'The GIA fires rows of staples and cuts between them.', 'The EEA makes a circular anastomosis and cuts out a ring of tissue.', 'Skin staplers place single staples on the skin.'],
  'TA = staple only; GIA = staple and cut; EEA = circular anastomosis.', STA);
q(S, 2, 'Which stapler is used to create an end-to-end colorectal anastomosis after a low anterior resection?',
  ['Circular (EEA) stapler', 'TA linear stapler', 'Skin stapler', 'Ligating clip applier (large)'],
  ['The circular stapler joins two tubular ends; its anvil sits in the proximal bowel and the instrument passes through the rectum.', 'TA staplers close tissue in a straight line; they don’t create a circular join.', 'Skin staplers are for skin.', 'Clip appliers ligate vessels; they don’t create anastomoses.'],
  'Circular (EEA) staplers create end-to-end or end-to-side anastomoses of tubular organs.', STA);
q(S, 2, 'Why are surgical staples formed into a "B" shape when fired?',
  ['Blood can still flow through the staple line to the tissue edges', 'It makes the staples easier to remove after healing', 'It lets the staples dissolve evenly in the tissue', 'It gives the staple line a neater look on imaging'],
  ['The B shape compresses tissue without cutting off its blood supply, so the edges heal.', 'Internal staples are not removed.', 'Most internal staples are titanium and don’t dissolve.', 'Appearance on imaging isn’t the reason.'],
  'B-shaped staples allow blood flow to the tissue edges while sealing them.', STA);
q(S, 3, 'The surgeon is about to fire an endoscopic linear cutting stapler across thick stomach tissue. Which reload is most appropriate?',
  ['One with taller (thick-tissue) staples', 'One with the shortest (vascular) staples', 'Any reload, since staple height doesn’t matter', 'A skin stapler cartridge loaded into the device'],
  ['Staple height is matched to tissue thickness. Thick tissue such as stomach needs taller staples so they close properly.', 'Short vascular staples won’t close fully across thick tissue.', 'Wrong height leads to leaks or bleeding.', 'Skin staple cartridges don’t fit or work in internal staplers.'],
  'Choose staple height by tissue thickness: short for vessels, medium for bowel, tall for thick tissue.', STA);
q(S, 1, 'Which needle shape is used most often in general surgery?',
  ['Curved (e.g., 1/2 or 3/8 circle)', 'Straight (Keith)', 'J-shaped only', 'Ski (compound curve) needles only'],
  ['Curved needles are driven with a needle holder and suit most tissue; 1/2 and 3/8 circle are the most common.', 'Straight needles are used by hand for a few tasks, such as skin or securing drains.', 'J-shaped needles have limited uses (e.g., port closure).', 'Compound curves are for special uses such as eye surgery.'],
  'Most needles are curved; straight needles are handled by hand without a needle holder.', SUT);
q(S, 2, 'Why does silk lose favor for permanent internal use?',
  ['It slowly loses strength and causes tissue reaction', 'It is absorbed completely within about two weeks', 'It is too stiff to tie secure knots in deep, narrow wounds', 'It is only available in very large diameters'],
  ['Silk is classed as nonabsorbable but loses much of its strength over time and is more reactive than synthetics.', 'Silk is not absorbed within two weeks.', 'Silk handles and ties exceptionally well.', 'Silk comes in a wide range of sizes, from very fine to heavy.'],
  'Silk handles beautifully but degrades slowly and is reactive.', SUT);
q(S, 2, 'A ligating clip applier is loaded for a laparoscopic cholecystectomy. What is it used for?',
  ['Closing the cystic duct and artery before they are divided', 'Grasping the gallbladder fundus to retract it upward', 'Closing the umbilical fascia at the end of the case', 'Holding the specimen retrieval bag open inside the abdominal cavity'],
  ['Clips ligate the cystic duct and artery (usually two on the side that stays in the patient and one on the specimen side) before they are cut.', 'Retraction uses a grasper.', 'Fascia is closed with suture.', 'Specimen bags open on their own or with a grasper.'],
  'Ligating clips are a mechanical method of closing ducts and vessels.', `${F}, laparoscopic cholecystectomy`);
q(S, 3, 'A patient is likely to need an MRI after surgery. Which ligating clip material is most compatible?',
  ['Titanium or absorbable polymer clips', 'Steel clips, since they are stronger', 'Any clip, since clips never affect MRI', 'Silver clips, since they show best on MRI'],
  ['Titanium and polymer clips are generally MRI-conditional or MRI-safe and cause less artifact.', 'Steel can be ferromagnetic and is less suitable.', 'Some materials do affect MRI safety and image quality.', 'Silver is not a standard ligating clip material, and image quality is not the safety question.'],
  'Titanium and polymer clips are preferred where later MRI is likely.', `${F}, ligating clips`);
q(S, 1, 'Which suture is commonly used to close the skin with interrupted stitches that will be removed later?',
  ['Nylon (Ethilon)', 'Plain gut', 'Polydioxanone (PDS)', 'Chromic gut'],
  ['Nylon is a strong, nonabsorbable, low-reactivity monofilament, standard for removable skin sutures.', 'Plain gut is absorbable and isn’t usually used for removable skin sutures.', 'PDS is absorbable and used for fascia or deep tissue.', 'Chromic gut is absorbable and mostly for mucosa.'],
  'Removable skin sutures are usually nylon or polypropylene.', SUT);
q(S, 2, 'What does "suture memory" mean?',
  ['A tendency to return to its packaged shape', 'The length of time a suture keeps its full strength', 'The size printed on the suture packet', 'The suture’s ability to absorb fluid'],
  ['Memory is the tendency of a strand to spring back to its coiled shape, making handling and knot security harder.', 'That is tensile-strength retention.', 'That is the size.', 'That is capillarity or fluid absorption.'],
  'High-memory sutures (nylon, polypropylene) need gentle straightening and extra knot throws.', SUT);
q(S, 2, 'Which suture is often used for tendon repair in hand surgery?',
  ['A strong nonabsorbable braided polyester', 'Plain gut, which absorbs within one week', '6-0 chromic gut on a taper needle', 'Fine poliglecaprone 25 (Monocryl) only'],
  ['Tendons heal slowly and are under tension, so strong nonabsorbable suture (polyester or polypropylene) is used.', 'Plain gut loses strength far too fast.', 'Chromic gut is weak and absorbs too quickly.', 'Monocryl loses most of its strength in 2–3 weeks.'],
  'Slow-healing, high-tension tissue needs strong, long-lasting suture.', `${F}, hand surgery`);
q(S, 2, 'Which suture characteristic describes how readily a strand absorbs and transfers fluid along its length?',
  ['Capillarity', 'Memory', 'Elasticity', 'Tensile strength'],
  ['Capillarity is the wicking of fluid (and bacteria) along a strand; braided sutures have more of it.', 'Memory is the tendency to return to the packaged shape.', 'Elasticity is the ability to stretch and recover.', 'Tensile strength is the force needed to break the suture.'],
  'High capillarity (braided sutures) can carry bacteria into the wound.', SUT);
q(S, 3, 'An abdominal wound is being closed in a malnourished patient on long-term steroids. Which fascia closure is most suitable?',
  ['A slowly absorbed monofilament, such as #1 PDS', 'Plain gut, since it absorbs quickly', 'Fine 4-0 Monocryl, since it is gentle on fragile tissue', 'Chromic gut, since it is cheap'],
  ['Steroids and malnutrition delay healing, so fascia needs suture that keeps strength for weeks (e.g., #1 PDS or a nonabsorbable), often looped.', 'Fast-absorbing gut loses strength before the fascia heals.', '4-0 is far too fine for fascia.', 'Chromic gut loses strength too early for slow-healing fascia.'],
  'Match suture longevity to the tissue’s healing time; delayed healers need longer-lasting suture.', SUT);
q(S, 1, 'Which suture size is typically chosen for microvascular or nerve repair?',
  ['9-0 or 10-0', '2-0 or 3-0', '0 or #1', '#2 or #5'],
  ['Microsurgery uses extremely fine sutures (9-0 to 11-0) under magnification.', '2-0 and 3-0 are for general soft tissue.', '0 and #1 are for fascia.', '#2 and #5 are heavy sutures, e.g., for orthopedics.'],
  'The finest sutures are used for microsurgery under the microscope.', SUT);
q(S, 2, 'Which needle is designed to split between the layers of the sclera in eye surgery?',
  ['Spatula needle', 'Blunt-point needle', 'Taper needle', 'Keith straight needle'],
  ['Spatula needles are flat on top and bottom with side cutting edges, so they separate the thin layers of the eye.', 'Blunt needles are for friable tissue.', 'Taper needles pierce soft tissue.', 'Keith needles are straight cutting needles for skin.'],
  'Spatula needles are used in ophthalmic surgery.', `${F}, ophthalmic surgery`);
q(S, 2, 'What does a "pop-off" (controlled-release) needle allow?',
  ['The needle to be pulled off the suture with a quick tug', 'The suture to stretch so that the knots tie themselves securely', 'The needle to be reused on a later suture strand', 'The needle to dissolve once it is in the tissue'],
  ['A firm, straight tug detaches the needle from the strand, which speeds placing interrupted sutures.', 'Pop-offs don’t affect suture stretch.', 'Needles are never reused on another strand.', 'Needles don’t dissolve.'],
  'Controlled-release needles come off with a tug, useful for interrupted stitches.', SUT);
q(S, 3, 'A permanent suture with a pledget is needed for a heart valve replacement. Which suture is commonly used?',
  ['Braided polyester (e.g., Ethibond)', 'Plain gut on a taper needle', 'Monocryl on a cutting needle', 'Chromic gut, double-armed with pledgets'],
  ['Braided coated polyester is strong, permanent and holds knots well, so it is standard for valve sutures with pledgets.', 'Plain gut is weak and absorbable.', 'Monocryl absorbs within months.', 'Chromic gut absorbs and is reactive.'],
  'Valve replacement: pledgeted braided polyester sutures.', `${F}, cardiac surgery`);
q(S, 1, 'Which device closes skin quickly by placing metal staples across the incision?',
  ['A skin stapler', 'A TA stapler', 'A purse-string clamp', 'A clip applier'],
  ['Skin staplers place individual staples across the wound edges for fast closure.', 'TA staplers close internal tissue.', 'A purse-string clamp places a purse-string suture.', 'Clip appliers ligate vessels.'],
  'Skin staplers give fast closure; the staples are removed later.', STA);

// ───────── I.B.15 Prepare, pass and cut suture as directed (12)
const P = 'I.B.15';
q(P, 1, 'Where should a curved needle be clamped in the needle holder?',
  ['About one-third of the way from the swaged end', 'Right at the swage, where it is strongest', 'Close to the point, for the best possible control', 'In the exact middle of the needle'],
  ['Clamping about a third of the way back from the swage gives control without damaging the needle or the swage.', 'The swage is the weakest point; clamping there can break or detach the needle.', 'Clamping near the point leaves too little needle to drive and can dull it.', 'The middle is less stable and can bend the needle.'],
  'Clamp the needle in the tip of the jaws, about one-third from the swage.', SUT);
q(P, 1, 'Where on the needle holder jaws should the needle be placed?',
  ['At the very tip of the jaws', 'Deep in the jaws, near the box lock', 'In the middle of the jaws', 'Across the ratchet'],
  ['The tip gives the best grip and control; deeper placement can bend or flatten the needle.', 'Near the box lock the jaws exert high force and can damage the needle.', 'The middle gives less control.', 'The ratchet isn’t part of the jaws.'],
  'Load the needle at the very tip of the needle holder jaws, where grip is best and the needle isn’t bent.', SUT);
q(P, 2, 'The surgeon asks for "a stitch." How should the loaded needle holder be passed?',
  ['Needle point up, so the surgeon can use it without adjusting', 'Needle point down, toward the floor', 'Needle point facing the scrub, for safety', 'Needle held separately from the holder'],
  ['It is passed ready to use: point up and aimed in the direction the surgeon will drive it, with the suture controlled so it doesn’t drag.', 'Point down means the surgeon must turn the instrument.', 'Passing technique shouldn’t point the needle at anyone.', 'The needle is passed loaded, not separately.'],
  'Pass needle holders ready to use, controlling the strand so it doesn’t drag across the field.', `${F}, passing instruments`);
q(P, 2, 'When cutting a surgeon’s knot, how is the suture scissors positioned?',
  ['Slide down to the knot, then turn the blades slightly before cutting', 'Cut straight across at the knot without seeing the blade tips', 'Cut the strands as far away from the knot as possible', 'Cut with the tips closed and pointing at the knot'],
  ['Sliding down to the knot and turning (tilting) the blades leaves a tail of the right length while seeing the tips, so the knot isn’t cut.', 'Cutting blind risks cutting the knot or nearby tissue.', 'Long tails act as foreign bodies; tails are left a set length.', 'The blades must be open to cut.'],
  'Slide, turn and cut: rest on the knot, tilt the blades, and cut with the tips in view.', SUT);
q(P, 2, 'Which scissors should the scrub use to cut suture?',
  ['Straight Mayo scissors', 'Curved Metzenbaum scissors', 'Iris scissors', 'Potts scissors'],
  ['Straight Mayo (suture) scissors are heavy enough to cut suture and are reserved for this.', 'Metzenbaums are delicate dissecting scissors that are dulled by suture.', 'Iris scissors are fine and for delicate tissue.', 'Potts scissors are angled vascular scissors.'],
  'Use straight Mayo scissors for suture; keep tissue scissors sharp for tissue.', `${F}, instruments – scissors`);
q(P, 2, 'Why are suture tails left slightly longer on monofilament nylon than on silk?',
  ['Monofilament knots slip more easily, so a longer tail adds security', 'Monofilament is more expensive, so less is wasted that way', 'Longer tails absorb more quickly and reduce the reaction', 'Silk tails must be cut long so they can be removed later'],
  ['Slippery monofilaments with memory have poorer knot security, so slightly longer tails are left.', 'Cost isn’t the reason.', 'Tails don’t absorb faster when longer.', 'Silk handles well and its tails are cut short.'],
  'Knot security varies by material; monofilaments get longer tails and extra throws.', SUT);
q(P, 2, 'How should a stay (traction) suture be secured after it is placed?',
  ['Tag it with a hemostat, without clamping the strand near the tissue', 'Tie it to the drape with a knot so it can’t move', 'Cut it short so it stays out of the way', 'Leave it loose on the drape, unsecured'],
  ['Stay sutures are tagged with a hemostat on the ends (rubber-shod for monofilament) so they can be used for traction without crushing the strand near tissue.', 'Tying to the drape makes adjustment impossible.', 'Cutting short makes the suture useless for traction.', 'Unsecured sutures slip and are lost.'],
  'Stay sutures are tagged with hemostats so the surgeon can use them for traction.', SUT);
q(P, 3, 'The surgeon wants a polypropylene stay suture held with a clamp. Why should a rubber-shod clamp be used?',
  ['A bare metal clamp can crush and weaken the monofilament', 'Rubber shods stop the suture from sliding through tissue', 'Rubber shods mark the suture as a stay for the count', 'Metal clamps could cause an electrical burn'],
  ['Clamping monofilament with metal jaws can crush it and cause it to break later; rubber shods protect the strand.', 'Shods protect the suture; they don’t stop it moving through tissue.', 'Shods aren’t count markers.', 'Burns aren’t the concern here.'],
  'Never clamp suture you will rely on with bare metal jaws; use rubber shods.', SUT);
q(P, 1, 'How are free ties handed to the surgeon?',
  ['Placed firmly in the surgeon’s open palm', 'Dropped onto the field near the wound', 'Clamped in the tip of a needle holder for control', 'Draped over the surgeon’s wrist'],
  ['Free ties are placed firmly in the palm so the surgeon feels them and can tie at once.', 'Dropping them risks contamination and lost strands.', 'That is a needle holder, not a free tie.', 'Draping ties over the wrist is not standard and risks contamination.'],
  'Free ties are passed into the palm; ties on a pass go on an instrument.', `${F}, passing instruments`);
q(P, 2, 'How should monofilament suture be straightened before use?',
  ['Gently pull the strand straight between the fingers', 'Run it hard through clamped instrument jaws', 'Soak it in warm saline for several minutes', 'Stretch it until it is visibly thinner'],
  ['A gentle pull removes coils from packaging without damaging the strand.', 'Running it through clamped jaws can damage it.', 'Soaking isn’t needed for synthetic monofilaments.', 'Over-stretching weakens the suture.'],
  'Straighten monofilament gently; don’t crush or overstretch it.', SUT);
q(P, 2, 'How long are skin suture tails usually left?',
  ['Long enough to grasp easily when the sutures are removed', 'Flush with the knot, so nothing sticks out of the skin', 'As long as possible, so the patient can see them', 'Exactly the same length as deep-tissue tails'],
  ['Skin suture tails are left a little long (about 1/4 in / 6 mm) so they can be grasped for removal.', 'Cutting flush makes removal hard and risks the knot.', 'Excess length catches on dressings.', 'Buried deep sutures are cut short; skin sutures are left longer.'],
  'Leave skin suture tails long enough for easy removal.', SUT);
q(P, 3, 'The surgeon asks for a continuous closure of the peritoneum and then wants to "follow." What does this mean for the scrub?',
  ['Hold the suture with light tension as the surgeon runs it', 'Cut each stitch right after it is placed', 'Tie a knot after every throw the surgeon places', 'Pass a new suture for each bite'],
  ['"Following" means keeping gentle tension on a running suture so it stays snug, without pulling the tissue.', 'A running suture isn’t cut after each stitch.', 'Knots are tied only at the ends of a running suture.', 'A running closure uses one strand.'],
  'Following a running suture: keep it snug and out of the surgeon’s way.', SUT);

// ───────── I.B.16 Assist with stapling devices (10)
const T = 'I.B.16';
q(T, 2, 'After a circular stapled colorectal anastomosis, what should the scrub do with the two rings of tissue (donuts)?',
  ['Show them to the surgeon to check they are complete, then send them as specimens', 'Discard them, since they are only waste tissue from the stapler', 'Leave them inside the stapler and return it to the central supply', 'Send only one donut, since one is enough for the pathologist'],
  ['Complete donuts show the stapler cut a full ring, which supports an intact anastomosis. They are usually sent to pathology.', 'Donuts are checked and usually sent as specimens.', 'Specimens are removed from the stapler and handled as specimens.', 'Both rings are checked; both are usually sent.'],
  'Check both donuts are complete after a circular stapler fires.', STA);
q(T, 2, 'The scrub is reloading a linear cutting stapler between firings. What must be done?',
  ['Load a new cartridge and check the jaws for leftover staples', 'Reuse the same cartridge, since it still has staples left in it', 'Rinse the stapler in water and fire it empty once to test it', 'Pass the stapler to the surgeon still holding the used cartridge'],
  ['Each firing needs a new cartridge. Checking and wiping the jaws removes stray staples that could jam the next firing.', 'A fired cartridge is empty and can’t be reused.', 'Firing empty is not a test and may damage it.', 'A used cartridge would not staple at all.'],
  'Reload with a fresh cartridge and check the jaws between firings.', STA);
q(T, 3, 'Why should a surgical stapler never be fired across a metal ligating clip?',
  ['The clip can jam the stapler or cause a bad staple line', 'The clip will be absorbed much faster after firing over it', 'The clip will create sparks that ignite the drapes', 'Firing over a clip is fine as long as it is titanium'],
  ['A clip in the jaws prevents proper firing and staple formation, risking a leak or bleeding.', 'Clips are not absorbed faster by being stapled.', 'Sparks are not the issue.', 'Titanium or not, a clip in the jaws prevents a good staple line.'],
  'Check that no clips or other hard objects are in the stapler jaws before firing.', STA);
q(T, 2, 'Before the circular stapler is fired, what does the surgeon place in the proximal bowel?',
  ['The anvil, secured with a purse-string suture', 'A second stapler cartridge to double the rows', 'A sponge to absorb bowel contents during firing', 'The specimen bag, to collect the resected bowel'],
  ['The anvil is tied into the proximal bowel with a purse-string, then joined to the stapler shaft passed through the rectum.', 'The circular stapler uses one cartridge.', 'Sponges aren’t placed in the bowel for this.', 'A specimen bag is unrelated.'],
  'Circular stapling: anvil in the proximal end with a purse-string, stapler through the distal end.', STA);
q(T, 1, 'While the surgeon uses a skin stapler, what does the assistant usually do?',
  ['Evert the skin edges with toothed forceps', 'Hold the stapler handle steady', 'Irrigate the incision after each staple is placed', 'Hold the skin edges inverted'],
  ['Everting the edges with forceps (e.g., Adson with teeth) lines them up for good healing.', 'The surgeon controls the stapler.', 'Irrigation isn’t done with each staple.', 'Inverted skin edges heal poorly.'],
  'Evert the skin edges for stapled skin closure.', STA);
q(T, 2, 'A laparoscopic stapler is needed for the appendix base. What should the scrub confirm before passing it?',
  ['The right cartridge is loaded and the safety is set', 'The stapler is primed by firing it once on the table', 'The jaws are open as wide as they can go', 'The stapler is warmed in saline'],
  ['The scrub checks the correct staple height is loaded and that the device is in its safe (unlocked) state for passing.', 'Firing on the table wastes the cartridge.', 'Jaws are usually closed to pass through a trocar.', 'Staplers aren’t warmed.'],
  'Before passing a stapler: right cartridge, loaded correctly, safety on.', STA);
q(T, 3, 'A firing of a linear cutting stapler looks incomplete, with a gap in the staple line. What should the scrub anticipate?',
  ['A suture to reinforce the line, or another firing', 'Closing the abdomen at once, since staplers rarely fail', 'Discarding the specimen, since it must be wasted', 'Reusing the same cartridge for a second firing'],
  ['An incomplete staple line can leak or bleed; the surgeon may oversew it or fire again with a fresh cartridge.', 'An incomplete line must be dealt with before closing.', 'The specimen isn’t affected.', 'A fired cartridge can’t be reused.'],
  'Inspect every staple line; be ready to oversew or refire.', STA);
q(T, 1, 'What happens to a stapler at the end of the case?',
  ['Single-use devices are discarded per policy', 'They are wiped off and reused for the next patient', 'They are sent home with the patient', 'They are counted as sharps and kept on the field'],
  ['Single-use staplers are discarded according to policy; reusable handles are reprocessed.', 'Single-use devices are not reused.', 'Devices don’t go home with patients.', 'Staplers aren’t kept on the field after the case.'],
  'Follow manufacturer and facility policy for stapler disposal or reprocessing.', STA);
q(T, 2, 'Why must the scrub keep track of the staple cartridges used during a case?',
  ['They are documented as implanted material', 'They must be counted as instruments', 'They must be returned to the manufacturer', 'They must be weighed for blood loss'],
  ['Staples remain in the patient, so the type and number of cartridges are documented in the record.', 'Cartridges are tracked for documentation, not the instrument count.', 'Used cartridges are discarded.', 'Weighing isn’t relevant.'],
  'Staples are implants; document the cartridges used.', STA);
q(T, 2, 'Why are stapled bowel anastomoses often tested with air or fluid after firing?',
  ['To check for leaks in the anastomosis', 'To clean the bowel of staples', 'To cool the staple line', 'To measure the bowel length'],
  ['A leak test (e.g., air insufflation under saline) checks the anastomosis is sealed before closing.', 'The test doesn’t remove staples.', 'Staples aren’t hot.', 'Length isn’t measured this way.'],
  'Leak testing confirms a sealed anastomosis.', STA);

write('intraop-b3');
