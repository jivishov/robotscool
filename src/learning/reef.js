import { tr } from '../i18n/index.js';
import { missingReadings, complete, deliveryCount } from '../sim/reef/model.js';
import { surveys, handle } from '../sim/reef/sites.js';

const brace = name=>'move("left", "'+name+'")\ngrip("left")';
const handles='with parallel():\n    move("left", "handle")\n    move("right", "handle")\ngrip("left")';
const lessons=[
  {
    concept:tr('Compare readings'),
    brief:tr('A storm knocked out Beacon Reef’s radio. The buoy needs a cell with at least 12 volts. Run the starter, compare the readings and fit the charged cell.'),
    goals:[tr('Read both cells.'), tr('Hold the rail with Left and lift a good cell with Right.'), tr('Place the cell in the socket.')],
    starter:'read("blue")\nread("gold")\n'+brace('rail')+'\n# Which cell has ≥12 V?\n# Lift it to the socket.',
    hints:[
      tr('Run the first four lines. The sensor panel under the ocean shows the voltage of each cell.'),
      tr('Use move("right", "gold") or move("right", "blue") to choose a cell. Then use lift("right").'),
      tr('Once Right holds the cell, add move("right", "socket") and place("right") on separate lines.'),
    ],
    success:tr('The buoy is transmitting. A voltage check kept the flat cell out of the radio.'),
  },
  {
    concept:tr('Loops and lists'),
    brief:tr('Rain washed soil into the bay. A high turbidity reading means cloudy water. Check three samples and save the one above 8 NTU in the cooler.'),
    goals:[tr('Measure pier, inlet and reef.'), tr('Hold the lid and lift the cloudy vial.'), tr('Place it in the cooler.')],
    starter:'sites = ["pier", "inlet", "reef"]\nfor site in sites:\n    read(site)\n\n'+brace('lid')+'\n# Choose one vial after the loop.',
    hints:[
      tr('A loop repeats its indented lines once for each name in the list. Run it and find the one reading above 8.'),
      tr('Line up Right with the site name that has the highest reading, then lift the vial by its cap.'),
      tr('Keep the delivery outside the loop. After lift("right"), move Right to "cooler" and place the vial.'),
    ],
    success:tr('The cloudy vial is in the cooler. Turbidity tells you how much light the particles scatter. The sample can help identify the source.'),
  },
  {
    concept:tr('Safety margins'),
    brief:tr('A lost fishing net can trap wildlife. Carry both ends over the rocky ridge into the bin. Allow 20 mm above the ridge and stay within the hoist’s 130 mm limit.'),
    goals:[tr('Measure the ridge.'), tr('Take both handles and lift with 20 mm to spare.'), tr('Lower both ends into the bin.')],
    starter:'height = read("ridge")\n'+handles+'\n# Debug the lift. Where is the margin?\nlift("both", height)\nmove("both", "bin")\nplace("both")',
    hints:[
      tr('The scanner measures the tallest rock under the net. Lifting by exactly that height risks a snag.'),
      tr('Add the safety margin to the measured value. Use the variable so the same program can clear a taller ridge.'),
      tr('Replace the lift line with lift("both", height + 20). Test it on the other survey too.'),
    ],
    success:tr('The net cleared the ridge. Measuring before lifting protects the reef when the rock height changes.'),
  },
  {
    concept:tr('Ranges'),
    brief:tr('A survey camera needs enough light to photograph the coral tile. Choose a shelf with a light reading of 80 to 140 µmol/m²/s. Both endpoints count.'),
    goals:[tr('Read the light at west, arch and east.'), tr('Steady the rack and lift the tile by its handle.'), tr('Place the tile on a shelf in range.')],
    starter:'for site in ["west", "arch", "east"]:\n    light = read(site)\n    # Test the lower and upper limits.\n\n'+brace('rack')+'\nmove("right", "tile")\nlift("right")\n# Move to the chosen shelf and place.',
    hints:[
      tr('One shelf is too dim and one is too bright. PAR measures light in the band used for photosynthesis.'),
      tr('Try if light >= 80: inside the loop. Inside that block, test if light <= 140: and save the site.'),
      tr('Under both tests, indent shelf = site. After the lift, use move("right", shelf) and place("right").'),
    ],
    success:tr('The camera sees the tile clearly. Testing both ends of a range avoids losing detail in shadow or glare.'),
  },
  {
    concept:tr('Check a repair'),
    brief:tr('The intake screen is clogged. Record the flow, park the old screen in the tray and fit the spare. A working intake delivers at least 5 liters per minute.'),
    goals:[tr('Read intake flow before the repair.'), tr('Hold the gate and swap the screen for the spare.'), tr('Read intake again to verify the repair.')],
    starter:'before = read("intake")\n'+brace('gate')+'\nmove("right", "screen")\nlift("right")\n# Park the screen and install the spare.\n# Read the flow again.',
    hints:[
      tr('The two screens must never share a slot. Clear the blocked one before reaching for the spare.'),
      tr('Move Right to "tray" and place the screen. Move to "spare", lift, then carry it to "intake".'),
      tr('After placing the spare, use after = read("intake"). Open the run log to compare the two readings.'),
    ],
    success:tr('Flow restored and measured. The two readings in the run log show what changed after the repair.'),
  },
  {
    concept:tr('If and else'),
    brief:tr('Three pieces of debris need a ride to shore. The light basket takes items under 50 grams. Use the reinforced heavy basket for everything else.'),
    goals:[tr('Steady the rail and read each mass.'), tr('Put lighter items in light.'), tr('Put items of 50 g or more in heavy.')],
    starter:brace('rail')+'\nfor item in ["cap", "loop", "float"]:\n    mass = read(item)\n    move("right", item)\n    lift("right")\n    if mass > 50:\n        move("right", "heavy")\n    else:\n        move("right", "light")\n    place("right")',
    hints:[
      tr('Run the program. Which item ends up over the wrong basket? Look closely at the exact boundary mass.'),
      tr('The greater-than sign skips the threshold itself. The reinforced basket must also take items weighing exactly 50 g.'),
      tr('Change the test to if mass >= 50: and leave place("right") inside the loop, outside the two branches.'),
    ],
    success:tr('Both baskets are packed. You used one decision for every object, including the exact cutoff.'),
  },
  {
    concept:tr('Level transport'), shortTitle:tr('Reef sounds'),
    brief:tr('A hydrophone records underwater sound. Pick a site with a slope of 5 degrees or less so the recorder stays upright. Keep its two handles level during transport.'),
    goals:[tr('Survey west and east.'), tr('Lift the recorder with both grips.'), tr('Land at a site no steeper than 5°.')],
    starter:'for site in ["west", "east"]:\n    slope = read(site)\n    # Save the flatter site.\n\n'+handles+'\n# Carry and set down the recorder.',
    hints:[
      tr('The slope sensor reports degrees. Save the site that passes the tilt limit with a condition inside the loop.'),
      tr('Under if slope <= 5: store landing = site on the next indented line. The two approaches run at the same time.'),
      tr('After grip, add lift("both"), move("both", landing) and place("both") on separate lines.'),
    ],
    success:tr('The recorder is stable. A firm installation helps separate the sound of the reef from bumps and scraping.'),
  },
  {
    concept:tr('Recovery challenge'),
    brief:tr('Bring back the storm recordings. Pack the pod below 40% relative humidity, then carry the loaded case over the ridge with 20 mm to spare. Verify the download at the dock.'),
    goals:[tr('Read both pods and pack the dry one in the socket.'), tr('Lift the case over the measured ridge and land at dock.'), tr('Read dock to confirm 100% transfer.')],
    starter:'for pod in ["blue", "gold"]:\n    humidity = read(pod)\n    # Save the dry pod.\nheight = read("ridge")\n'+brace('handle')+'\n# Load the socket, then take the other handle.\n# Deliver the case. Check the download.',
    hints:[
      tr('Use if humidity < 40: in the loop and save the qualifying pod. Keep Left on the handle until the case reaches the dock.'),
      tr('Use Right to lift the dry pod and place it in "socket". Move Right to "handle". Lift both with height + 20.'),
      tr('Carry both to "dock", call place("both") and finish with read("dock"). A full transfer reads 100%.'),
    ],
    success:tr('Download complete. You compared humidity, packed the recorder, protected the load and checked that the data arrived.'),
  },
];

