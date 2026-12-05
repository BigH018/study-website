// Run from repo root: node scripts/authoring/anatomy-b3.mjs content-batches
// Anatomy batch 3: gastrointestinal (III.A.2.c 11, III.A.3.c 5), genitourinary (III.A.2.d 7, III.A.3.d 5),
// reproductive (III.A.2.m 7, III.A.3.m 3).
import { author } from './lib.mjs';
const OUT = process.argv[2];
const { q, write } = author('anatomy', { outDir: OUT, stateFile: 'content-batches/anatomy-state.json' });
const F = 'Fuller – Surgical Technology';
const AP = 'Tortora – Principles of Anatomy and Physiology';
const GI = `${F}, general surgery – GI anatomy`;
const GU = `${F}, genitourinary surgery – anatomy`;
const OB = `${F}, obstetric and gynecologic surgery – anatomy`;

// ───────── III.A.2.c Gastrointestinal anatomy (11)
let T = 'III.A.2.c';
q(T, 2, 'Which two ducts join to form the common bile duct?',
  ['The common hepatic duct and the cystic duct', 'The pancreatic duct and the cystic duct', 'The right and left hepatic ducts', 'The cystic duct and the duodenal duct'],
  ['The cystic duct from the gallbladder joins the common hepatic duct to form the common bile duct.', 'The pancreatic duct usually joins the CBD at the ampulla, not to form it.', 'The right and left hepatic ducts join to form the common hepatic duct.', 'There is no "duodenal duct".'],
  'Right + left hepatic ducts → common hepatic duct; + cystic duct → common bile duct.', GI);
q(T, 2, 'Where does the common bile duct empty into the GI tract?',
  ['The second part of the duodenum, at the ampulla of Vater', 'The first part of the jejunum, past the ligament of Treitz', 'The pyloric antrum of the stomach, just above the pylorus', 'The terminal ileum, just before the ileocecal valve'],
  ['The CBD and pancreatic duct open together at the ampulla of Vater (major duodenal papilla) in the second part of the duodenum.', 'The jejunum starts beyond the ligament of Treitz; bile enters earlier.', 'Bile does not enter the stomach normally.', 'The terminal ileum reabsorbs bile salts; bile does not enter there.'],
  'Bile and pancreatic juice enter the 2nd part of the duodenum through the ampulla of Vater (sphincter of Oddi).', GI);
q(T, 2, 'During an appendectomy, the surgeon follows the taeniae coli to find the appendix. Why does this work?',
  ['The three taeniae coli meet at the base of the appendix on the cecum', 'The taeniae coli run along the mesentery that leads to the ileum', 'The taeniae coli end at the hepatic flexure next to the appendix', 'The taeniae coli surround the appendix tip like a band of muscle'],
  ['The three longitudinal muscle bands of the colon converge on the cecum at the base of the appendix.', 'They run on the colon wall, not along the small bowel mesentery.', 'They converge on the cecum, not the hepatic flexure.', 'They meet at the appendix base, not around its tip.'],
  'The taeniae coli converge at the base of the appendix.', GI);
q(T, 1, 'Which part of the large intestine is joined to the ileum?',
  ['The cecum', 'The sigmoid colon', 'The rectum', 'The transverse colon'],
  ['The ileum enters the cecum at the ileocecal valve.', 'The sigmoid joins the descending colon and rectum.', 'The rectum continues from the sigmoid.', 'The transverse colon lies between the hepatic and splenic flexures.'],
  'The ileocecal valve joins the ileum to the cecum.', GI);
q(T, 3, 'During a liver resection with heavy bleeding, the surgeon places a clamp across the hepatoduodenal ligament (Pringle maneuver). Which structures are compressed?',
  ['The hepatic artery, portal vein and common bile duct', 'The hepatic veins and the inferior vena cava', 'The splenic artery, splenic vein and pancreatic duct', 'The cystic artery, cystic duct and gallbladder neck'],
  ['The hepatoduodenal ligament holds the portal triad: hepatic artery, portal vein and common bile duct, so clamping it cuts liver inflow.', 'Hepatic veins drain into the IVC behind the liver, outside this ligament.', 'Splenic vessels run near the pancreas, not in this ligament.', 'These are smaller gallbladder structures, not the ligament contents.'],
  'Pringle maneuver: clamping the portal triad in the hepatoduodenal ligament stops inflow to the liver.', `${F}, hepatic surgery`);
