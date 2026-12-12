import { robotChoices } from './robots.js';

// Each completion, mission pointer and draft has its own key. An older tab can
// update one of them without writing a stale copy of another course or mission.
export const LEGACY_KEY = 'robotscool.progress.v1';
const PREFIX = 'robotscool.progress.v2:';
const ACTIVE_KEY = PREFIX + 'active';
const IMPORT_KEY = PREFIX + 'legacy';
const MAX_RECORD = 16_384;
const MAX_ID = 200;
export const MAX_DRAFT = 8_192;
const MAX_TAB_DRAFT = 32_768;

function idsInOrder(missions, raw) {
  let saved;
  try {
    saved = JSON.parse(raw);
  } catch {
    // A truncated legacy record is equivalent to starting at the first mission.
  }
  const completed = [];
  if (Array.isArray(saved?.completed)) {
    const ids = new Set(saved.completed);
    for (const mission of missions) {
      if (!ids.has(mission.id)) break;
      completed.push(mission.id);
    }
  }
  const frontier = Math.min(completed.length, missions.length - 1);
  const index = missions.findIndex(mission => mission.id === saved?.current);
  return {
    current: missions[index >= 0 && index <= frontier ? index : frontier].id,
    completed,
  };
}

export function createProgressStore(series, storage) {
  const first = series[0];
  const courses = new Map(series.map(course => [course.id, course]));
  // Earlier releases only saved Field Crew in the legacy record. Its
  // mission IDs must never be interpreted as progress on the new path.
  const field = courses.get('field') ?? first;
  const memory = new Map();
  const unsaved = new Set();
  const backend = () => storage === undefined ? globalThis.localStorage : storage;

  function get(key, limit, invalid = null) {
    if (!unsaved.has(key)) {
      try {
        const raw = backend().getItem(key);
        const safe = typeof raw === 'string' && raw.length > limit ? invalid : raw;
        memory.set(key, safe);
      } catch {
        // The last value remains usable when a browser disables storage.
      }
    }
    return memory.get(key) ?? null;
  }

  function put(key, value, tabOnly = false) {
    memory.set(key, value);
    unsaved.add(key);
    if (tabOnly) return false;
    try {
      if (value === null) backend().removeItem(key);
      else backend().setItem(key, value);
      unsaved.delete(key);
      return true;
    } catch {
      return false;
    }
  }

  const courseKey = course => PREFIX + 'course:' + encodeURIComponent(course.id) + ':';
  function missionKey(course, kind, index) {
    return courseKey(course) + kind + ':' + encodeURIComponent(course.missions[index].id);
  }

  // Snapshot v4 once. The old build may remain open in another tab. Later v4
  // saves must not move a v5 learner or overwrite newly completed missions.
  if (get(IMPORT_KEY, MAX_RECORD, '') === null) {
    const imported = idsInOrder(field.missions, get(LEGACY_KEY, MAX_RECORD));
    put(IMPORT_KEY, JSON.stringify(imported));
  }

  function readCourse(course) {
    const imported = course === field ? idsInOrder(course.missions, get(IMPORT_KEY, MAX_RECORD)) : null;
    const completed = [];
    for (let i = 0; i < course.missions.length; i++) {
      if (i >= (imported?.completed.length ?? 0) && get(missionKey(course, 'done', i), 1) !== '1') break;
      completed.push(i);
    }
    const frontier = Math.min(completed.length, course.missions.length - 1);
    const position = get(courseKey(course) + 'current', MAX_ID, '');
    const currentId = position ?? imported?.current ?? course.missions[0].id;
    const index = course.missions.findIndex(mission => mission.id === currentId);
    return {current: index >= 0 && index <= frontier ? index : frontier, completed};
  }

  function validIndex(course, index) {
    return !!course && Number.isInteger(index) && index >= 0 && index < course.missions.length;
  }

  return {
    read() {
      const active = get(ACTIVE_KEY, MAX_ID);
      const progress = Object.fromEntries(series.map(course => [course.id, readCourse(course)]));
      const fallback = progress[field.id].completed.length ? field : first;
      return {
        activeSeries: courses.has(active) ? active : fallback.id,
        courses: progress,
      };
    },
    select(seriesId, index) {
      const course = courses.get(seriesId);
      if (!course) return false;
      let saved = true;
      if (index !== undefined) {
        if (!validIndex(course, index) || index > readCourse(course).completed.length) return false;
        saved = put(courseKey(course) + 'current', course.missions[index].id);
      }
      return put(ACTIVE_KEY, seriesId) && saved;
    },
    complete(seriesId, index) {
      const course = courses.get(seriesId);
      if (!validIndex(course, index) || index > readCourse(course).completed.length) return false;
      return put(missionKey(course, 'done', index), '1');
    },
    robot(seriesId, index) {
      const course = courses.get(seriesId);
      if (!validIndex(course, index)) return null;
      const options = robotChoices(seriesId, course.missions[index]);
      const choice = get(missionKey(course, 'robot', index), 24);
      if (options.includes(choice)) return choice;
      const preferred = get(courseKey(course) + 'robotDefault', 24);
      return options.includes(preferred) ? preferred : options[0];
    },
    setRobot(seriesId, index, robot, remember = false) {
      const course = courses.get(seriesId);
      if (!validIndex(course, index) || !robotChoices(seriesId, course.missions[index]).includes(robot)) return false;
      const saved = put(missionKey(course, 'robot', index), robot);
      return remember ? put(courseKey(course) + 'robotDefault', robot) && saved : saved;
    },
    draft(seriesId, index) {
      const course = courses.get(seriesId);
      return validIndex(course, index) ? get(missionKey(course, 'draft', index), MAX_DRAFT) : null;
    },
    setDraft(seriesId, index, text) {
      const course = courses.get(seriesId);
      if (!validIndex(course, index) || typeof text !== 'string') return false;
      // Programs past the editor's execution limit can still be corrected. Very
      // large pastes are bounded in memory, leaving the prior disk copy intact.
      return put(missionKey(course, 'draft', index), text.slice(0, MAX_TAB_DRAFT), text.length > MAX_DRAFT);
    },
    clearDraft(seriesId, index) {
      const course = courses.get(seriesId);
      return validIndex(course, index) && put(missionKey(course, 'draft', index), null);
    },
    blocks(seriesId, index) {
      const course = courses.get(seriesId);
      if (!course?.missions[index]?.blocks) return null;
      try {
        const data = JSON.parse(get(missionKey(course, 'blocks', index), MAX_RECORD));
        return data && typeof data === 'object' && !Array.isArray(data) ? data : null;
      } catch {
        return null;
      }
    },
    setBlocks(seriesId, index, snapshot) {
      const course = courses.get(seriesId);
      if (!course?.missions[index]?.blocks || typeof snapshot !== 'object' || Array.isArray(snapshot)) return false;
      try {
        const raw = snapshot === null ? null : JSON.stringify(snapshot);
        return !(raw?.length > MAX_RECORD) && put(missionKey(course, 'blocks', index), raw);
      } catch {
        return false;
      }
    },
    answer(seriesId, index) {
      const course = courses.get(seriesId);
      const options = course?.missions[index]?.quiz?.options;
      if (!options) return '';
      const value = get(missionKey(course, 'answer', index), MAX_ID);
      return options.some(option => option.id === value) ? value : '';
    },
    setAnswer(seriesId, index, value) {
      const course = courses.get(seriesId);
      const options = course?.missions[index]?.quiz?.options;
      if (!options || (value !== '' && !options.some(option => option.id === value))) return false;
      return put(missionKey(course, 'answer', index), value || null);
    },
    isStorageKey(key) {
      return key === null || (typeof key === 'string' && key.startsWith(PREFIX));
    },
  };
}
