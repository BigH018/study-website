// Run from repo root: node scripts/authoring/anatomy-b4.mjs content-batches
// Anatomy batch 4: neurological (III.A.2.h 9, III.A.3.h 4), ophthalmic (III.A.2.i 5, III.A.3.i 2),
// otorhinolaryngology (III.A.2.j 6, III.A.3.j 2).
import { author } from './lib.mjs';
const OUT = process.argv[2];
const { q, write } = author('anatomy', { outDir: OUT, stateFile: 'content-batches/anatomy-state.json' });
const F = 'Fuller – Surgical Technology';
const AP = 'Tortora – Principles of Anatomy and Physiology';
const NS = `${F}, neurosurgery – anatomy`;
const EYE = `${F}, ophthalmic surgery – anatomy`;
const ENT = `${F}, otorhinolaryngologic surgery – anatomy`;

// ───────── III.A.2.h Neurological anatomy (9)
let T = 'III.A.2.h';
q(T, 1, 'What is the correct order of the meninges, from the outside in?',
  ['Dura mater, arachnoid mater, pia mater', 'Pia mater, arachnoid mater, dura mater', 'Arachnoid mater, dura mater, pia mater', 'Dura mater, pia mater, arachnoid mater'],
  ['The tough dura is outermost, then the arachnoid, then the delicate pia on the brain surface.', 'This is the inside-out order.', 'The dura is the outermost layer.', 'The arachnoid lies between the dura and pia.'],
  'Meninges from outside in: Dura, Arachnoid, Pia ("DAP").', NS);
q(T, 2, 'Where does cerebrospinal fluid (CSF) circulate around the brain?',
  ['In the subarachnoid space, between the arachnoid and pia', 'In the epidural space, between the skull and the dura mater', 'In the subdural space, between the dura and the arachnoid', 'Inside the blood vessels that run on the surface of the brain'],
  ['CSF flows through the ventricles and the subarachnoid space.', 'The epidural space normally holds no CSF.', 'The subdural space is a potential space, not where CSF circulates.', 'CSF is not inside blood vessels.'],
  'CSF fills the ventricles and the subarachnoid space.', NS);
q(T, 3, 'A patient with a skull fracture over the temple loses consciousness after a lucid interval. Which vessel is most likely bleeding?',
  ['The middle meningeal artery, causing an epidural hematoma', 'The bridging veins, causing a slowly growing subdural hematoma', 'The internal carotid artery, causing a large stroke in the cortex', 'The superior sagittal sinus, causing bleeding into the ventricles'],
  ['A temporal fracture can tear the middle meningeal artery; arterial blood collects above the dura (epidural), often after a lucid interval.', 'Bridging veins cause subdural hematomas, usually slower and often in older patients.', 'Carotid injury does not classically follow a temporal fracture with a lucid interval.', 'The sagittal sinus is in the midline, not over the temple.'],
  'Epidural hematoma: middle meningeal artery, lucid interval; subdural: bridging veins.', NS);
q(T, 2, 'At about which vertebral level does the spinal cord end in adults?',
  ['L1–L2', 'T6–T7', 'L4–L5', 'S1–S2'],
  ['The adult cord ends at the conus medullaris around L1–L2; below this is the cauda equina.', 'T6–T7 is mid-thoracic; the cord continues below this.', 'L4–L5 is below the cord, which is why lumbar punctures are done there.', 'The sacral level is far below the end of the cord.'],
  'The cord ends at about L1–L2; lumbar punctures are done below, at L3–L4 or L4–L5.', NS);
q(T, 2, 'During a thyroidectomy, which nerve must be protected to avoid hoarseness?',
  ['The recurrent laryngeal nerve', 'The phrenic nerve', 'The facial nerve', 'The hypoglossal nerve to the tongue'],
  ['The recurrent laryngeal nerve runs close to the thyroid and supplies most muscles of the larynx; injury causes hoarseness.', 'The phrenic nerve controls the diaphragm.', 'The facial nerve is at risk in parotid surgery.', 'The hypoglossal nerve moves the tongue.'],
  'Recurrent laryngeal nerve injury after thyroidectomy causes hoarseness (bilateral injury can block the airway).', `${F}, thyroid surgery`);