q(T, 2, 'Which landmark marks the junction of the duodenum and the jejunum?',
  ['The ligament of Treitz', 'The ileocecal valve', 'The pyloric sphincter', 'The falciform ligament'],
  ['The suspensory ligament of the duodenum (Treitz) marks the duodenojejunal flexure.', 'The ileocecal valve is between the ileum and cecum.', 'The pylorus is between the stomach and duodenum.', 'The falciform ligament attaches the liver to the anterior abdominal wall.'],
  'The ligament of Treitz marks the start of the jejunum.', GI);
q(T, 1, 'What is the order of the parts of the small intestine, from stomach to colon?',
  ['Duodenum, jejunum, ileum', 'Jejunum, duodenum, ileum', 'Ileum, jejunum, duodenum', 'Duodenum, ileum, jejunum'],
  ['Food passes from the duodenum to the jejunum and then the ileum.', 'The duodenum comes first.', 'This is the reverse order.', 'The jejunum comes before the ileum.'],
  'Small intestine: duodenum → jejunum → ileum.', GI);
q(T, 2, 'In which quadrant of the abdomen is the spleen found?',
  ['Left upper quadrant', 'Right upper quadrant', 'Left lower quadrant', 'Right lower quadrant'],
  ['The spleen lies in the left upper quadrant, protected by the lower ribs (about ribs 9–11).', 'The liver and gallbladder are in the right upper quadrant.', 'The sigmoid colon is in the left lower quadrant.', 'The appendix is in the right lower quadrant.'],
  'The spleen is in the LUQ under ribs 9–11; rib fractures there can injure it.', GI);
q(T, 3, 'During a Whipple procedure, the surgeon removes the head of the pancreas. Which structure wraps around it?',
  ['The C-shaped loop of the duodenum', 'The greater curvature of the stomach', 'The splenic flexure of the colon', 'The left lobe of the liver'],
  ['The pancreatic head sits in the curve of the duodenum, which is why a Whipple removes them together.', 'The stomach lies above and in front of the pancreas.', 'The splenic flexure is near the tail of the pancreas.', 'The liver lies above, not around the pancreatic head.'],
  'The head of the pancreas sits in the duodenal C-loop; the tail reaches toward the spleen.', `${F}, pancreatic surgery`);
q(T, 2, 'Which artery supplies most of the small intestine?',
  ['The superior mesenteric artery', 'The inferior mesenteric artery', 'The celiac trunk', 'The renal artery'],
  ['The SMA supplies the midgut: most of the duodenum, the jejunum, ileum and colon up to about two-thirds of the transverse colon.', 'The IMA supplies the distal transverse, descending and sigmoid colon and upper rectum.', 'The celiac trunk supplies the stomach, liver, spleen and upper duodenum.', 'The renal artery supplies the kidney.'],
  'Celiac = foregut; SMA = midgut; IMA = hindgut.', GI);
q(T, 2, 'Where is McBurney’s point?',
  ['One-third of the way from the right ASIS to the umbilicus', 'Halfway between the xiphoid process and the umbilicus', 'Just above the pubic bone, in the midline of the abdomen', 'Two-thirds of the way from the umbilicus to the left ASIS'],
  ['McBurney’s point lies one-third of the distance from the right anterior superior iliac spine toward the umbilicus, over the usual appendix base.', 'That point is in the epigastrium.', 'That is the suprapubic area.', 'That is on the left side.'],
  'McBurney’s point (right lower quadrant) guides the incision for open appendectomy.', GI);

