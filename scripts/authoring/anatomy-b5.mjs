// Run from repo root: node scripts/authoring/anatomy-b5.mjs content-batches
// Anatomy batch 5: skeletal (III.A.2.n 10, III.A.3.n 3), muscular (III.A.2.g 6, III.A.3.g 3),
// integumentary (III.A.2.e 4, III.A.3.e 3), lymphatic (III.A.2.f 3, III.A.3.f 3).
import { author } from './lib.mjs';
const OUT = process.argv[2];
const { q, write } = author('anatomy', { outDir: OUT, stateFile: 'content-batches/anatomy-state.json' });
const F = 'Fuller – Surgical Technology';
const AP = 'Tortora – Principles of Anatomy and Physiology';
const OR = `${F}, orthopedic surgery – anatomy`;

// ───────── III.A.2.n Skeletal anatomy (10)
let T = 'III.A.2.n';
q(T, 1, 'How many bones are in the adult human skeleton?',
  ['206', '186', '226', '256'],
  ['The adult skeleton has 206 bones once the bones of infancy have fused.', '186 is too few; it leaves out bones of the skeleton.', '226 is too many; an infant has more bones than an adult, but an adult has 206.', '256 is far too many; an adult has 206 bones.'],
  'An adult has 206 bones; infants have more, which fuse with growth.', `${AP}, skeletal system`);
q(T, 1, 'What is the shaft of a long bone called?',
  ['Diaphysis', 'Epiphysis', 'Periosteum', 'Metaphysis'],
  ['The diaphysis is the shaft, containing the medullary cavity.', 'The epiphysis is the end of the bone.', 'The periosteum is the membrane covering the bone.', 'The metaphysis is the flared region between shaft and end.'],
  'Long bone: diaphysis (shaft), epiphyses (ends), metaphysis between them; periosteum covers it.', `${AP}, bone structure`);
q(T, 1, 'How many cervical vertebrae are there?',
  ['7', '5', '12', '9'],
  ['There are 7 cervical vertebrae.', 'There are 5 lumbar vertebrae.', 'There are 12 thoracic vertebrae.', 'There is no group of 9.'],
  'Vertebrae: 7 cervical, 12 thoracic, 5 lumbar, then the sacrum and coccyx.', `${AP}, vertebral column`);
q(T, 2, 'What type of joint is the hip?',
  ['A ball-and-socket synovial joint', 'A hinge synovial joint', 'A pivot synovial joint', 'A fixed fibrous joint (suture type)'],
  ['The femoral head (ball) sits in the acetabulum (socket), allowing movement in many directions.', 'The knee and elbow are hinge joints.', 'The joint between C1 and C2 is a pivot joint.', 'Skull sutures are fixed fibrous joints.'],
  'The hip and shoulder are ball-and-socket joints.', OR);
q(T, 2, 'During a total hip arthroplasty, which part of the pelvis receives the acetabular cup?',
  ['The acetabulum', 'The ischial tuberosity', 'The iliac crest', 'The pubic symphysis'],
  ['The acetabulum is the hip socket, formed by the ilium, ischium and pubis, and is reamed for the cup.', 'The ischial tuberosity is the bone we sit on.', 'The iliac crest is the upper edge of the pelvis.', 'The pubic symphysis joins the pubic bones in front.'],
  'The acetabular cup replaces the socket; the femoral stem replaces the head and neck.', OR);
q(T, 2, 'Which ligament stops the tibia sliding forward on the femur and is often reconstructed after sports injuries?',
  ['Anterior cruciate ligament (ACL)', 'Posterior cruciate ligament (PCL)', 'Medial collateral ligament (MCL)', 'Patellar ligament (tendon)'],
  ['The ACL limits forward movement of the tibia and is commonly torn in pivoting injuries.', 'The PCL stops the tibia moving backward.', 'The MCL resists valgus (inward knee) stress.', 'The patellar ligament joins the patella to the tibia.'],
  'ACL: stops anterior tibial translation; PCL: stops posterior translation.', OR);
q(T, 3, 'A patient fell on an outstretched hand and has pain in the anatomical snuffbox. Why is a fracture there a concern?',
  ['The scaphoid’s blood supply can be cut off, leading to avascular necrosis', 'The radius often breaks into the joint and needs a total wrist replacement', 'The ulnar nerve runs through the snuffbox and is easily injured there', 'The hamate bone pierces the skin, so the fracture is always open'],
  ['The scaphoid gets its blood supply from distal to proximal, so a waist fracture can leave the proximal part without blood (avascular necrosis).', 'Snuffbox pain points to the scaphoid, not a radial fracture needing replacement.', 'The ulnar nerve is on the other side of the wrist.', 'The hamate is not in the snuffbox.'],
  'Scaphoid fractures risk nonunion and avascular necrosis because of their blood supply.', `${F}, hand surgery`);