q(T, 2, 'During a parotidectomy, which nerve runs through the parotid gland and must be preserved?',
  ['The facial nerve (CN VII)', 'The trigeminal nerve (CN V)', 'The vagus nerve (CN X)', 'The optic nerve (CN II)'],
  ['The facial nerve branches within the parotid gland; injury causes facial paralysis on that side.', 'The trigeminal nerve is mainly sensory to the face.', 'The vagus runs in the carotid sheath.', 'The optic nerve is behind the eye.'],
  'The facial nerve runs through the parotid; a nerve stimulator is often used to protect it.', ENT);
q(T, 1, 'How many pairs of cranial nerves are there?',
  ['12', '31', '8', '24'],
  ['There are 12 pairs of cranial nerves.', 'There are 31 pairs of spinal nerves.', 'Eight is the number of cervical spinal nerve pairs.', 'Twenty-four is the total number of individual cranial nerves (12 pairs).'],
  '12 pairs of cranial nerves; 31 pairs of spinal nerves.', `${AP}, nervous system`);
q(T, 2, 'Which part of the brain coordinates balance and smooth movement?',
  ['The cerebellum', 'The medulla oblongata', 'The frontal lobe', 'The hypothalamus'],
  ['The cerebellum coordinates movement, posture and balance.', 'The medulla controls breathing and heart rate.', 'The frontal lobe handles planning, personality and voluntary movement.', 'The hypothalamus controls temperature, hunger and hormones.'],
  'Cerebellum = coordination and balance; medulla = vital centers.', `${AP}, brain`);
q(T, 3, 'Which nerve is compressed in carpal tunnel syndrome, and is released in a carpal tunnel release?',
  ['The median nerve', 'The ulnar nerve', 'The radial nerve', 'The musculocutaneous nerve'],
  ['The median nerve passes through the carpal tunnel under the transverse carpal ligament, which is divided in the release.', 'The ulnar nerve passes through Guyon’s canal, not the carpal tunnel.', 'The radial nerve runs on the back and thumb side of the forearm.', 'The musculocutaneous nerve supplies the front of the arm.'],
  'Carpal tunnel release divides the transverse carpal ligament to free the median nerve.', `${F}, hand surgery`);

// ───────── III.A.3.h Neurological physiology (4)
T = 'III.A.3.h';
q(T, 2, 'Which part of the brain contains the vital centers that control breathing and heart rate?',
  ['The medulla oblongata', 'The cerebellum', 'The thalamus', 'The occipital lobe'],
  ['The medulla oblongata holds the vital cardiac, vasomotor and respiratory centers.', 'The cerebellum coordinates movement.', 'The thalamus relays sensory information.', 'The occipital lobe processes vision.'],
  'The medulla oblongata controls vital functions such as breathing and heart rate.', `${AP}, brainstem`);
q(T, 2, 'What happens when the parasympathetic nervous system (for example, the vagus nerve) is stimulated?',
  ['The heart rate slows', 'The pupils dilate', 'The airways dilate', 'The blood sugar rises'],
  ['Vagal stimulation slows the heart; this is why traction on some organs can cause bradycardia.', 'Pupil dilation is sympathetic.', 'Bronchodilation is sympathetic.', 'Raised blood sugar is a sympathetic stress response.'],
  'Parasympathetic = "rest and digest" (slows the heart); sympathetic = "fight or flight".', `${AP}, autonomic nervous system`);
q(T, 3, 'After a craniotomy, rising intracranial pressure is feared. Why is it dangerous?',
  ['The skull cannot expand, so pressure compresses brain tissue and its blood supply', 'The skull expands and pushes the brain out through the incision', 'Rising pressure makes the brain produce more oxygen than it needs', 'Rising pressure lowers the body temperature to dangerous levels'],
  ['The rigid skull means extra volume (blood, swelling, CSF) raises pressure, reducing cerebral blood flow and risking herniation.', 'The adult skull does not expand.', 'Pressure reduces oxygen delivery; the brain does not produce oxygen.', 'Temperature is not the main danger.'],
  'Raised ICP reduces cerebral perfusion and can cause herniation.', `${F}, neurosurgery – intracranial pressure`);
q(T, 1, 'What is the main function of cerebrospinal fluid?',
  ['To cushion and protect the brain and spinal cord', 'To carry oxygen and glucose to the neurons of the brain', 'To produce the hormones that control growth', 'To clot blood in the vessels of the brain'],
  ['CSF cushions the brain and cord, supports them and removes waste.', 'Oxygen is carried by blood.', 'Hormones come from glands, not CSF.', 'CSF does not clot blood.'],
  'CSF cushions the CNS; it is made by the choroid plexus and absorbed by arachnoid villi.', `${AP}, CSF`);