// ───────── III.A.3.c Gastrointestinal physiology (5)
T = 'III.A.3.c';
q(T, 2, 'What is the main function of bile?',
  ['To emulsify fats so they can be digested', 'To break down proteins in the stomach', 'To neutralize acid in the large intestine', 'To absorb water from the digested food'],
  ['Bile salts break fat into small droplets so lipase can digest it.', 'Proteins are broken down by pepsin and pancreatic enzymes.', 'Bicarbonate from the pancreas neutralizes acid in the duodenum.', 'Water is absorbed mainly in the intestines, not by bile.'],
  'Bile is made by the liver, stored in the gallbladder and emulsifies fats.', `${AP}, digestion`);
q(T, 2, 'Which hormone makes the gallbladder contract after a fatty meal?',
  ['Cholecystokinin (CCK)', 'Insulin', 'Gastrin', 'Glucagon'],
  ['CCK is released from the duodenum when fat arrives and makes the gallbladder contract.', 'Insulin lowers blood glucose.', 'Gastrin stimulates stomach acid.', 'Glucagon raises blood glucose.'],
  'CCK triggers gallbladder contraction, which is why fatty meals provoke biliary colic.', `${AP}, digestion`);
q(T, 3, 'After a resection of most of the terminal ileum, a patient will need lifelong vitamin B12 injections. Why?',
  ['Vitamin B12 is absorbed in the terminal ileum, with intrinsic factor', 'Vitamin B12 is made by the bacteria that live in the terminal ileum', 'Vitamin B12 is stored in the ileum and released into the blood as needed', 'The ileum makes intrinsic factor, which is needed to absorb vitamin B12'],
  ['Vitamin B12 bound to intrinsic factor is absorbed in the terminal ileum; removing it stops absorption.', 'B12 must be absorbed from the diet; gut bacteria do not supply it.', 'B12 is stored mainly in the liver.', 'Intrinsic factor is made by parietal cells in the stomach.'],
  'B12 needs intrinsic factor (from the stomach) and is absorbed in the terminal ileum.', `${AP}, absorption`);
q(T, 1, 'Where are most nutrients absorbed?',
  ['The small intestine', 'The stomach', 'The large intestine', 'The esophagus'],
  ['The small intestine, with its villi, absorbs most nutrients.', 'The stomach absorbs little (some alcohol and drugs).', 'The large intestine absorbs mainly water and electrolytes.', 'The esophagus only transports food.'],
  'The small intestine absorbs most nutrients; the colon absorbs water.', `${AP}, absorption`);
q(T, 2, 'Which cells in the pancreas produce insulin?',
  ['Beta cells of the islets of Langerhans', 'Alpha cells of the islets of Langerhans', 'Acinar cells of the exocrine pancreas', 'Parietal cells of the pancreatic ducts'],
  ['Beta cells in the islets release insulin.', 'Alpha cells release glucagon.', 'Acinar cells make digestive enzymes.', 'Parietal cells are in the stomach and make acid.'],
  'Islets: beta cells → insulin; alpha cells → glucagon. Acinar cells → digestive enzymes.', `${AP}, pancreas`);

// ───────── III.A.2.d Genitourinary anatomy (7)
T = 'III.A.2.d';
q(T, 2, 'During an abdominal hysterectomy, why must the surgeon take care when clamping the uterine arteries?',
  ['The ureters pass just beneath the uterine arteries near the cervix', 'The bladder neck lies directly behind the uterine arteries', 'The ovaries are attached to the uterine arteries by a ligament', 'The urethra runs beside the uterine arteries in the broad ligament'],
  ['The ureter passes under the uterine artery ("water under the bridge"), so it can be clamped or tied by mistake.', 'The bladder lies in front of the uterus, not behind the arteries.', 'The ovarian ligament joins the ovary to the uterus, not the artery.', 'The urethra is below the bladder, not in the broad ligament.'],
  '"Water under the bridge": the ureter runs under the uterine artery.', `${F}, gynecologic surgery – hysterectomy`);
q(T, 1, 'What is the functional unit of the kidney?',
  ['The nephron', 'The neuron', 'The alveolus', 'The glomerulus alone'],
  ['The nephron filters blood and forms urine.', 'The neuron is the functional unit of the nervous system.', 'The alveolus is in the lung.', 'The glomerulus is only the filtering part of the nephron.'],
  'The nephron (glomerulus plus tubules) is the kidney’s functional unit.', `${AP}, urinary system`);