q(T, 2, 'Which bone is the largest sesamoid bone in the body?',
  ['The patella', 'The pisiform', 'The talus', 'The calcaneus'],
  ['The patella develops within the quadriceps tendon and is the largest sesamoid bone.', 'The pisiform is a small carpal bone (a sesamoid, but small).', 'The talus is an ankle bone.', 'The calcaneus is the heel bone.'],
  'The patella is a sesamoid bone in the quadriceps tendon.', OR);
q(T, 2, 'What are the first two cervical vertebrae called?',
  ['Atlas (C1) and axis (C2)', 'Axis (C1) and atlas (C2)', 'Sacrum (C1) and coccyx (C2)', 'Manubrium (C1) and body (C2)'],
  ['C1 is the atlas (holds the skull) and C2 is the axis (with the dens).', 'The order is reversed.', 'The sacrum and coccyx are at the bottom of the spine.', 'The manubrium and body are parts of the sternum.'],
  'C1 = atlas; C2 = axis (its dens allows head rotation).', `${AP}, vertebral column`);
q(T, 3, 'During a total knee arthroplasty, which bones are resurfaced?',
  ['The distal femur and proximal tibia (and often the patella)', 'The proximal femur and the acetabulum of the pelvis', 'The distal tibia and the talus of the ankle joint', 'The proximal fibula and the distal femur only, leaving the tibia'],
  ['A TKA resurfaces the end of the femur and top of the tibia, with or without the patella.', 'These are replaced in a total hip arthroplasty.', 'These form the ankle joint.', 'The fibula is not part of the knee joint surface.'],
  'TKA: femoral component, tibial component (with a polyethylene insert), often a patellar button.', OR);

// ───────── III.A.3.n Skeletal physiology (3)
T = 'III.A.3.n';
q(T, 2, 'Which cells build new bone?',
  ['Osteoblasts', 'Osteoclasts', 'Chondrocytes', 'Erythrocytes'],
  ['Osteoblasts lay down new bone matrix.', 'Osteoclasts break down (resorb) bone.', 'Chondrocytes maintain cartilage.', 'Erythrocytes are red blood cells.'],
  'OsteoBlasts Build; osteoClasts Chew (resorb) bone.', `${AP}, bone tissue`);
q(T, 3, 'After a fracture, what is the usual order of bone healing?',
  ['Hematoma, soft callus, hard (bony) callus, remodeling', 'Remodeling, hematoma, soft callus, hard (bony) callus', 'Hard callus, soft callus, hematoma, remodeling', 'Soft callus, remodeling, hematoma, hard (bony) callus'],
  ['A clot (hematoma) forms, then fibrocartilage (soft callus), then woven bone (hard callus), then remodeling.', 'Remodeling comes last.', 'This is reversed.', 'The hematoma comes first.'],
  'Bone healing: hematoma → soft callus → hard callus → remodeling.', `${AP}, fracture repair`);
q(T, 1, 'Where are most blood cells made in adults?',
  ['In the red bone marrow', 'In the liver', 'In the spleen', 'In the lymph nodes of the neck'],
  ['Red marrow (in flat bones, vertebrae and long-bone ends) produces blood cells.', 'The liver makes blood cells in the fetus, not normally in adults.', 'The spleen filters blood and stores some cells.', 'Lymph nodes house lymphocytes but do not make most blood cells.'],
  'Hematopoiesis in adults takes place in red bone marrow.', `${AP}, bone marrow`);

// ───────── III.A.2.g Muscular anatomy (6)
T = 'III.A.2.g';
q(T, 2, 'Which four muscles form the rotator cuff?',
  ['Supraspinatus, infraspinatus, teres minor, subscapularis', 'Deltoid, biceps brachii, triceps, pectoralis major', 'Trapezius, latissimus dorsi, rhomboids, teres major', 'Supraspinatus, deltoid, biceps, coracobrachialis'],
  ['The rotator cuff (SITS) stabilises the shoulder joint.', 'These move the shoulder and elbow but are not the rotator cuff.', 'These are back and shoulder muscles, not the cuff.', 'Only the supraspinatus is a cuff muscle here.'],
  'Rotator cuff = SITS: supraspinatus, infraspinatus, teres minor, subscapularis.', OR);
