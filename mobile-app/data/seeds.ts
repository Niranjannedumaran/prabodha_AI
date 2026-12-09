import type { Stream } from '../store/AppContext';
import { streamLabels } from '../theme/tokens';

export interface Message {
  id: string;
  senderId: string;
  senderName: string;
  text: string;
  time: string;
  kind?: 'text' | 'system' | 'poll' | 'event';
  poll?: { options: string[]; votes: number[] };
}

export interface Conversation {
  id: string;
  kind: 'dm' | 'group' | 'community';
  name: string;
  unread: number;
  lastMessage: string;
  lastTime: string;
  members?: number;
  online?: number;
  messages: Message[];
}

const S = (id: string, senderId: string, senderName: string, text: string, time: string, kind?: Message['kind']): Message =>
  ({ id, senderId, senderName, text, time, kind });

export function seedConversations(stream: Stream): Conversation[] {
  const label = streamLabels[stream];
  return [
    {
      id: 'dm-priya', kind: 'dm', name: 'Priya Sharma', unread: 2,
      lastMessage: 'Board minutes file notes — can you review?', lastTime: '10:24 AM',
      messages: [
        S('1', 'me', 'You', `Hey! Ready for today's ${label} block?`, '9:58 AM'),
        S('2', 'm1', 'Priya Sharma', 'Finished the block — flashcards done. Evening revision circle?', '10:20 AM'),
        S('3', 'me', 'You', 'In! Sending the case-reading notes now', '10:22 AM'),
        S('4', 'm1', 'Priya Sharma', 'Board minutes file notes — can you review?', '10:24 AM'),
      ],
    },
    {
      id: 'grp-daily', kind: 'group', name: 'Daily 15m Accountability Circle', unread: 4,
      lastMessage: 'Sneha: Day 12 complete — 4/4 check-ins this week', lastTime: '11:05 AM',
      members: 142, online: 38,
      messages: [
        S('g1', 'm3', 'Sneha Kulkarni', 'Morning check-in! Post your 15-min goal 👇', '7:00 AM', 'system'),
        S('g2', 'm1', 'Priya Sharma', 'Goal: Board Meeting Minutes practice + 20 MCQs', '7:12 AM'),
        S('g3', 'm9', 'Divya Reddy', 'Day 12 complete — 4/4 check-ins this week 🔥', '11:05 AM'),
      ],
    },
    {
      id: 'comm-main', kind: 'community', name: `${label} Community`, unread: 7,
      lastMessage: 'Ananya: Just switched streams — this hub is well-paced', lastTime: '8:15 AM',
      members: 1284, online: 132,
      messages: [
        S('c1', 'm5', 'Ananya Iyer', `Just switched my stream to ${label}. The study blocks are well-paced.`, '8:02 AM'),
        S('c2', 'm3', 'Sneha Kulkarni', 'Pair each block with the flashcards — doubles retention', '8:10 AM'),
        S('c3', 'm8', 'Vikram Singh', 'Weekly live doubt session this Saturday 6 PM', '8:15 AM', 'system'),
        { id: 'c4', senderId: 'm8', senderName: 'Vikram Singh', time: '8:20 AM', kind: 'poll', text: 'Best time for Saturday doubt session?', poll: { options: ['6 PM', '7 PM', '8 PM'], votes: [12, 8, 5] } },
      ],
    },
    {
      id: 'grp-mock', kind: 'group', name: 'Mock Test & Peer Review Guild', unread: 0,
      lastMessage: 'Vikram: New debrief thread for Mock 7 is live', lastTime: '9:48 AM',
      members: 89, online: 21,
      messages: [
        S('k1', 'm8', 'Vikram Singh', 'New debrief thread for Mock 7 is live', '9:30 AM'),
        S('k2', 'm2', 'Arjun Mehta', 'Scored 71%. Governance section needs work', '9:42 AM'),
      ],
    },
  ];
}

export const members = [
  { id: 'm1', name: 'Priya Sharma', status: 'online' },
  { id: 'm2', name: 'Arjun Mehta', status: 'studying' },
  { id: 'm3', name: 'Sneha Kulkarni', status: 'online' },
  { id: 'm8', name: 'Vikram Singh', status: 'online' },
];
