/* Glossary terms introduced in chapter 5: Radio, video and goggles.
   Owner: the author of chapters/radio-video-goggles.html. Only this chapter's author edits this file. */
FPV.addTerms('radio-video-goggles', {
  "rssi": { term: "RSSI", def: "Received signal strength: how loud the radio signal is at the receiver, in dBm. More negative means weaker.", aka: ["received signal strength"] },
  "link-quality": { term: "Link quality (LQ)", def: "The percentage of control packets that actually arrive. It stays near 100% and then collapses suddenly near the range limit.", aka: ["lq", "lqi"] },
  "decibel": { term: "Decibel (dB)", def: "A way to compare signal strengths. Every +3 dB doubles power and every +6 dB doubles free-space range.", aka: ["db"] },
  "dbm": { term: "dBm", def: "Radio power measured in decibels against 1 milliwatt. 0 dBm is 1 mW, 20 dBm is 100 mW, 30 dBm is 1 W." },
  "sensitivity-limit": { term: "Sensitivity limit", def: "The weakest signal a receiver can still decode. Slower packet rates can hear fainter signals, for example -108 dBm at 250 Hz.", aka: ["receiver sensitivity"] },
  "fresnel-zone": { term: "Fresnel zone", def: "A rugby-ball-shaped region around the straight line between two antennas. Keep most of it clear of ridges, trees and ground.", aka: ["fresnel"] },
  "polarisation": { term: "Polarisation", def: "The way a radio wave twists as it travels. Antennas work best when the transmitting and receiving ones match, for example both right-hand circular.", aka: ["polarization", "rhcp", "lhcp"] },
  "packet-rate": { term: "Packet rate", def: "How many control updates per second the radio sends, for example 250 Hz. Slower rates reach further; faster rates respond quicker." },
  "air-unit": { term: "Air unit", def: "In digital FPV, the matched camera and video transmitter that go on the drone and talk to one family of goggles." },
  "dvr": { term: "DVR", def: "Recording of what you saw on the goggle screen, including any breakup. Not the same as the drone’s own HD recording." },
  "ipd": { term: "IPD", def: "Interpupillary distance: the gap between your pupils in millimetres. Slim goggles must be set to match it.", aka: ["interpupillary distance"] },
  "dioptre": { term: "Dioptre", def: "The unit for lens power in glasses. Many goggles have a focus dial that corrects short or long sight within a limited range.", aka: ["diopter"] },
  "box-goggles": { term: "Box goggles", def: "Goggles with one larger screen, usually cheaper and roomy enough to wear over your own glasses.", aka: ["fatshark-style"] },
  "slim-goggles": { term: "Slim goggles", def: "Goggles with two small screens, adjustable eye spacing and a focus dial. Higher image quality, higher price.", aka: ["binocular goggles"] },
  "field-of-view": { term: "Field of view (FOV)", def: "How wide a picture looks, in degrees. Goggles show roughly 37 to 58 degrees; camera lenses are much wider.", aka: ["fov"] },
  "hdzero": { term: "HDZero", def: "A digital FPV video system that does not compress the picture, giving fixed, very low delay and analog-like “sparkles” when weak." },
  "motion-sickness": { term: "Motion sickness", def: "Nausea, sweating or dizziness when what your eyes see and what your body feels disagree. In FPV your eyes say “moving”, your body says “still”.", aka: ["cybersickness", "simulator sickness"] },
  "hall-gimbal": { term: "Hall-effect gimbal", def: "A radio stick mechanism that senses movement with magnets, with no wearing contact. More durable than potentiometer sticks.", aka: ["gimbals"] },
  "ce-mode": { term: "CE mode", def: "DJI’s Europe-style power setting. At 5.8 GHz it limits video to 25 mW, the level India clearly allows.", aka: ["ce"] },
  "rxloss": { term: "RXLOSS", def: "The on-screen warning that the drone has received nothing from your radio for more than a tenth of a second." },
});