q(T, 1, 'What connects a muscle to a bone?',
  ['A tendon', 'A ligament', 'A cartilage', 'A fascia'],
  ['Tendons attach muscles to bones.', 'Ligaments join bone to bone.', 'Cartilage cushions joints.', 'Fascia wraps muscles and organs.'],
  'Tendon: muscle to bone; ligament: bone to bone.', `${AP}, muscular system`);
q(T, 2, 'Which muscle group straightens (extends) the knee?',
  ['The quadriceps femoris', 'The hamstrings', 'The gastrocnemius', 'The gluteus maximus'],
  ['The four quadriceps muscles extend the knee through the patellar tendon.', 'The hamstrings flex the knee.', 'The gastrocnemius flexes the knee slightly and points the foot.', 'The gluteus maximus extends the hip.'],
  'Quadriceps extend the knee; hamstrings flex it.', OR);
q(T, 2, 'Which tendon is repaired when a patient ruptures the tendon at the back of the heel?',
  ['The Achilles (calcaneal) tendon', 'The patellar tendon', 'The tibialis anterior tendon', 'The peroneus longus tendon'],
  ['The Achilles tendon joins the gastrocnemius and soleus to the calcaneus.', 'The patellar tendon is below the kneecap.', 'Tibialis anterior is at the front of the ankle.', 'Peroneus longus runs behind the lateral ankle bone.'],
  'The Achilles tendon attaches the calf muscles to the heel bone.', OR);
q(T, 2, 'Which muscle runs vertically on each side of the midline of the anterior abdominal wall?',
  ['Rectus abdominis', 'External oblique', 'Transversus abdominis', 'Latissimus dorsi'],
  ['The paired rectus abdominis muscles run vertically either side of the linea alba.', 'The external oblique runs downward and inward on the side.', 'The transversus abdominis runs horizontally, deepest.', 'The latissimus dorsi is a back muscle.'],
  'Rectus abdominis lies either side of the linea alba within the rectus sheath.', `${F}, abdominal wall anatomy`);
q(T, 3, 'During a paramedian or transverse abdominal incision, which muscle layers lie lateral to the rectus, from outside in?',
  ['External oblique, internal oblique, transversus abdominis', 'Transversus abdominis, internal oblique, external oblique', 'Internal oblique, external oblique, transversus abdominis', 'External oblique, transversus abdominis, internal oblique'],
  ['The flat muscles lateral to the rectus are, from superficial to deep, external oblique, internal oblique and transversus abdominis.', 'This is the deep-to-superficial order.', 'The external oblique is the most superficial.', 'The internal oblique lies between the other two.'],
  'Lateral abdominal wall from outside in: external oblique, internal oblique, transversus abdominis.', `${F}, abdominal wall anatomy`);

// ───────── III.A.3.g Muscular physiology (3)
T = 'III.A.3.g';
q(T, 2, 'Which neurotransmitter is released at the neuromuscular junction to make skeletal muscle contract?',
  ['Acetylcholine', 'Dopamine', 'Serotonin', 'Epinephrine'],
  ['Acetylcholine crosses the junction and triggers muscle contraction; neuromuscular blockers act here.', 'Dopamine acts mainly in the brain.', 'Serotonin acts in the brain and gut.', 'Epinephrine is a hormone and sympathetic transmitter.'],
  'ACh at the neuromuscular junction triggers contraction; paralytic drugs block it.', `${AP}, muscle contraction`);
q(T, 1, 'Which type of muscle is under voluntary control?',
  ['Skeletal muscle', 'Cardiac muscle', 'Smooth muscle', 'Visceral muscle'],
  ['Skeletal muscle is consciously controlled.', 'Cardiac muscle contracts involuntarily.', 'Smooth muscle in organs and vessels is involuntary.', 'Visceral (smooth) muscle is involuntary.'],
  'Skeletal = voluntary; cardiac and smooth = involuntary.', `${AP}, muscle tissue`);
q(T, 3, 'Which ion, released inside muscle cells, directly triggers contraction and is involved in malignant hyperthermia?',
  ['Calcium', 'Sodium', 'Potassium', 'Chloride'],
  ['Calcium released from the sarcoplasmic reticulum starts contraction; in MH, uncontrolled calcium release causes rigidity and heat.', 'Sodium carries the action potential but does not trigger the contractile proteins.', 'Potassium rises in MH as cells break down but does not trigger contraction.', 'Chloride is not the trigger.'],
  'Calcium triggers muscle contraction; dantrolene reduces its release in MH.', `${AP}, muscle contraction`);

