/* Glossary terms introduced in chapter 6: The brain: flight controllers and flight modes.
   Owner: the author of chapters/brains-and-flight-modes.html. Only this chapter's author edits this file.
   Keys are lowercase-kebab ("lipo", "c-rating"); definitions are plain text, at most 25 words.
   Link a term in the chapter with <a class="term" data-term="KEY" href="../reference/glossary.html#term-KEY">Shown text</a>. */
FPV.addTerms('brains-and-flight-modes', {
  'flight-mode': { term: 'Flight mode', def: 'How much the drone’s computer helps you: from no help at all (Acro) to flying itself (missions, return home).' },
  'stick-mode': { term: 'Stick mode', def: 'Which stick does what on your radio. Mode 2 puts throttle and yaw on the left stick; it is the usual default.' },
  'accelerometer': { term: 'Accelerometer', def: 'A sensor that feels which way is down and how the drone is pushed. It lets the flight controller know its tilt.' },
  'altitude-hold': { term: 'Altitude hold', def: 'A mode that keeps the drone at a steady height using a barometer, GPS or a downward rangefinder. It still drifts sideways.' },
  'position-hold': { term: 'Position hold', def: 'A mode where the drone brakes and stays over one spot, using GPS or a downward-looking camera. Angle mode does not do this.' },
  'optical-flow': { term: 'Optical flow', def: 'A small downward camera that watches the ground move past, so the drone can tell how far it has drifted without GPS.' },
  'barometer': { term: 'Barometer', def: 'A sensor that measures air pressure to estimate height. Gusts, heat changes and ground effect can fool it.' },
  'gnss': { term: 'GNSS', def: 'Satellite positioning in general: GPS, Galileo, GLONASS and BeiDou. People often just say “GPS”.', aka: ['gps'] },
  'compass': { term: 'Compass (magnetometer)', def: 'A sensor that finds which way the drone is facing. A badly placed or uncalibrated one is worse than none.', aka: ['magnetometer'] },
  'return-to-home': { term: 'Return to home (RTH)', def: 'An automatic flight back to the take-off point using GPS. It cannot see obstacles on the way on most FPV set-ups.', aka: ['rth'] },
  'acro-trainer': { term: 'Acro Trainer', def: 'Betaflight’s Acro with a tilt limit (20° by default) that stops a learner flipping over.' },
  'air-mode': { term: 'Air mode', def: 'A Betaflight feature that keeps full control at zero throttle, for clean dives and flips. Not a flight mode; on by default.' },
  'turtle-mode': { term: 'Turtle mode', def: 'Spins motors backwards to flip an upside-down quad onto its feet. Needs DShot motor control; risky if props are tangled.', aka: ['flip over after crash'] },
  'expo': { term: 'Expo', def: 'A setting that makes the middle of the stick gentler without changing the top turning speed at full stick.' },
  'uart': { term: 'UART', def: 'A two-wire serial port on a flight controller where a receiver, GPS or digital video system plugs in.' },
  'bec': { term: 'BEC', def: 'A voltage regulator that turns battery voltage into 5 V or 9 V for the receiver, camera or video system. Check its amp rating.' },
  'inav': { term: 'INAV', def: 'Flight-controller firmware focused on navigation: GPS hold, return home and waypoint missions. Common on fixed wings and long-range quads.' },
  'ardupilot': { term: 'ArduPilot', def: 'A very capable open-source autopilot with dozens of modes. Powerful, but a steep learning curve for beginners.' },
  'rangefinder': { term: 'Rangefinder', def: 'A small downward-facing sensor (often a laser) that measures the distance to the ground, so the drone can hold a height.' },
  'gps-spoofing': { term: 'GPS spoofing', def: 'Fake satellite signals that give a receiver a false position. Harder to notice than jamming, which simply blocks the signal.', aka: ['spoofing'] },
  'blheli-32': { term: 'BLHeli_32', def: 'Closed firmware inside many motor controllers. Its maker stopped in 2024, so it can no longer be updated.', aka: ['blheli'] },
  'dji-nsm': { term: 'DJI N / S / M', def: 'DJI’s Normal, Sport and Manual speed-and-safety presets. Only Manual is true Acro; Normal and Sport still level and hold position.', aka: ['normal sport manual'] },
});
