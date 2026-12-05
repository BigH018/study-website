// Run from repo root: node scripts/authoring/equipment-cards2.mjs content-batches
// Equipment flashcards, second batch (27 more → ~120). Fronts differ from equipment-cards-cloze-match.mjs.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
const OUT = process.argv[2];
const cards = [];
const c = (subtopic, kind, front, back, extra) => cards.push({ id: 'auto', category: 'equipment', subtopic, kind, front, back, ...(extra ? { extra } : {}) });

c('II.B.1', 'fact', 'Insufflator low gas-supply alarm', 'CO₂ cylinder nearly empty: change to the full spare.');
c('II.B.1', 'fact', 'Microscope light fails mid-case', 'Switch to the built-in backup lamp.');
c('II.B.1', 'fact', 'Forced-air warmer blowing cold', 'Check settings and connections; replace if still faulty. Never free-hose.');
c('II.B.1', 'fact', 'Fluid warmer reading too hot', 'Stop using it, remove the fluids, replace the unit.');
c('II.B.1', 'fact', 'Smoke evacuator not clearing plume', 'Saturated filter or blocked/disconnected tubing.');
c('II.B.1', 'fact', 'Suction tip clogging with clots', 'Clear with the stylet or by suctioning saline.');
c('II.B.1', 'fact', 'OR table won’t move', 'Power or battery, and lock settings.');
c('II.B.2', 'fact', 'After HLD of an endoscope', 'Rinse thoroughly as directed: residue can cause chemical injury (e.g. colitis).');
c('II.B.2', 'fact', 'Hinged instruments at the end of a case', 'Open box locks, disassemble, keep moist.');
c('II.B.2', 'fact', 'Powered handpieces', 'Clean per IFU; most must not be immersed or put in ultrasonic cleaners.');
c('II.B.2', 'fact', 'Blood-saturated linen', 'Leak-proof bag labeled or colored for biohazard.');
c('II.B.3', 'term', 'Lipase / amylase', 'Enzymes that break down fats / starches.');
c('II.B.3', 'fact', 'Over-soaking in enzymatic solution', 'Soil may redeposit and finishes can be damaged; follow the label time.');
c('II.B.3', 'fact', 'Lumened instruments in pre-cleaning', 'Fill and flush the lumen so solution reaches inner surfaces.');
c('II.B.4', 'fact', 'Microsurgical instruments after use', 'Kept separate in their own tray or holder; tips easily damaged.');
c('II.B.4', 'fact', 'Laparoscope after the case', 'Kept apart and protected; never under heavy instruments.');
c('II.B.5', 'fact', 'Basin of bloody instruments, no container', 'Get a proper closed container first; never carry open basins.');
c('II.B.5', 'fact', 'Soiled vs clean traffic', 'Separate routes and elevators.');
c('II.B.6', 'fact', 'Sharp tips in a tray', 'Tip protectors approved for the sterilization method.');
c('II.B.6', 'fact', 'Instruments that come apart', 'Disassemble per IFU so sterilant reaches all surfaces.');
c('II.B.6', 'fact', 'Power equipment check', 'Run it; inspect cord or battery and attachments.');
c('II.B.6', 'fact', 'Delicate scope in a mixed tray', 'Secure in its own holder away from heavy instruments.');
c('II.B.7', 'fact', 'Bowie-Dick failure', 'Non-uniform color (pale center) = trapped air; sterilizer out of service.');
c('II.B.7', 'fact', 'Superheated steam', 'Too dry: transfers heat poorly, sterilizes less well.');
c('II.B.7', 'fact', 'Basins in a steam load', 'Sterilized empty, with absorbent material between nested basins.');
c('II.B.7', 'fact', 'Device IFU vs department cycle', 'Always use a cycle that meets the device maker’s validated parameters.');
c('II.B.7', 'fact', 'Glutaraldehyde as a sterilant', 'Only with prolonged immersion (about 10 h per label).');

mkdirSync(OUT, { recursive: true });
writeFileSync(join(OUT, 'equipment-cards2.json'), JSON.stringify(cards, null, 2));
console.log(`${cards.length} cards`);
