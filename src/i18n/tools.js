import { locale } from './index.js';

// The paired lessons can also run on a single robot plus a powered clamp.
// Only adapt instructions shown to learners, never their code or tool IDs.
// Azerbaijani case endings change with the noun, so match complete words.
const clamp = {
  qol: 'sıxac', qolu: 'sıxacı', qolun: 'sıxacın', qolla: 'sıxacla', qola: 'sıxaca',
  qolda: 'sıxacda', qoldan: 'sıxacdan', qoldadır: 'sıxacdadır',
};
const tool = {
  qol: 'alət', qolu: 'aləti', qolun: 'alətin', qolla: 'alətlə', qola: 'alətə',
  qolda: 'alətdə', qoldan: 'alətdən', qoldadır: 'alətdədir', qollu: 'alətli',
  qollar: 'alətlər', qolları: 'alətləri', qolların: 'alətlərin',
};

export function clampInstructions(value) {
  if (locale === 'az') {
    return value.replace('İki qolla tanış ol', 'Sol və sağ alətlə tanış ol')
      .replace('iki OpenArm robotu ilə', 'robot və sıxacla')
      .replace('OpenArm məşq yastıqçasını', 'Robotun məşq yastıqçasını')
      .replace('OpenArm robotunda', 'Burada').replace('Bir OpenArm əmri', 'Bir əmr')
      .replace('Bələdçidəki OpenArm əmrlərindən', 'Bələdçidəki əmrlərdən')
      .replace(/(?<!\p{L})([Ss]ol |[Ss]ağ )?([Qq]ol\p{L}*)(?!\p{L})/gu, (match, side, noun) => {
        if (side?.toLocaleLowerCase('az') === 'sağ ') return match;
        const translated = (side ? clamp : tool)[noun.toLocaleLowerCase('az')];
        if (!translated) return match;
        return (side ?? '') + (noun.startsWith('Q')
          ? translated[0].toLocaleUpperCase('az') + translated.slice(1) : translated);
      });
  }
  return value.replace('Meet the two arms', 'Meet Left and Right')
    .replace('OpenArm pair', 'robot and clamp').replace('OpenArm practice', 'robot practice')
    .replace('On OpenArm,', 'Here,').replace('one OpenArm action', 'one action')
    .replace('an OpenArm command', 'a command')
    .replace(/\bleft arm\b/gi, 'left clamp').replace(/\ban arm\b/g, 'a tool')
    .replace(/\btwo-arm\b/g, 'two-tool').replace(/\barms\b/g, 'tools').replace(/\barm\b(?! and clamp)/g, 'tool');
}
