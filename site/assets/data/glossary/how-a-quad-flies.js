/* Glossary terms introduced in chapter 3: How a quadcopter flies.
   Owner: the author of chapters/how-a-quad-flies.html. Only this chapter's author edits this file.
   Keys are lowercase-kebab ("lipo", "c-rating"); definitions are plain text, at most 25 words.
   Link a term in the chapter with <a class="term" data-term="KEY" href="../reference/glossary.html#term-KEY">Shown text</a>. */
FPV.addTerms('how-a-quad-flies', {
  'reaction-torque': { term: 'Reaction torque', def: 'The twisting force a spinning propeller puts back on its motor and frame. Two clockwise and two counter-clockwise props cancel it in hover.' },
  'momentum': { term: 'Momentum', def: 'A moving object’s tendency to keep moving. A drone that has speed keeps sliding after you level it, until drag or opposite tilt slows it.' },
  'setpoint': { term: 'Setpoint', def: 'What the flight controller is trying to achieve, such as the rotation rate your stick asks for. Error is the setpoint minus the gyro reading.' },
  'mixer': { term: 'Mixer', def: 'Flight-controller software that combines throttle and the roll, pitch and yaw corrections into a speed command for each of the four motors.' },
  'ground-effect': { term: 'Ground effect', def: 'Extra turbulence and lift near the ground, where the propellers’ downward air hits the surface and spreads out. Felt just before landing.' },
  'propwash': { term: 'Propwash', def: 'A wobble caused by the drone flying into its own disturbed air, often after a fast drop followed by punching the throttle.' },
  'prop-pitch': { term: 'Propeller pitch', def: 'How far a propeller would advance in one turn, in inches. Lower pitch is smoother and loads the motor less; higher pitch draws more current.' },
  'stator': { term: 'Stator', def: 'The fixed, coil-wound core of a brushless motor. In a code like 2207, the stator is 22 mm wide and 7 mm tall.' },
  'dshot': { term: 'DShot', def: 'The digital signal the flight controller uses to tell each ESC how fast to spin its motor. No ESC calibration is needed.' },
});
