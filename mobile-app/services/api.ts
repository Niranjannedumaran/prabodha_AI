// API layer. The web app is fully client-side (WorkspaceContext + localStorage,
// no backend). This module mirrors that contract: typed async functions over the
// same local seed/state model, so a real backend can be swapped in later without
// touching screens.
import { seedConversations, type Conversation } from '../data/seeds';
import type { Stream } from '../store/AppContext';

const delay = (ms = 250) => new Promise((r) => setTimeout(r, ms));

export const api = {
  async getConversations(stream: Stream): Promise<Conversation[]> {
    await delay();
    return seedConversations(stream);
  },

  async sendMessage(convId: string, text: string): Promise<void> {
    await delay(120);
    void convId; void text;
  },

  async getStreamProgress(stream: Stream) {
    await delay();
    return {
      stream,
      readiness: 68,
      streakDays: 12,
      xp: 2340,
      level: 7,
      focusMinutesToday: 95,
      weeklyGoal: 300,
    };
  },

  async getSkillGaps(stream: Stream) {
    await delay();
    return [
      { skill: 'Corporate Laws', level: 72, target: 90 },
      { skill: 'Secretarial Standards', level: 55, target: 85 },
      { skill: 'Tax Laws', level: 61, target: 80 },
      { skill: 'Capital Markets', level: 48, target: 75 },
    ].filter(() => stream === 'cs' || true);
  },
};