q(T, 2, 'Where are the kidneys located?',
  ['Retroperitoneally, against the back wall at about T12–L3', 'Inside the peritoneum, in front of the small intestine', 'In the pelvis, just above the bladder on both sides', 'In the chest, just below the lungs and above the diaphragm'],
  ['The kidneys lie behind the peritoneum, roughly from T12 to L3; the right is a little lower because of the liver.', 'They are retroperitoneal, not inside the peritoneum.', 'They are high in the abdomen, not in the pelvis.', 'They are below the diaphragm.'],
  'The kidneys are retroperitoneal; the right sits slightly lower than the left.', GU);
q(T, 2, 'What is the trigone of the bladder?',
  ['The triangle between the two ureteral openings and the urethral opening', 'The dome of the bladder that rises up as the bladder fills with urine', 'The muscle that forms the outer wall of the bladder around its body', 'The ligament that holds the bladder to the front of the pelvic wall'],
  ['The trigone is the smooth triangular area marked by the two ureteral orifices and the internal urethral orifice.', 'The dome is the top of the bladder.', 'That is the detrusor muscle.', 'The bladder is attached by other ligaments; this is not the trigone.'],
  'The trigone is bounded by the two ureteral orifices and the urethral opening (seen at cystoscopy).', GU);
q(T, 3, 'During a TURP, the resectoscope passes through the urethra. Which part of the male urethra runs through the prostate?',
  ['The prostatic urethra', 'The membranous urethra', 'The spongy (penile) urethra', 'The bulbous urethra only'],
  ['The prostatic urethra passes through the prostate just below the bladder neck; TURP removes tissue around it.', 'The membranous urethra passes through the pelvic floor below the prostate.', 'The spongy urethra runs through the penis.', 'The bulbous urethra is part of the spongy urethra.'],
  'Male urethra: prostatic → membranous → spongy (penile).', GU);
q(T, 2, 'Which glands sit on top of the kidneys?',
  ['The adrenal glands', 'The thyroid glands', 'The parathyroid glands', 'The pituitary glands'],
  ['The adrenal (suprarenal) glands sit on the upper pole of each kidney.', 'The thyroid is in the neck.', 'The parathyroids are behind the thyroid.', 'The pituitary is at the base of the brain.'],
  'The adrenal glands sit on the kidneys and make cortisol, aldosterone and epinephrine.', GU);
q(T, 2, 'At the renal hilum, what is the usual front-to-back order of the main structures?',
  ['Renal vein, renal artery, renal pelvis', 'Renal pelvis, renal artery, renal vein', 'Renal artery, renal pelvis, renal vein', 'Renal artery, renal vein, renal pelvis'],
  ['From front to back: vein, artery, pelvis (VAP).', 'This is the reverse order.', 'The pelvis is the most posterior.', 'The vein is the most anterior.'],
  'Renal hilum front to back: Vein, Artery, Pelvis (VAP).', GU);

// ───────── III.A.3.d Genitourinary physiology (5)
T = 'III.A.3.d';
q(T, 2, 'What is the minimum acceptable urine output for an adult during surgery?',
  ['About 0.5 mL/kg per hour (roughly 30 mL per hour)', 'About 5 mL/kg per hour (roughly 350 mL per hour)', 'About 0.05 mL/kg per hour (roughly 3 mL per hour)', 'About 50 mL/kg per hour (roughly 3.5 L per hour)'],
  ['Output of about 0.5 mL/kg/hr (≈30 mL/hr in an adult) suggests adequate kidney perfusion.', 'This is far higher than the minimum needed.', 'This would be dangerously low.', 'This is impossibly high.'],
  'Urine output ≥ 0.5 mL/kg/hr (about 30 mL/hr) indicates adequate renal perfusion.', `${AP}, renal physiology`);
