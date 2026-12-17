import * as messages from 'blockly/msg/az';
import fixes from './az/blockly.json' with { type: 'json' };
import { translate } from './locale.js';

// Blockly 12 leaves the workspace name and several keyboard prompts in
// English. Fill those gaps before installing the language pack.
export default Object.fromEntries(
  Object.entries(messages).map(([key, text]) => [key, translate(fixes, text)])
);
