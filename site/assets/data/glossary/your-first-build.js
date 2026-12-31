/* Glossary terms introduced in chapter 15: Your first build, step by step.
   Owner: the author of chapters/your-first-build.html. Only this chapter's author edits this file.
   Keys are lowercase-kebab ("lipo", "c-rating"); definitions are plain text, at most 25 words.
   Link a term in the chapter with <a class="term" data-term="KEY" href="../reference/glossary.html#term-KEY">Shown text</a>. */
FPV.addTerms('your-first-build', {
  'aio': { term: 'AIO (all-in-one)', def: 'One board that combines the flight controller and the ESC, often with a receiver and video transmitter too. Common on tiny whoops.', aka: ['all-in-one'] },
  'soldering-iron': { term: 'Soldering iron', def: 'A hot tool that melts solder so wires and pads join into one electrical connection. FPV work needs a temperature-controlled one.' },
  'flux': { term: 'Flux', def: 'A cleaning chemical in or on solder that helps it flow onto metal. Most of the visible soldering smoke is burning flux.' },
  'tinning': { term: 'Tinning', def: 'Coating a bare wire end or a pad with a thin layer of solder before joining, so the final joint forms quickly.', aka: ['tin'] },
  'cold-joint': { term: 'Cold joint', def: 'A weak solder joint that looks dull and grainy because the solder did not melt fully. It can fail or break in a crash.' },
  'solder-bridge': { term: 'Solder bridge', def: 'Unwanted solder that joins two neighbouring pads and causes a short circuit. Remove it with flux and desoldering wick.', aka: ['bridge', 'bridges'] },
  'xt60': { term: 'XT60', def: 'A common yellow connector between the battery and the quad, rated for high current. The plus and minus sides are fixed.' },
  'awg': { term: 'AWG', def: 'American Wire Gauge, a wire-thickness scale. A smaller number means thicker wire, so 14 AWG is a thick battery lead.' },
  'low-esr-capacitor': { term: 'Low-ESR capacitor', def: 'A small can-shaped part soldered across the ESC battery pads. It absorbs voltage spikes from the motors and keeps the power clean.' },
  'bind-phrase': { term: 'Binding phrase', def: 'A word or phrase set on both ExpressLRS radio and receiver so they pair automatically. It prevents clashes; it is not a password.', aka: ['binding phrase'] },
  'arming-flag': { term: 'Arming-disabled flag', def: 'A Betaflight safety block that stops the motors from arming, such as tilt, throttle too high or no radio signal.', aka: ['arming flags'] },
  'pit-mode': { term: 'Pit mode', def: 'A video transmitter setting that cuts radio power to a minimum, for bench work and pits. It reduces heat and interference.' },
  'xt30': { term: 'XT30', def: 'A smaller cousin of the XT60 battery connector, used on light quads such as 3-inch builds. Plus and minus sides are fixed.' },
  'crsf': { term: 'CRSF', def: 'The serial protocol, or language, that ExpressLRS receivers use to send stick commands to the flight controller. Chosen in Betaflight’s Receiver tab.', aka: ['crossfire protocol'] },
  'sbus': { term: 'SBUS', def: 'An older receiver protocol. Some flight controllers reserve a pad for it, which can stop an ExpressLRS receiver from connecting.' }
});