// ───────── III.A.2.i Ophthalmic anatomy (5)
T = 'III.A.2.i';
q(T, 2, 'Which structure is removed and replaced with an intraocular lens in cataract surgery?',
  ['The clouded natural lens', 'The cornea at the front', 'The retina at the back', 'The iris around the pupil'],
  ['A cataract is a clouding of the lens; it is removed (often by phacoemulsification) and replaced with an IOL.', 'Replacing the cornea is a corneal transplant.', 'The retina is not removed.', 'The iris is preserved.'],
  'Cataract surgery removes the cloudy lens and implants an intraocular lens.', EYE);
q(T, 1, 'Which is the clear front part of the eye’s outer layer?',
  ['Cornea', 'Sclera', 'Choroid', 'Retina'],
  ['The cornea is the transparent front of the outer (fibrous) layer.', 'The sclera is the white, opaque part of the outer layer.', 'The choroid is the vascular middle layer.', 'The retina is the inner light-sensing layer.'],
  'Outer layer: cornea (clear front) and sclera (white); middle: choroid, ciliary body, iris; inner: retina.', EYE);
q(T, 2, 'Where is the aqueous humor produced?',
  ['The ciliary body', 'The lacrimal gland', 'The retina', 'The optic nerve'],
  ['The ciliary body makes aqueous humor, which drains through the canal of Schlemm.', 'The lacrimal gland makes tears.', 'The retina senses light.', 'The optic nerve carries visual signals.'],
  'Aqueous humor is made by the ciliary body and drains via the canal of Schlemm; blocked drainage causes glaucoma.', EYE);
q(T, 3, 'During a strabismus repair, the surgeon works on the muscles that move the eye. How many extraocular muscles move each eye?',
  ['Six', 'Four', 'Two', 'Eight'],
  ['Each eye has six extraocular muscles: four recti and two obliques.', 'There are four recti, plus two obliques.', 'Two is too few.', 'Eight is too many.'],
  'Six extraocular muscles: superior, inferior, medial and lateral rectus, and superior and inferior oblique.', EYE);
q(T, 2, 'Which layer of the eye contains the photoreceptors (rods and cones)?',
  ['The retina', 'The choroid', 'The sclera', 'The conjunctiva'],
  ['The retina is the inner layer with rods and cones.', 'The choroid supplies blood to the retina.', 'The sclera is the protective white coat.', 'The conjunctiva lines the eyelids and covers the sclera.'],
  'The retina holds the rods (dim light) and cones (color).', EYE);

// ───────── III.A.3.i Ophthalmic physiology (2)
T = 'III.A.3.i';
q(T, 3, 'During strabismus surgery, traction on an eye muscle suddenly slows the patient’s heart rate. What is this called?',
  ['The oculocardiac reflex', 'The Cushing reflex', 'The baroreceptor reflex', 'The gag reflex'],
  ['Pressure on the globe or traction on extraocular muscles triggers a vagal response that slows the heart.', 'The Cushing reflex is hypertension with bradycardia from raised ICP.', 'The baroreceptor reflex responds to blood pressure changes.', 'The gag reflex is triggered in the throat.'],
  'Oculocardiac reflex: eye traction → vagal bradycardia; the surgeon stops traction.', EYE);
q(T, 2, 'What is the main problem in glaucoma?',
  ['Raised intraocular pressure that damages the optic nerve', 'Clouding of the lens that blurs the vision', 'Detachment of the retina from the choroid', 'Inflammation of the conjunctiva and lids'],
  ['Glaucoma is optic nerve damage, usually from raised intraocular pressure due to poor aqueous drainage.', 'Lens clouding is a cataract.', 'That is retinal detachment.', 'That is conjunctivitis or blepharitis.'],
  'Glaucoma: raised IOP damaging the optic nerve; treated with drops, laser or drainage surgery.', EYE);

// ───────── III.A.2.j Otorhinolaryngology anatomy (6)
T = 'III.A.2.j';
q(T, 1, 'Which bones are the ossicles of the middle ear?',
  ['Malleus, incus and stapes', 'Cochlea, vestibule and canals', 'Maxilla, mandible and hyoid', 'Ethmoid, sphenoid and vomer'],
  ['The malleus (hammer), incus (anvil) and stapes (stirrup) carry sound to the inner ear.', 'These are parts of the inner ear.', 'These are facial and neck bones.', 'These are skull and nasal bones.'],
  'Ossicles: malleus, incus, stapes; a stapedectomy treats otosclerosis.', ENT);