// ───────── III.A.2.e Integumentary anatomy (4)
T = 'III.A.2.e';
q(T, 1, 'What are the layers of the skin, from the surface inward?',
  ['Epidermis, dermis, then subcutaneous tissue (hypodermis)', 'Dermis, epidermis, then subcutaneous tissue (hypodermis)', 'Subcutaneous tissue (hypodermis), dermis, then epidermis', 'Epidermis, subcutaneous tissue (hypodermis), then dermis'],
  ['The epidermis is on the surface, the dermis beneath it, and the subcutaneous layer below.', 'The epidermis is the outermost layer.', 'This is the inside-out order.', 'The dermis lies between the epidermis and subcutaneous tissue.'],
  'Skin: epidermis → dermis → hypodermis (subcutaneous tissue).', `${AP}, integumentary system`);
q(T, 2, 'A split-thickness skin graft contains which layers?',
  ['The epidermis and part of the dermis', 'The epidermis only, without any dermis', 'The full dermis and the subcutaneous fat', 'The epidermis, full dermis and the fascia'],
  ['A split-thickness graft takes the epidermis and part of the dermis, so the donor site can heal on its own.', 'Some dermis is always included.', 'A full-thickness graft includes all the dermis; fat is removed.', 'Fascia is not part of a skin graft.'],
  'Split-thickness: epidermis + part of dermis; full-thickness: epidermis + all of the dermis.', `${F}, plastic surgery – skin grafts`);
q(T, 2, 'Why do surgeons try to make skin incisions along Langer’s (cleavage) lines?',
  ['Incisions along these lines tend to heal with less noticeable scars', 'These lines mark where the large arteries run under the skin', 'Skin along these lines has no nerve endings, so there is less pain', 'These lines show where the skin is thickest and strongest'],
  ['Langer’s lines follow the collagen orientation; incisions parallel to them gap less and scar less.', 'They do not mark arteries.', 'Skin along them still has nerves.', 'They show fiber direction, not thickness.'],
  'Incisions parallel to Langer’s lines heal with finer scars.', `${F}, plastic surgery`);
q(T, 2, 'A full-thickness (third-degree) burn destroys which layers?',
  ['The epidermis and the entire dermis', 'The epidermis only, leaving the dermis', 'The upper part of the dermis only', 'The subcutaneous fat only, under the skin'],
  ['A full-thickness burn destroys both the epidermis and dermis, including nerve endings, so it often needs grafting.', 'That describes a superficial (first-degree) burn.', 'That describes a partial-thickness burn.', 'The skin layers above are destroyed first.'],
  'Full-thickness burns destroy epidermis and dermis and usually need grafts.', `${F}, burn surgery`);

// ───────── III.A.3.e Integumentary physiology (3)
T = 'III.A.3.e';
q(T, 2, 'Months after surgery, a scar slowly becomes flatter, paler and stronger as its collagen reorganises. Which phase of wound healing is this?',
  ['The maturation (remodeling) phase', 'The inflammatory phase', 'The proliferative phase', 'The hemostasis (clotting) phase'],
  ['In maturation, collagen is reorganised and cross-linked over months to a year, so the scar gains strength and fades.', 'Inflammation happens in the first few days.', 'Proliferation (granulation, new collagen, contraction) happens over the first few weeks.', 'Hemostasis happens in the first minutes.'],
  'The maturation (remodeling) phase can last a year; a scar reaches only about 80% of normal skin strength.', `${F}, wound healing`);
q(T, 3, 'A contaminated wound is left open, packed, and closed with sutures a few days later once it looks clean. What type of healing is this?',
  ['Third intention (delayed primary closure)', 'First intention (primary closure)', 'Second intention (granulation)', 'Fourth intention (closure with a skin graft)'],
  ['Delayed primary closure, or third intention, closes a wound after a period left open to reduce infection.', 'First intention closes a clean wound at once.', 'Second intention leaves the wound to heal by granulation without closure.', 'There is no standard fourth intention.'],
  'First = closed at once; second = left to granulate; third = delayed primary closure.', `${F}, wound healing`);