q(T, 2, 'What does antidiuretic hormone (ADH) do?',
  ['Makes the kidneys reabsorb more water, so less urine is made', 'Makes the kidneys excrete more water, so more urine is made', 'Makes the bladder contract so that it empties fully', 'Makes the kidneys release glucose into the urine'],
  ['ADH increases water reabsorption in the collecting ducts, concentrating the urine.', 'That is the opposite effect.', 'ADH does not control bladder contraction.', 'ADH does not cause glucose loss.'],
  'ADH conserves water; stress and surgery raise ADH and reduce urine output.', `${AP}, renal physiology`);
q(T, 3, 'Why can a patient with low blood pressure during surgery produce very little urine?',
  ['Reduced blood flow to the kidneys lowers glomerular filtration', 'Low pressure makes the bladder sphincter close tightly and hold urine', 'Low pressure makes the kidneys release more water into the urine', 'Anesthesia drugs block the ureters, so no urine reaches the bladder'],
  ['Filtration depends on blood pressure in the glomeruli; hypotension reduces filtration and urine output.', 'The issue is production, not retention.', 'Low pressure decreases, not increases, urine formation.', 'Anesthetics do not block the ureters.'],
  'Urine output reflects kidney perfusion, so it is watched as a sign of circulation.', `${AP}, renal physiology`);
q(T, 1, 'Which organ filters the blood to form urine?',
  ['The kidney', 'The bladder', 'The ureter', 'The liver'],
  ['The kidneys filter blood and form urine.', 'The bladder stores urine.', 'The ureters carry urine from the kidneys to the bladder.', 'The liver processes toxins and makes bile.'],
  'Kidneys filter; ureters carry; bladder stores; urethra empties.', `${AP}, urinary system`);
q(T, 2, 'Which hormone system raises blood pressure when the kidneys sense low blood flow?',
  ['The renin–angiotensin–aldosterone system', 'The insulin–glucagon system', 'The thyroid hormone system', 'The parathyroid hormone system'],
  ['Low renal perfusion releases renin, leading to angiotensin II (vasoconstriction) and aldosterone (salt and water retention).', 'Insulin and glucagon regulate glucose.', 'Thyroid hormones regulate metabolism.', 'PTH regulates calcium.'],
  'Renin–angiotensin–aldosterone raises blood pressure and volume.', `${AP}, renal physiology`);

// ───────── III.A.2.m Reproductive anatomy (7)
T = 'III.A.2.m';
q(T, 2, 'Which part of the fallopian tube is the most common site of an ectopic pregnancy?',
  ['The ampulla', 'The fimbriae', 'The cervix', 'The fundus'],
  ['Most tubal pregnancies implant in the ampulla, the widest part, where fertilization usually occurs.', 'The fimbriae are the finger-like ends near the ovary.', 'The cervix is part of the uterus, not the tube.', 'The fundus is the top of the uterus.'],
  'Fertilization and most ectopic pregnancies occur in the ampulla.', OB);
q(T, 2, 'Which ligament carries the ovarian artery and vein?',
  ['The infundibulopelvic (suspensory) ligament', 'The round ligament of the uterus', 'The uterosacral ligament', 'The ovarian (utero-ovarian) ligament'],
  ['The infundibulopelvic ligament runs from the ovary to the pelvic wall and carries the ovarian vessels.', 'The round ligament runs to the inguinal canal and has no major vessels.', 'The uterosacral ligaments support the cervix.', 'The ovarian ligament joins the ovary to the uterus.'],
  'The IP (suspensory) ligament carries the ovarian vessels and is clamped in an oophorectomy.', OB);
q(T, 3, 'During a culdocentesis or a vaginal procedure, the surgeon refers to the "pouch of Douglas". Where is it?',
  ['Between the uterus and the rectum, the lowest point of the peritoneal cavity', 'Between the bladder and the uterus, in front of the cervix', 'Between the ovary and the fallopian tube, inside the broad ligament', 'Between the rectum and the sacrum, outside the peritoneum'],
  ['The rectouterine pouch (pouch of Douglas) is the lowest part of the female peritoneal cavity, where fluid collects.', 'That is the vesicouterine pouch.', 'This is within the broad ligament, not a peritoneal pouch.', 'The presacral space is outside the peritoneum.'],
  'Fluid or blood in the pelvis collects in the pouch of Douglas (rectouterine pouch).', OB);
