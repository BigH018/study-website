// Run from repo root: node scripts/authoring/anatomy-cloze-match.mjs content-batches
// Anatomy cloze (37 new → 40) and match/sort sets (4 new → 5).
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
const OUT = process.argv[2];
const cloze = [];
const z = (subtopic, text, answers, explanation) => cloze.push({ id: 'auto', category: 'anatomy', subtopic, text, answers, explanation });

z('III.A.1', 'The suffix ___ means surgical fixation, as in orchiopexy.', ['-pexy', 'pexy'], '-plasty is repair or reshaping; -rrhaphy is suturing.');
z('III.A.1', 'The suffix ___ means puncture to remove fluid.', ['-centesis', 'centesis'], 'As in thoracentesis and amniocentesis.');
z('III.A.1', 'Surgical fusion of a joint is called arthro___.', ['desis', '-desis'], 'Arthroplasty is joint replacement or repair.');
z('III.A.1', 'The root ___ refers to the ovary.', ['oophor', 'oophor-', 'oophoro'], 'Salping- is the fallopian tube.');
z('III.A.1', 'ORIF stands for open reduction and internal ___.', ['fixation'], 'Plates, screws or rods hold the reduced fracture.');
z('III.A.2.a', 'The ___ plane divides the body into right and left parts.', ['sagittal', 'midsagittal'], 'Frontal = front/back; transverse = top/bottom.');
z('III.A.2.a', 'Organs that lie behind the peritoneum, such as the kidneys, are called ___.', ['retroperitoneal'], 'The pancreas, aorta and IVC are also retroperitoneal.');
z('III.A.2.a', 'In a midline laparotomy the surgeon divides the linea ___.', ['alba'], 'The fascia of both sides meets there.');
z('III.A.2.b', 'The ___ valve lies between the left atrium and the left ventricle.', ['mitral', 'bicuspid'], 'The tricuspid is on the right side.');
z('III.A.2.b', 'The natural pacemaker of the heart is the ___ node.', ['SA', 'sinoatrial', 'sinus'], 'Then AV node, bundle of His, Purkinje fibers.');
z('III.A.2.b', 'The coronary sinus drains into the right ___.', ['atrium'], 'It collects venous blood from the heart wall.');
z('III.A.3.b', 'Cardiac output equals heart rate times ___ volume.', ['stroke'], 'About 5 L/min at rest.');
z('III.A.2.k', 'Below the inguinal ligament, the external iliac artery becomes the common ___ artery.', ['femoral'], 'Then superficial femoral, then popliteal.');
z('III.A.2.k', 'The vein most often harvested for CABG is the great ___ vein.', ['saphenous'], 'It runs up the medial side of the leg.');
z('III.A.2.l', 'The right lung has ___ lobes.', ['3', 'three'], 'The left has two, with the lingula.');
z('III.A.2.l', 'The diaphragm is supplied by the ___ nerve.', ['phrenic'], 'C3, 4, 5 keeps the diaphragm alive.');
z('III.A.3.l', '___ lowers surface tension so the alveoli do not collapse.', ['surfactant'], 'Premature infants may lack it.');
z('III.A.2.c', 'The common bile duct empties into the duodenum at the ampulla of ___.', ['Vater'], 'Guarded by the sphincter of Oddi.');
z('III.A.2.c', 'The ligament of ___ marks the junction of the duodenum and jejunum.', ['Treitz'], 'It is the duodenojejunal flexure.');
z('III.A.2.c', 'Clamping the hepatoduodenal ligament to stop liver inflow is the ___ maneuver.', ['Pringle'], 'It compresses the hepatic artery, portal vein and CBD.');
z('III.A.3.c', 'Bile is made in the liver and stored in the ___.', ['gallbladder'], 'CCK makes the gallbladder contract.');
z('III.A.3.c', 'Vitamin B12 is absorbed in the terminal ___.', ['ileum'], 'It needs intrinsic factor from the stomach.');
z('III.A.2.d', 'During hysterectomy the ureter passes under the ___ artery.', ['uterine'], '"Water under the bridge".');
z('III.A.2.d', 'The functional unit of the kidney is the ___.', ['nephron'], 'Glomerulus plus tubules.');
z('III.A.3.d', 'Adult urine output should be at least ___ mL/kg per hour.', ['0.5', '.5'], 'About 30 mL per hour.');
z('III.A.2.m', 'Most ectopic pregnancies implant in the ___ of the fallopian tube.', ['ampulla'], 'Where fertilization usually occurs.');
z('III.A.2.m', 'The rectouterine pouch is also called the pouch of ___.', ['Douglas'], 'Lowest point of the female peritoneal cavity.');
z('III.A.2.h', 'From outside in, the meninges are the dura, arachnoid and ___ mater.', ['pia'], '"DAP".');
z('III.A.2.h', 'The ___ laryngeal nerve is at risk during thyroidectomy.', ['recurrent'], 'Injury causes hoarseness.');
z('III.A.2.h', 'An epidural hematoma is usually caused by a torn middle ___ artery.', ['meningeal'], 'Often after a temporal skull fracture.');
z('III.A.2.i', 'Aqueous humor is produced by the ___ body.', ['ciliary'], 'It drains through the canal of Schlemm.');
z('III.A.3.i', 'Traction on eye muscles causing bradycardia is the ___ reflex.', ['oculocardiac'], 'The surgeon releases traction.');
z('III.A.2.j', 'The ___ tube connects the middle ear to the nasopharynx.', ['eustachian', 'auditory'], 'It equalizes middle-ear pressure.');
z('III.A.2.n', 'The shaft of a long bone is the ___.', ['diaphysis'], 'The ends are the epiphyses.');
z('III.A.3.n', 'Osteo___ build new bone.', ['blasts', 'blast'], 'Osteoclasts resorb bone.');
z('III.A.2.g', 'A ___ attaches muscle to bone.', ['tendon'], 'A ligament joins bone to bone.');
z('III.A.4.d', 'Compartment syndrome is treated with an emergency ___.', ['fasciotomy'], 'It relieves pressure in the muscle compartment.');