q(T, 2, 'Which function of the skin helps control body temperature?',
  ['Sweating and changes in blood flow to the skin', 'Making vitamin D when exposed to sunlight', 'Storing calcium in the deeper layers', 'Producing melanin to absorb ultraviolet light'],
  ['Sweat evaporation and dilation or narrowing of skin vessels regulate heat loss.', 'Vitamin D synthesis is a skin function, but not for temperature.', 'Skin does not store calcium.', 'Melanin protects against UV, not temperature control.'],
  'Skin regulates temperature through sweating and blood flow changes.', `${AP}, skin functions`);

// ───────── III.A.2.f Lymphatic anatomy (3)
T = 'III.A.2.f';
q(T, 2, 'In a sentinel lymph node biopsy for breast cancer, what is the sentinel node?',
  ['The first node (or nodes) the tumor drains to', 'The largest node in the axilla, wherever it lies', 'The node closest to the skin over the breast', 'The node at the top of the neck nearest the ear'],
  ['The sentinel node is the first node in the tumor’s lymphatic drainage, found with dye or a radioactive tracer.', 'Size does not define the sentinel node.', 'Closeness to the skin does not define it.', 'Breast lymph usually drains to the axilla, not the upper neck.'],
  'The sentinel node is the first draining node; if it is clear, the rest of the basin is likely clear.', `${F}, breast surgery`);
q(T, 2, 'Where does the thoracic duct empty?',
  ['Into the left subclavian vein (near the internal jugular)', 'Into the right atrium of the heart', 'Into the portal vein below the liver, with the intestinal blood', 'Into the cisterna chyli in the upper abdomen, behind the aorta'],
  ['The thoracic duct returns most of the body’s lymph into the venous system at the junction of the left subclavian and internal jugular veins.', 'Lymph enters veins, not the heart directly.', 'The portal vein carries intestinal blood to the liver.', 'The cisterna chyli is where the duct begins.'],
  'The thoracic duct starts at the cisterna chyli and drains into the left subclavian vein.', `${AP}, lymphatic system`);
q(T, 1, 'Which organ is the largest lymphatic organ?',
  ['The spleen', 'The thymus', 'The tonsil', 'The appendix'],
  ['The spleen is the largest lymphatic organ.', 'The thymus is important in childhood but smaller.', 'Tonsils are small lymphatic tissue.', 'The appendix contains lymphatic tissue but is small.'],
  'The spleen is the largest lymphatic organ.', `${AP}, lymphatic system`);

// ───────── III.A.3.f Lymphatic physiology (3)
T = 'III.A.3.f';
q(T, 2, 'What is a main function of the lymphatic system?',
  ['Returning excess tissue fluid to the blood', 'Pumping oxygenated blood to the tissues', 'Producing bile to digest dietary fats', 'Filtering urine out of the blood plasma'],
  ['Lymphatics collect fluid that leaks from capillaries and return it to the veins; they also support immunity.', 'The heart and arteries carry blood.', 'The liver makes bile.', 'The kidneys filter urine.'],
  'The lymphatic system returns tissue fluid, absorbs fats and supports immunity.', `${AP}, lymphatic system`);
q(T, 3, 'After an axillary lymph node dissection, a patient’s arm swells over the following months. What is the cause?',
  ['Lymph cannot drain from the arm well, so fluid builds up (lymphedema)', 'The arm’s arteries were tied off, so blood collects in the arm', 'The nerves to the arm were cut, so the muscles fill with fluid', 'The patient’s kidneys stop working properly after the dissection'],
  ['Removing axillary nodes disrupts lymph drainage from the arm, causing lymphedema.', 'Arteries are not tied off in a node dissection.', 'Nerve injury does not cause this kind of swelling.', 'Kidney function is not affected by the dissection.'],
  'Lymph node dissection can cause lymphedema; sentinel node biopsy reduces the risk.', `${F}, breast surgery`);
q(T, 2, 'Why are patients given vaccines against encapsulated bacteria (such as pneumococcus) after a splenectomy?',
  ['The spleen helps clear these bacteria, so infections can be overwhelming without it', 'The spleen makes all of the body’s antibodies, so none can be made after removal', 'Splenectomy always leaves an open wound that these bacteria can easily enter', 'The vaccines replace the red blood cells that the spleen used to make'],
  ['Without the spleen, the body is less able to clear encapsulated bacteria, risking overwhelming post-splenectomy infection.', 'Other lymphatic tissues still make antibodies.', 'The wound is not the reason for the vaccines.', 'The adult spleen does not make red blood cells.'],
  'After splenectomy, vaccines protect against pneumococcus, meningococcus and Haemophilus influenzae.', `${F}, splenectomy`);

write('anatomy-b5');