q(T, 1, 'What are the three main parts of the uterus?',
  ['Fundus, body and cervix', 'Fimbriae, ampulla and isthmus', 'Cortex, medulla and hilum', 'Labia, vestibule and vagina'],
  ['The uterus has a fundus (top), body and cervix (neck).', 'These are parts of the fallopian tube.', 'These are parts of the kidney or ovary.', 'These are external genital and vaginal structures.'],
  'Uterus: fundus (top), body and cervix (neck opening into the vagina).', OB);
q(T, 2, 'Which structures run in the spermatic cord?',
  ['The vas deferens, testicular artery and pampiniform venous plexus', 'The urethra, prostate and seminal vesicles', 'The epididymis, testis and tunica vaginalis', 'The ureter, inguinal ligament and iliac vein'],
  ['The spermatic cord holds the vas deferens, testicular artery, pampiniform plexus, nerves and lymphatics.', 'These lie inside the pelvis, not in the cord.', 'These are in the scrotum, not the cord.', 'These do not travel in the spermatic cord.'],
  'Hernia repair takes care to protect the spermatic cord and its vas deferens and vessels.', GU);
q(T, 2, 'Which structure is cut and tied in a vasectomy?',
  ['The vas deferens', 'The epididymis', 'The urethra', 'The seminal vesicle'],
  ['A vasectomy interrupts the vas deferens so sperm cannot reach the ejaculate.', 'The epididymis is not the structure divided.', 'The urethra carries urine and semen and is not cut.', 'The seminal vesicles are inside the pelvis.'],
  'Vasectomy divides the vas deferens so sperm cannot reach the ejaculate.', GU);
q(T, 2, 'Through which structure does the round ligament of the uterus leave the abdomen?',
  ['The inguinal canal', 'The femoral canal', 'The obturator foramen', 'The sciatic notch'],
  ['The round ligament passes through the inguinal canal to the labium majus (like the spermatic cord in males).', 'The femoral canal lies below the inguinal ligament.', 'The obturator foramen carries the obturator nerve and vessels.', 'The sciatic notch carries the sciatic nerve.'],
  'In females, the inguinal canal contains the round ligament.', OB);

// ───────── III.A.3.m Reproductive physiology (3)
T = 'III.A.3.m';
q(T, 2, 'Which hormone does a pregnancy test detect?',
  ['Human chorionic gonadotropin (hCG)', 'Follicle-stimulating hormone (FSH)', 'Oxytocin', 'Testosterone'],
  ['hCG is made by the developing placenta and is the basis of pregnancy tests.', 'FSH stimulates ovarian follicles.', 'Oxytocin causes uterine contraction and milk let-down.', 'Testosterone is the main male sex hormone.'],
  'Pregnancy tests detect hCG, made by the developing placenta.', `${AP}, pregnancy`);
q(T, 3, 'Why do undescended testes often have reduced sperm production if left untreated?',
  ['Sperm production needs a temperature slightly below core body temperature', 'Sperm production needs the high pressure found only in the scrotum', 'Undescended testes cannot receive any blood supply in the abdomen', 'Testosterone is destroyed by the warmth inside the abdominal cavity'],
  ['Spermatogenesis works best a few degrees below body temperature, which the scrotum provides.', 'Pressure is not the factor.', 'They have a blood supply; temperature is the problem.', 'Testosterone is not destroyed by body temperature.'],
  'The scrotum keeps the testes cooler; orchiopexy is done early to protect fertility and allow cancer checks.', `${AP}, male reproductive physiology`);
q(T, 2, 'Which hormone causes the uterus to contract during labor and after delivery?',
  ['Oxytocin', 'Progesterone', 'Estrogen', 'Prolactin'],
  ['Oxytocin from the posterior pituitary stimulates uterine contractions; it is given after delivery of the baby to reduce bleeding.', 'Progesterone relaxes the uterus during pregnancy.', 'Estrogen prepares the uterus but is not the contraction trigger.', 'Prolactin drives milk production.'],
  'Oxytocin contracts the uterus; it is a positive-feedback hormone in labor.', `${AP}, labor`);

write('anatomy-b3');