q(T, 2, 'What does the eustachian (auditory) tube connect?',
  ['The middle ear and the nasopharynx', 'The outer ear and the middle ear', 'The inner ear and the brain', 'The nasal cavity and the maxillary sinus'],
  ['The eustachian tube links the middle ear to the nasopharynx and equalizes pressure.', 'The tympanic membrane separates the outer and middle ear.', 'The vestibulocochlear nerve connects the inner ear to the brain.', 'Sinus ostia connect the sinuses to the nose.'],
  'The eustachian tube equalizes middle-ear pressure; blockage leads to fluid and infection.', ENT);
q(T, 2, 'Which is the only complete ring of cartilage in the airway?',
  ['The cricoid cartilage', 'The thyroid cartilage', 'The tracheal rings', 'The epiglottis'],
  ['The cricoid is a complete ring below the thyroid cartilage; it is pressed during cricoid pressure.', 'The thyroid cartilage is open at the back.', 'Tracheal rings are C-shaped, open at the back.', 'The epiglottis is a leaf-shaped flap.'],
  'The cricoid cartilage is the only complete ring; cricoid pressure compresses the esophagus behind it.', ENT);
q(T, 2, 'Which structures are removed in an adenoidectomy?',
  ['The pharyngeal tonsils in the nasopharynx', 'The palatine tonsils at the sides of the throat', 'The lingual tonsils at the base of the tongue', 'The lymph nodes along the side of the neck'],
  ['The adenoids are the pharyngeal tonsils, high in the nasopharynx.', 'Palatine tonsils are removed in a tonsillectomy.', 'Lingual tonsils are at the tongue base.', 'Neck lymph nodes are removed in a neck dissection.'],
  'Adenoids = pharyngeal tonsils; tonsillectomy removes the palatine tonsils.', ENT);
q(T, 1, 'Which is the largest of the paranasal sinuses?',
  ['The maxillary sinus', 'The frontal sinus', 'The ethmoid sinus', 'The sphenoid sinus'],
  ['The maxillary sinuses, in the cheekbones, are the largest.', 'The frontal sinuses are above the eyes.', 'The ethmoid sinuses are small air cells between the eyes.', 'The sphenoid sinus is deep behind the nose.'],
  'Paranasal sinuses: maxillary (largest), frontal, ethmoid, sphenoid.', ENT);
q(T, 3, 'Which part of the inner ear is responsible for balance?',
  ['The semicircular canals and vestibule', 'The cochlea and its organ of Corti', 'The tympanic membrane and ossicles', 'The external auditory canal'],
  ['The semicircular canals and vestibule sense head movement and position.', 'The cochlea is for hearing.', 'The eardrum and ossicles transmit sound.', 'The external canal carries sound to the eardrum.'],
  'Inner ear: cochlea for hearing; vestibule and semicircular canals for balance.', ENT);

// ───────── III.A.3.j Otorhinolaryngology physiology (2)
T = 'III.A.3.j';
q(T, 3, 'After a total thyroidectomy, a patient develops tingling around the mouth and muscle cramps. What is the likely cause?',
  ['Low calcium because the parathyroid glands were injured or removed', 'High calcium because the thyroid hormone level has suddenly fallen', 'Low potassium because of fluid lost through the neck drain', 'Low glucose because the patient has been NPO since midnight'],
  ['The parathyroids lie behind the thyroid; injury lowers parathyroid hormone and calcium, causing tingling and tetany.', 'Calcium falls, not rises, in this case.', 'This picture is typical of hypocalcemia, not hypokalemia.', 'Low glucose does not typically cause perioral tingling and tetany.'],
  'Post-thyroidectomy hypocalcemia comes from parathyroid injury (watch for tingling and tetany).', `${F}, thyroid surgery`);
q(T, 2, 'Why do children with repeated middle ear infections often have tubes placed in the eardrum (myringotomy with tubes)?',
  ['To ventilate the middle ear and let fluid drain out', 'To widen the outer ear canal so wax can drain out', 'To replace the ossicles that have been damaged', 'To deliver antibiotics directly into the cochlea'],
  ['Tubes bypass a poorly working eustachian tube, ventilating the middle ear and draining fluid.', 'The outer canal is not the problem.', 'The ossicles are not replaced.', 'Tubes do not deliver drugs to the cochlea.'],
  'Tympanostomy tubes ventilate the middle ear when the eustachian tube is not working well.', ENT);

write('anatomy-b4');