function reference(m) {
  const example=Object.keys(m.sensors)[0];
  const values=Object.keys(m.items);
  const deck=m.brace?.name ?? 'handle';
  const load=m.carrier;
  const ports=Object.keys(m.ports).join(', ');
  const sensors=Object.keys(m.sensors).join(', ');
  return [
    ['value = read("'+example+'")',tr('Save a number. Sensors here include {sensors}. See readings below the scene.', {sensors})],
    ['move("left", "'+deck+'")',tr('Line up the left grip.')],
    ['grip("left")',tr('Hold the {deck} while Right works.', {deck})],
    ...(!values.length?[]:[
      ['move("right", "'+values[0]+'")',tr('Approach an item. Choose from {items}.', {items: values.join(', ')})],
      ['lift("right")',tr('Pinch the lifting cap and raise the item.')],
      ['move("right", "'+Object.keys(m.ports)[0]+'")',tr('Carry to a destination. Choose from {ports}.', {ports})],
      ['place("right")',tr('Lower the item into position and let go.')],
    ]),
    ...(!load?[]:[
      ['move("right", "handle")',tr('Bring Right to the other end.')],
      [m.clearance?'lift("both", height + 20)':'lift("both")',m.clearance?tr('Save height with read("ridge") first. Lift the base 65 to 130 mm above deck.'):tr('Take the other handle and lift the load level.')],
      ['move("both", "'+Object.keys(load.sites)[0]+'")',tr('Carry to {sites}.', {sites: Object.keys(load.sites).join(' ' + tr('or') + ' ')})],
      ['place("both")',tr('Lower the carrier and let go together.')],
      ['with parallel():',tr('Indent one approach for each side to start them together.')],
    ]),
    ...(Object.keys(m.sensors).length<2?[]:[
      ['for site in ["'+Object.keys(m.sensors).slice(0,2).join('", "')+'"]:',tr('Repeat the indented lines for each name.')],
      ['if value >= 10:',tr('Compare numbers with <, <=, >, >=, == or !=. Indent the commands that depend on the answer.')],
      ['else:',tr('Run the next indented block if the test was false.')],
    ]),
  ];
}

