/* Glossary terms introduced in chapter 4: Power: electricity, batteries and flight time.
   Owner: the author of chapters/power-and-batteries.html. Only this chapter's author edits this file.
   Keys are lowercase-kebab ("lipo", "c-rating"); definitions are plain text, at most 25 words.
   Link a term in the chapter with <a class="term" data-term="KEY" href="../reference/glossary.html#term-KEY">Shown text</a>. */
FPV.addTerms('power-and-batteries', {
  'watt': { term: 'Watt (W)', def: 'The unit of power: how fast energy is used. Watts equal volts times amps. A freestyle quad can use several hundred watts.' },
  'resistance': { term: 'Resistance (ohm)', def: 'How much a wire, plug or battery resists current. The energy it wastes becomes heat and a drop in voltage.' },
  'internal-resistance': { term: 'Internal resistance', def: 'Resistance inside a battery. It makes voltage sag under load, turns some energy into heat, and rises as the pack ages.', aka: ['ir'] },
  'voltage-sag': { term: 'Voltage sag', def: 'The temporary drop in battery voltage when the motors draw big current. It recovers when you ease off the throttle.', aka: ['sag'] },
  'lihv': { term: 'LiHV', def: 'A LiPo variant charged to 4.35 V per cell instead of 4.2 V, for a little more energy. Needs the right charger setting.', aka: ['high-voltage lipo'] },
  'storage-voltage': { term: 'Storage voltage', def: 'The resting voltage to leave a LiPo at when not flying for a week or more: 3.80–3.85 V per cell.' },
  'balance-charger': { term: 'Balance charger', def: 'A smart charger that also reads each cell through the balance lead and evens them out, so no cell is overcharged.' },
  'charge-rate': { term: 'Charge rate (1C)', def: 'Charging current as a multiple of capacity. At 1C a 1,500 mAh pack charges at 1.5 A, taking about an hour.', aka: ['1c'] },
  'puffing': { term: 'Puffing (swelling)', def: 'A pack that has swollen with gas. It is failing and cannot be repaired: stop using it and dispose of it safely.', aka: ['swollen pack'] },
  'short-circuit': { term: 'Short circuit', def: 'An unwanted path with almost no resistance between positive and negative. Huge current flows, causing sparks, smoke or fire.', aka: ['short'] },
  'multimeter': { term: 'Multimeter', def: 'A handheld meter that measures volts, resistance and continuity. Builders use it to check for shorts before the first power-up.' },
  'smoke-stopper': { term: 'Smoke stopper', def: 'A current limiter, often a light bulb, placed in the battery lead for the first power-up so a wiring fault does not destroy parts.' },
  'battery-profile': { term: 'Battery profile', def: 'In Betaflight 2026.6 and later, one of several saved battery set-ups on the flight controller, switchable in the app, for example LiPo and Li-ion.' }
});