const match = [];
match.push({ id: 'auto', category: 'anatomy', subtopic: 'III.A.2.h', kind: 'match', title: 'Nerves at risk in surgery',
  instructions: 'Match each nerve to the procedure in which it is most at risk.',
  pairs: [
    { id: 'p1', left: 'Recurrent laryngeal nerve', right: 'Thyroidectomy' },
    { id: 'p2', left: 'Facial nerve (CN VII)', right: 'Parotidectomy' },
    { id: 'p3', left: 'Median nerve', right: 'Carpal tunnel release' },
    { id: 'p4', left: 'Sciatic nerve', right: 'Posterior approach hip arthroplasty' },
    { id: 'p5', left: 'Common peroneal nerve', right: 'Lithotomy (lateral knee pressure)' },
  ] });
match.push({ id: 'auto', category: 'anatomy', subtopic: 'III.A.2.a', kind: 'sort', title: 'Abdominal quadrants',
  instructions: 'Sort each organ into the quadrant where it mainly lies.',
  buckets: [{ id: 'ruq', label: 'Right upper' }, { id: 'luq', label: 'Left upper' }, { id: 'rlq', label: 'Right lower' }, { id: 'llq', label: 'Left lower' }],
  items: [
    { id: 'i1', label: 'Gallbladder', bucket: 'ruq' },
    { id: 'i2', label: 'Most of the liver', bucket: 'ruq' },
    { id: 'i3', label: 'Spleen', bucket: 'luq' },
    { id: 'i4', label: 'Stomach (most of it)', bucket: 'luq' },
    { id: 'i5', label: 'Appendix', bucket: 'rlq' },
    { id: 'i6', label: 'Cecum', bucket: 'rlq' },
    { id: 'i7', label: 'Sigmoid colon', bucket: 'llq' },
  ] });
match.push({ id: 'auto', category: 'anatomy', subtopic: 'III.A.1', kind: 'match', title: 'Word roots',
  instructions: 'Match each word root to its meaning.',
  pairs: [
    { id: 'p1', left: 'hyster-', right: 'Uterus' },
    { id: 'p2', left: 'oophor-', right: 'Ovary' },
    { id: 'p3', left: 'salping-', right: 'Fallopian tube' },
    { id: 'p4', left: 'orchi-', right: 'Testis' },
    { id: 'p5', left: 'nephr-', right: 'Kidney' },
    { id: 'p6', left: 'chole-', right: 'Bile' },
  ] });
match.push({ id: 'auto', category: 'anatomy', subtopic: 'III.A.4.c', kind: 'sort', title: 'Benign or malignant?',
  instructions: 'Sort each tumor or feature as benign or malignant.',
  buckets: [{ id: 'b', label: 'Benign' }, { id: 'm', label: 'Malignant' }],
  items: [
    { id: 'i1', label: 'Lipoma', bucket: 'b' },
    { id: 'i2', label: 'Leiomyoma (fibroid)', bucket: 'b' },
    { id: 'i3', label: 'Encapsulated, stays local', bucket: 'b' },
    { id: 'i4', label: 'Melanoma', bucket: 'm' },
    { id: 'i5', label: 'Sarcoma', bucket: 'm' },
    { id: 'i6', label: 'Invades and metastasizes', bucket: 'm' },
  ] });

mkdirSync(OUT, { recursive: true });
writeFileSync(join(OUT, 'anatomy-cloze.json'), JSON.stringify(cloze, null, 2));
writeFileSync(join(OUT, 'anatomy-match.json'), JSON.stringify(match, null, 2));
console.log(`${cloze.length} cloze, ${match.length} match/sort sets`);