export const REEF_SERIES={
  id:'reef',title:tr('Reef Rescue'),
  summary:tr('Read ocean sensors and repair a reef station after a storm.'),
  intro:tr('A storm has silenced Beacon Reef. Take the controls of a subsea robot. Use live readings to repair instruments, remove debris and recover the storm recordings.'),
  endingTitle:tr('Beacon Reef online'),
  ending:tr('The net is gone. The hydrophone is listening. Your buoy has sent the storm recordings to the coastal science team.'),
  missions:surveys.map((m,i)=>({...lessons[i],id:m.id,title:m.name,mode:'python',objective:lessons[i].brief,
    reference:reference(m),scene:{setting:'reef',openarm:m.id}})),
};

export function reefCue(state) {
  const {mission:m,at}=state;
  if (complete(state)) return null;
  const sensor=missingReadings(state)[0];
  const verify=!!m.verify && (m.carrier?state.landed:deliveryCount(state)===m.deliveries);
  if (verify) return {message:tr('Measure {site} again to verify the result.', {site: m.verify})};
  if (sensor && m.id!=='reef-sort') return {message:tr('Read the {sensor} sensor and compare it with the goal.', {sensor})};
  if (!state.braced) {
    const name=m.brace?.name ?? 'handle';
    return {arm:'left',target:m.brace?.point ?? handle(m.carrier,'left'),label:tr('Hold {name}', {name}),
      message:at.left?tr('Close the left grip with grip("left").'):tr('Steady the {name} with Left.', {name})};
  }
  if (state.cargo) {
    const port=at.right;
    if (Object.hasOwn(m.ports,port)) return {message:tr('Use place("right") to lower the {item}.', {item: state.cargo})};
    return {message:tr('Carry the {item} to its destination with Right.', {item: state.cargo})};
  }
  if (deliveryCount(state)<m.deliveries)
    return {message:at.right && Object.hasOwn(m.items,at.right)?tr('Lift with Right while Left holds steady.'):tr('Choose the next item and line up Right above it.')};
  if (state.flying) return {message:at.right==='handle'?tr('Carry the load with both grips.'):tr('Set it down with place("both").')};
  return {arm:'right',label:tr('Right handle'),target:handle(m.carrier,'right'),
    message:at.right==='handle'?tr('Use lift("both") with the required clearance.'):tr('Approach the other handle with Right.')};
}

export function checkReefMission(id,{state}={}) {
  const lesson=REEF_SERIES.missions.find(m=>m.id===id);
  if (!lesson) throw new RangeError(tr('Unknown reef mission: {id}', {id}));
  const cell=state?.openarm?.mission?.id===id ? state.openarm:null;
  let marks=[];
  if (cell) {
    const {mission:m,landed,flying,verified,delivered,cargo}=cell;
    const measured=!missingReadings(cell).length;
    const placed=deliveryCount(cell)===m.deliveries;
    if (id==='reef-return') marks=[placed,landed,verified];
    else if (id==='reef-filter') marks=[measured,placed,verified];
    else if (id==='reef-sort') marks=[measured,...['light','heavy'].map(port=>
      Object.keys(m.items).filter(item=>(m.sensors[item].values[cell.variant]>=50)===(port==='heavy')).every(item=>delivered[item]===port))];
    else marks=[measured,m.carrier ? flying || landed : !!cargo || placed,m.carrier ? landed:placed];
  }
  const criteria=lesson.goals.map((label,i)=>({label,met:!!marks[i]}));
  const passed=cell?.status==='complete' && complete(cell) && criteria.every(mark=>mark.met);
  const message=passed?lesson.success:cell?.error ?? (cell && reefCue(cell)?.message) ?? tr('Run your program to test it at the station.');
  return {criteria,passed,message};
}
