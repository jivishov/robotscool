import feedback from './az/feedback.json' with { type: 'json' };
import mars from './az/mars.json' with { type: 'json' };
import medical from './az/medical.json' with { type: 'json' };
import field from './az/field.json' with { type: 'json' };
import openarm from './az/openarm.json' with { type: 'json' };
import reef from './az/reef.json' with { type: 'json' };
import skills from './az/skills.json' with { type: 'json' };
import suturing from './az/suturing.json' with { type: 'json' };
import ui from './az/interface.json' with { type: 'json' };
import simulation from './az/simulation.json' with { type: 'json' };
import starters from './az/starters.json' with { type: 'json' };
import blockly from './az/blockly.json' with { type: 'json' };
import notebook from './az/notebook.json' with { type: 'json' };

export default {
  ...feedback,
  ...mars,
  ...medical,
  ...field,
  ...openarm,
  ...reef,
  ...skills,
  ...suturing,
  ...ui,
  ...simulation,
  ...starters,
  ...blockly,
  ...notebook,
};
