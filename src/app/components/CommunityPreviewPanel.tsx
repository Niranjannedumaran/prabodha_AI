import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Calendar,
  CheckCheck,
  Flame,
  Flag,
  Hash,
  Heart,
  MessageSquare,
  Megaphone,
  MessageCircle,
  Search,
  Send,
  Trophy,
  Users,
} from 'lucide-react';
import { useWorkspace } from '../../context/WorkspaceContext';
import { ACADEMIC_STREAMS } from '../../data/streamsData';
import { Badge, Card } from '../../components/ui/DisplayPrimitives';
import { Button } from '../../components/ui/Button';

interface CommunityPost {
  id: string;
  author: string;
  role: string;
  time: string;
  target: string; // 'ch:<channelId>' or 'grp:<groupId>'
  content: string;
  likes: number;
  comments: number;
}

type CommunityView = { kind: 'channel' | 'group' | 'dm'; id: string };

const chKey = (id: string) => `ch:${id}`;
const grpKey = (id: string) => `grp:${id}`;
const dmKey = (id: string) => `dm:${id}`;
const viewKey = (v: CommunityView) =>
  v.kind === 'channel' ? chKey(v.id) : v.kind === 'group' ? grpKey(v.id) : dmKey(v.id);

const AVATAR_COLORS = ['#8B2CF5', '#0EA5E9', '#10B981', '#F59E0B', '#EF4444', '#EC4899'];
const avatarColor = (name: string) => AVATAR_COLORS[name.charCodeAt(0) % AVATAR_COLORS.length];

const Avatar: React.FC<{ name: string; size?: number }> = ({ name, size = 36 }) => (
  <div
    className="rounded-full flex items-center justify-center text-white font-bold shrink-0"
    style={{ width: size, height: size, backgroundColor: avatarColor(name), fontSize: size * 0.4 }}
  >
    {name.split(' ').map((p) => p[0]).join('').slice(0, 2).toUpperCase()}
  </div>
);

const CHANNELS = [
  { id: 'general', name: 'general', icon: Hash, desc: 'Community chat' },
  { id: 'announcements', name: 'announcements', icon: Megaphone, desc: 'Official updates' },
  { id: 'groups', name: 'study-groups', icon: Users, desc: 'Find your circle' },
  { id: 'mocks', name: 'mock-tests', icon: Flame, desc: 'Timed practice' },
];

const ONLINE_NOW = [
  { name: 'Priya Sharma', status: 'Studying now' },
  { name: 'Arjun Mehta', status: 'In mock test' },
  { name: 'Sneha Kulkarni', status: 'Online' },
  { name: 'Rohan Patel', status: 'Online' },
  { name: 'Ananya Iyer', status: 'Studying now' },
  { name: 'Karan Desai', status: 'Online' },
];

const DM_CONTACTS = [
  { id: 'priya', name: 'Priya Sharma', status: 'online', role: 'Lv 4 · 21d streak' },
  { id: 'arjun', name: 'Arjun Mehta', status: 'online', role: 'Lv 3 · Exam track' },
  { id: 'sneha', name: 'Sneha Kulkarni', status: 'last seen 12m ago', role: 'Lv 5 · Top contributor' },
  { id: 'rohan', name: 'Rohan Patel', status: 'last seen 1h ago', role: 'Lv 3 · 6d streak' },
  { id: 'ananya', name: 'Ananya Iyer', status: 'online', role: 'Lv 2 · New member' },
];

const DM_REPLY_POOL = [
  'Hey! Just saw your message — give me a few minutes to reply properly.',
  'Nice, I was just reviewing that topic too. Want to sync up later?',
  'Got it! Btw the flashcard drill on that subject helped me a lot.',
  'Haha exactly. Anyway, how is your mock prep going?',
  'Sure thing — send me your notes when you can, I will take a look.',
];

const LIVE_SENDERS = [
  { name: 'Priya Sharma', role: 'Lv 4 · 21d streak' },
  { name: 'Arjun Mehta', role: 'Lv 3 · Exam track' },
  { name: 'Sneha Kulkarni', role: 'Lv 5 · Top contributor' },
  { name: 'Rohan Patel', role: 'Lv 3 · 6d streak' },
  { name: 'Ananya Iyer', role: 'Lv 2 · New member' },
  { name: 'Karan Desai', role: 'Lv 3 · Study buddy' },
];

const spring = { type: 'spring', stiffness: 380, damping: 30 } as const;
const fadeUp = {
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -6 },
  transition: { duration: 0.22, ease: 'easeOut' as const },
};

const UnreadBadge: React.FC<{ count: number }> = ({ count }) => {
  if (count <= 0) return null;
  return (
    <motion.span
      key={count}
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={spring}
      className="ml-auto inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 rounded-full bg-[#EC4899] text-white text-[10px] font-bold"
    >
      {count > 9 ? '9+' : count}
    </motion.span>
  );
};

export const CommunityPreviewPanel: React.FC = () => {
  const { academicStream, showToast, profile } = useWorkspace();
  const streamMeta = ACADEMIC_STREAMS.find((s) => s.id === academicStream) ?? ACADEMIC_STREAMS[0];
  const [view, setView] = useState<CommunityView>({ kind: 'channel', id: 'general' });
  const [joinedIds, setJoinedIds] = useState<string[]>(['cg-1']);
  const [likedIds, setLikedIds] = useState<string[]>([]);
  const [rsvpIds, setRsvpIds] = useState<string[]>([]);
  const [postDraft, setPostDraft] = useState('');
  const [query, setQuery] = useState('');
  const [reportTarget, setReportTarget] = useState<CommunityPost | null>(null);
  const [reportReason, setReportReason] = useState('');
  const [livePosts, setLivePosts] = useState<CommunityPost[]>([]);
  const [unread, setUnread] = useState<Record<string, number>>({});
  const liveCounter = useRef(0);
  const activeTargetRef = useRef('');

  const groups = useMemo(
    () => [
      {
        id: 'cg-1',
        name: `${streamMeta.shortName} Daily 15m Circle`,
        members: 142,
        focus: streamMeta.subjects[0],
        online: 38,
      },
      {
        id: 'cg-2',
        name: `${streamMeta.shortName} Mock & Review Guild`,
        members: 89,
        focus: streamMeta.subjects[1] ?? streamMeta.subjects[0],
        online: 21,
      },
      {
        id: 'cg-3',
        name: `${streamMeta.shortName} ${streamMeta.careerDirections[0].split('(')[0].trim()} Aspirants`,
        members: 215,
        focus: streamMeta.careerDirections[0],
        online: 54,
      },
    ],
    [streamMeta]
  );

  const seedPosts = useMemo<CommunityPost[]>(
    () => [
      // #general
      {
        id: 'p-1',
        author: 'Priya Sharma',
        role: 'Lv 4 · 21d streak',
        time: '2h ago',
        target: chKey('general'),
        content: `Finished today's ${streamMeta.studyBlocks[0].focus} block — ${streamMeta.subjects[0]} flashcards done. Who's joining the evening revision circle?`,
        likes: 24,
        comments: 8,
      },
      {
        id: 'p-4',
        author: 'Rohan Patel',
        role: 'Lv 3 · 6d streak',
        time: '1d ago',
        target: chKey('general'),
        content: `Mock score improved 12% this week. Consistency > intensity — whoever told me that was right.`,
        likes: 33,
        comments: 5,
      },
      // #announcements
      {
        id: 'p-5',
        author: 'Ananya Iyer',
        role: 'Lv 2 · New member',
        time: '2d ago',
        target: chKey('announcements'),
        content: `Just switched my stream to ${streamMeta.name}. The ${streamMeta.subjects[0]} study blocks are actually really well-paced — anyone else finding the ${streamMeta.studyBlocks[1]?.focus ?? 'revision'} blocks helpful?`,
        likes: 12,
        comments: 7,
      },
      // #study-groups
      {
        id: 'p-2',
        author: 'Arjun Mehta',
        role: 'Lv 3 · Exam track',
        time: '5h ago',
        target: chKey('groups'),
        content: `Stuck on ${streamMeta.recommendedTopics[0].title}. Any tips for answering ${streamMeta.subjects[1] ?? streamMeta.subjects[0]} questions at ${streamMeta.careerDirections[0]} level?`,
        likes: 17,
        comments: 12,
      },
      // #mock-tests
      {
        id: 'p-3',
        author: 'Sneha Kulkarni',
        role: 'Lv 5 · Top contributor',
        time: '1d ago',
        target: chKey('mocks'),
        content: `Shared my ${streamMeta.sampleProjects[0].title} notes in the group — would love structured rubric feedback before I submit it to my portfolio.`,
        likes: 41,
        comments: 19,
      },
      // Study group threads
      {
        id: 'g1-1',
        author: 'Priya Sharma',
        role: 'Lv 4 · 21d streak',
        time: '1h ago',
        target: grpKey('cg-1'),
        content: `Daily check-in: today's focus was ${streamMeta.subjects[0]}. Post your 15-minute win below — no lurking!`,
        likes: 18,
        comments: 22,
      },
      {
        id: 'g1-2',
        author: 'Karan Desai',
        role: 'Lv 3 · Study buddy',
        time: '44m ago',
        target: grpKey('cg-1'),
        content: `Done — ${streamMeta.recommendedTopics[1]?.title ?? streamMeta.recommendedTopics[0].title} flashcards twice. The ${streamMeta.subjects[2] ?? streamMeta.subjects[0]} mnemonics actually stuck this time.`,
        likes: 9,
        comments: 3,
      },
      {
        id: 'g2-1',
        author: 'Sneha Kulkarni',
        role: 'Lv 5 · Top contributor',
        time: '3h ago',
        target: grpKey('cg-2'),
        content: `Mock test debrief thread: ${streamMeta.careerDirections[0]} pattern had heavy weightage on ${streamMeta.subjects[1] ?? streamMeta.subjects[0]}. Post your weak-topic breakdowns.`,
        likes: 26,
        comments: 14,
      },
      {
        id: 'g2-2',
        author: 'Arjun Mehta',
        role: 'Lv 3 · Exam track',
        time: '1h ago',
        target: grpKey('cg-2'),
        content: `My accuracy dropped on ${streamMeta.recommendedTopics[2]?.title ?? streamMeta.recommendedTopics[0].title} — 3 trap questions got me. Reviewing the error log tonight.`,
        likes: 11,
        comments: 6,
      },
      {
        id: 'g3-1',
        author: 'Ananya Iyer',
        role: 'Lv 2 · New member',
        time: '6h ago',
        target: grpKey('cg-3'),
        content: `For ${streamMeta.careerDirections[0]} aspirants: how are you balancing ${streamMeta.subjects[0]} depth vs breadth? I keep running out of time on PYQs.`,
        likes: 15,
        comments: 9,
      },
      {
        id: 'g3-2',
        author: 'Rohan Patel',
        role: 'Lv 3 · 6d streak',
        time: '2h ago',
        target: grpKey('cg-3'),
        content: `Breadth-first for ${streamMeta.subjects[0]}, then go deep on whatever the last 3 mocks flagged. Worked for me — 12% jump this month.`,
        likes: 21,
        comments: 4,
      },
      // Direct messages
      {
        id: 'dm1-1',
        author: 'Priya Sharma',
        role: 'Lv 4 · 21d streak',
        time: '1h ago',
        target: dmKey('priya'),
        content: `Hey! Are you joining the ${streamMeta.shortName} Mock Marathon on Saturday? I saved you a spot in our group.`,
        likes: 0,
        comments: 0,
      },
      {
        id: 'dm2-1',
        author: 'Arjun Mehta',
        role: 'Lv 3 · Exam track',
        time: '3h ago',
        target: dmKey('arjun'),
        content: `Can you share your ${streamMeta.subjects[0]} notes? I am struggling with ${streamMeta.recommendedTopics[0].title}.`,
        likes: 0,
        comments: 0,
      },
      {
        id: 'dm3-1',
        author: 'Sneha Kulkarni',
        role: 'Lv 5 · Top contributor',
        time: '5h ago',
        target: dmKey('sneha'),
        content: `Your ${streamMeta.sampleProjects[0].title} outline looks solid — just tighten the ${streamMeta.subjects[1] ?? streamMeta.subjects[0]} section before submitting.`,
        likes: 0,
        comments: 0,
      },
    ],
    [streamMeta]
  );

  const [userPosts, setUserPosts] = useState<CommunityPost[]>([]);
  const activeTarget = viewKey(view);
  activeTargetRef.current = activeTarget;
  const allPosts = [...userPosts, ...livePosts, ...seedPosts];
  const visiblePosts = allPosts.filter((p) => p.target === activeTarget);
  const filteredPosts = query.trim()
    ? visiblePosts.filter((p) => p.content.toLowerCase().includes(query.trim().toLowerCase()))
    : visiblePosts;

  // Clear unread when a channel/group is opened
  useEffect(() => {
    setUnread((prev) => (prev[activeTarget] ? { ...prev, [activeTarget]: 0 } : prev));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeTarget]);

  // Reset simulated live traffic and seed unread badges per stream
  useEffect(() => {
    setLivePosts([]);
    setUnread({
      [chKey('announcements')]: 1,
      [chKey('mocks')]: 2,
      [grpKey('cg-2')]: 1,
      [grpKey('cg-3')]: 1,
      [dmKey('priya')]: 1,
      [dmKey('arjun')]: 1,
    });
  }, [academicStream]);

  // Simulated incoming messages — bump unread badge on other channels/groups
  const incomingPool = useMemo(
    () => [
      `Anyone else finding ${streamMeta.subjects[0]} PYQs harder this week?`,
      `Just hit a ${streamMeta.studyBlocks[0].minutes}-minute focus block — ${streamMeta.subjects[1] ?? streamMeta.subjects[0]} revision done.`,
      `Sharing my ${streamMeta.sampleProjects[0].title} outline — feedback welcome before I submit.`,
      `Streak check! ${streamMeta.shortName} crew, who's still going at day 20+?`,
      `The ${streamMeta.recommendedTopics[0].title} breakdown finally clicked for me.`,
      `Mock score came in — posting my ${streamMeta.subjects[2] ?? streamMeta.subjects[0]} weak spots below.`,
    ],
    [streamMeta]
  );

  useEffect(() => {
    const targets = [
      ...CHANNELS.map((c) => chKey(c.id)),
      ...groups.map((g) => grpKey(g.id)),
      ...DM_CONTACTS.map((c) => dmKey(c.id)),
    ];
    const timer = window.setInterval(() => {
      const sender = LIVE_SENDERS[liveCounter.current % LIVE_SENDERS.length];
      liveCounter.current += 1;
      const current = activeTargetRef.current;
      const pool = targets.filter((t) => t !== current);
      const target = pool[Math.floor(Math.random() * pool.length)] ?? targets[0];
      const post: CommunityPost = {
        id: `live-${Date.now()}-${liveCounter.current}`,
        author: sender.name,
        role: sender.role,
        time: 'Just now',
        target,
        content: incomingPool[liveCounter.current % incomingPool.length],
        likes: 0,
        comments: 0,
      };
      setLivePosts((prev) => [post, ...prev]);
      // bump unread unless it's the open conversation
      if (target !== current) {
        setUnread((u) => ({ ...u, [target]: (u[target] ?? 0) + 1 }));
      }
    }, 25000);
    return () => window.clearInterval(timer);
  }, [incomingPool, groups]);

  const events = useMemo(
    () => [
      {
        id: 'ev-1',
        title: `${streamMeta.shortName} Mock Marathon`,
        when: 'Sat · 6 PM',
        spots: '38/60',
      },
      {
        id: 'ev-2',
        title: `${streamMeta.subjects[0]} AMA`,
        when: 'Sun · 5:30 PM',
        spots: 'Open',
      },
      {
        id: 'ev-3',
        title: 'Weekly Quiz Night',
        when: 'Fri · 8 PM',
        spots: '52',
      },
    ],
    [streamMeta]
  );

  const leaderboard = useMemo(
    () => [
      { name: 'Sneha Kulkarni', xp: '2,840' },
      { name: 'Priya Sharma', xp: '2,410' },
      { name: 'Arjun Mehta', xp: '2,120' },
      { name: 'Rohan Patel', xp: '1,980' },
      { name: 'Ananya Iyer', xp: '1,640' },
    ],
    []
  );

  const activeGroup = view.kind === 'group' ? groups.find((g) => g.id === view.id) : null;
  const activeChannelMeta = CHANNELS.find((c) => c.id === view.id);
  const activeDm = view.kind === 'dm' ? DM_CONTACTS.find((c) => c.id === view.id) : null;
  const isDm = view.kind === 'dm';

  const openView = (v: CommunityView) => {
    setView(v);
    setQuery('');
  };

  const submitPost = () => {
    const text = postDraft.trim();
    if (!text) return;
    setUserPosts((prev) => [
      {
        id: `up-${Date.now()}`,
        author: profile?.name
          ? `${profile.name.split(' ')[0]} ${profile.name.split(' ').slice(-1)[0]?.[0] ?? ''}.`
        : 'You',
        role: 'You · just now',
        time: 'Just now',
        target: activeTarget,
        content: text,
        likes: 0,
        comments: 0,
      },
      ...prev,
    ]);
    setPostDraft('');
    if (view.kind === 'dm' && activeDm) {
      const contact = activeDm;
      window.setTimeout(() => {
        setLivePosts((prev) => [
          {
            id: `dm-reply-${Date.now()}`,
            author: contact.name,
            role: contact.role,
            time: 'Just now',
            target: activeTarget,
            content: DM_REPLY_POOL[Math.floor(Math.random() * DM_REPLY_POOL.length)],
            likes: 0,
            comments: 0,
          },
          ...prev,
        ]);
      }, 1800);
    }
    showToast(
      view.kind === 'group' && activeGroup
        ? `Posted to ${activeGroup.name}.`
        : view.kind === 'dm' && activeDm
          ? `Message sent to ${activeDm.name}.`
          : `Posted to #${activeChannelMeta?.name ?? 'general'}.`,
      'success'
    );
  };

  return (
    <div className="space-y-4">
      {/* Community header */}
      <Card variant="dark" padding="md" className="flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <Badge tone="lime">Community</Badge>
            <span className="font-mono text-[11px] text-[#C98AFF]">{streamMeta.name}</span>
            <span className="inline-flex items-center gap-1.5 text-[11px] text-[#7CF5C8]">
              <span className="relative flex w-1.5 h-1.5">
                <span className="absolute inline-flex w-full h-full rounded-full bg-[#7CF5C8] opacity-75 animate-ping" />
                <span className="relative inline-flex w-1.5 h-1.5 rounded-full bg-[#7CF5C8]" />
              </span>
              1,284 online
            </span>
          </div>
          <h3 className="font-display font-bold text-lg text-[#FAF8FF]">
            {streamMeta.shortName} Learning Community
          </h3>
        </div>
        <div className="relative">
          <Search className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search posts…"
            className="h-8 w-44 sm:w-56 pl-8 pr-3 rounded-[10px] bg-white/10 border border-white/15 text-xs text-white placeholder:text-white/50 outline-none focus:border-[#8B2CF5]"
          />
        </div>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        {/* LEFT RAIL — channels + groups */}
        <motion.div
          {...fadeUp}
          transition={{ ...fadeUp.transition, delay: 0.05 }}
          className="lg:col-span-3 space-y-4 order-2 lg:order-1"
        >
          <Card padding="sm" className="space-y-1">
            <div className="type-label text-[var(--text-muted)] px-2 pt-1 pb-1.5">Channels</div>
            {CHANNELS.map((ch) => {
              const Icon = ch.icon;
              const active = view.kind === 'channel' && view.id === ch.id;
              const key = chKey(ch.id);
              return (
                <motion.button
                  key={ch.id}
                  onClick={() => openView({ kind: 'channel', id: ch.id })}
                  whileTap={{ scale: 0.98 }}
                  className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-[10px] text-left transition-colors ${
                    active
                      ? 'bg-[#8B2CF5]/12 text-[var(--text-primary)]'
                      : 'text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)]'
                  }`}
                >
                  <Icon className={`w-4 h-4 shrink-0 ${active ? 'text-[#8B2CF5]' : 'text-[var(--text-muted)]'}`} />
                  <div className="min-w-0 flex-1">
                    <div className="text-xs font-semibold truncate">#{ch.name}</div>
                    <div className="text-[10px] text-[var(--text-muted)] truncate">{ch.desc}</div>
                  </div>
                  <UnreadBadge count={unread[key] ?? 0} />
                </motion.button>
              );
            })}
          </Card>

          <Card padding="sm" className="space-y-2">
            <div className="flex items-center justify-between px-2 pt-1">
              <div className="type-label text-[var(--text-muted)]">Study Groups</div>
              <Badge tone="violet">{groups.length}</Badge>
            </div>
            {groups.map((g) => {
              const joined = joinedIds.includes(g.id);
              const key = grpKey(g.id);
              const active = view.kind === 'group' && view.id === g.id;
              return (
                <div
                  key={g.id}
                  className={`rounded-[10px] border transition-colors ${
                    active
                      ? 'border-[#8B2CF5]/50 bg-[#8B2CF5]/8'
                      : 'border-transparent bg-[var(--bg-subtle)] hover:border-[var(--border-strong)]'
                  }`}
                >
                  <button
                    onClick={() => openView({ kind: 'group', id: g.id })}
                    className="w-full text-left p-2.5 pb-1.5 space-y-1.5"
                  >
                    <div className="flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#7CF5C8] shrink-0" />
                      <span className="text-[11px] font-semibold text-[var(--text-primary)] leading-tight line-clamp-2 flex-1">
                        {g.name}
                      </span>
                      <UnreadBadge count={unread[key] ?? 0} />
                    </div>
                    <div className="text-[10px] text-[var(--text-muted)]">
                      {g.members} members · {g.online} online · {g.focus}
                    </div>
                  </button>
                  <div className="px-2.5 pb-2">
                    <Button
                      size="sm"
                      variant={joined ? 'secondary' : 'primary'}
                      className="w-full !h-6 !px-2 !text-[10px]"
                      onClick={() => {
                        setJoinedIds((prev) =>
                          prev.includes(g.id) ? prev.filter((x) => x !== g.id) : [...prev, g.id]
                        );
                        showToast(joined ? `Left ${g.name}.` : `Joined ${g.name}!`, joined ? 'info' : 'success');
                      }}
                    >
                      {joined ? 'Joined ✓' : 'Join Group'}
                    </Button>
                  </div>
                </div>
              );
            })}
          </Card>

          {/* Direct messages — WhatsApp-style chat list */}
          <Card padding="sm" className="space-y-1">
            <div className="flex items-center justify-between px-2 pt-1 pb-1.5">
              <div className="type-label text-[var(--text-muted)] flex items-center gap-1.5">
                <MessageCircle className="w-3 h-3" /> Messages
              </div>
              <Badge tone="neutral">{DM_CONTACTS.length}</Badge>
            </div>
            {DM_CONTACTS.map((c) => {
              const key = dmKey(c.id);
              const active = view.kind === 'dm' && view.id === c.id;
              const lastMsg = allPosts.find((p) => p.target === key);
              return (
                <motion.button
                  key={c.id}
                  onClick={() => openView({ kind: 'dm', id: c.id })}
                  whileTap={{ scale: 0.98 }}
                  className={`w-full flex items-center gap-2.5 px-2 py-2 rounded-[10px] text-left transition-colors ${
                    active
                      ? 'bg-[#8B2CF5]/12'
                      : 'hover:bg-[var(--bg-subtle)]'
                  }`}
                >
                  <div className="relative shrink-0">
                    <Avatar name={c.name} size={32} />
                    {c.status === 'online' && (
                      <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-[#7CF5C8] border-2 border-[var(--bg-elevated)]" />
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5">
                      <span className={`text-xs font-semibold truncate ${active ? 'text-[var(--text-primary)]' : 'text-[var(--text-secondary)]'}`}>
                        {c.name}
                      </span>
                      <UnreadBadge count={unread[key] ?? 0} />
                    </div>
                    <div className="text-[10px] text-[var(--text-muted)] truncate">
                      {lastMsg ? lastMsg.content : c.status}
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </Card>
        </motion.div>

        {/* CENTER — conversation */}
        <motion.div
          key={activeTarget}
          {...fadeUp}
          transition={{ ...fadeUp.transition, delay: 0.1 }}
          className="lg:col-span-6 space-y-3 order-1 lg:order-2"
        >
          {/* Conversation header */}
          <div className="flex items-center justify-between gap-2 px-1">
            <div className="flex items-center gap-2 min-w-0">
              {view.kind === 'channel' ? (
                <Hash className="w-4 h-4 text-[#8B2CF5] shrink-0" />
              ) : view.kind === 'group' ? (
                <Users className="w-4 h-4 text-[#8B2CF5] shrink-0" />
              ) : (
                <MessageCircle className="w-4 h-4 text-[#8B2CF5] shrink-0" />
              )}
              {isDm && activeDm && <Avatar name={activeDm.name} size={26} />}
              <span className="text-sm font-bold text-[var(--text-primary)] truncate">
                {view.kind === 'channel'
                  ? activeChannelMeta?.name ?? 'general'
                  : view.kind === 'group'
                    ? activeGroup?.name ?? 'Group'
                    : activeDm?.name ?? 'Chat'}
              </span>
              <span className="hidden sm:inline text-[11px] text-[var(--text-muted)] truncate">
                {view.kind === 'channel'
                  ? `— ${activeChannelMeta?.desc ?? ''}`
                  : view.kind === 'group'
                    ? `— ${activeGroup?.members ?? 0} members · ${activeGroup?.focus ?? ''}`
                    : `— ${activeDm?.status ?? ''}`}
              </span>
            </div>
            <span className="text-[10px] font-mono text-[var(--text-muted)] shrink-0">
              {filteredPosts.length} messages
            </span>
          </div>

          {/* Composer */}
          <Card padding="sm" className="space-y-2">
            <div className="flex items-center gap-3">
              <Avatar name={profile?.name ?? 'You'} size={34} />
              <input
                value={postDraft}
                onChange={(e) => setPostDraft(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && submitPost()}
                placeholder={
                  isDm && activeDm
                    ? `Message ${activeDm.name}…`
                    : view.kind === 'group' && activeGroup
                      ? `Message ${activeGroup.name}…`
                      : `Message #${activeChannelMeta?.name ?? 'general'}…`
                }
                className="flex-1 h-9 px-3 rounded-[10px] bg-[var(--bg-subtle)] border border-[var(--border-subtle)] focus:border-[#8B2CF5] outline-none text-xs text-[var(--text-primary)]"
              />
              <Button
                size="sm"
                variant="primary"
                leftIcon={<Send className="w-3.5 h-3.5" />}
                onClick={submitPost}
                disabled={!postDraft.trim()}
              >
                Send
              </Button>
            </div>
          </Card>

          {/* Messages */}
          {filteredPosts.length === 0 && (
            <Card padding="md" className="text-center text-xs text-[var(--text-muted)]">
              {isDm
                ? `No messages with ${activeDm?.name ?? 'this contact'} yet — say hello.`
                : view.kind === 'group'
                  ? 'No messages in this group yet — start the conversation.'
                  : `No messages in #${activeChannelMeta?.name ?? 'general'} yet — start the conversation.`}
            </Card>
          )}
          {filteredPosts.map((p) => {
            const liked = likedIds.includes(p.id);
            const own = p.id.startsWith('up-');
            if (isDm) {
              return (
                <motion.div
                  key={p.id}
                  layout
                  initial={{ opacity: 0, y: 14, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={spring}
                  className={`flex items-end gap-2 ${own ? 'justify-end' : 'justify-start'}`}
                >
                  {!own && <Avatar name={p.author} size={28} />}
                  <div
                    className={`max-w-[75%] rounded-2xl px-3.5 py-2 shadow-sm ${
                      own
                        ? 'bg-[#8B2CF5] text-white rounded-br-md'
                        : 'bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-[var(--text-primary)] rounded-bl-md'
                    }`}
                  >
                    <p className={`text-sm leading-relaxed ${own ? 'text-white' : 'text-[var(--text-secondary)]'}`}>
                      {p.content}
                    </p>
                    <div
                      className={`flex items-center justify-end gap-1.5 mt-1 ${
                        own ? 'text-white/70' : 'text-[var(--text-muted)]'
                      }`}
                    >
                      {!own && <span className="text-[10px] font-semibold">{p.author.split(' ')[0]}</span>}
                      <span className="text-[9px]">{p.time}</span>
                      {own && <CheckCheck className="w-3 h-3" />}
                    </div>
                  </div>
                  {own && <Avatar name={p.author} size={28} />}
                </motion.div>
              );
            }
            return (
              <motion.div
                key={p.id}
                layout
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={spring}
              >
              <Card padding="md" className="space-y-2.5">
                <div className="flex items-start gap-3">
                  <Avatar name={p.author} size={34} />
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                      <span className="text-sm font-semibold text-[var(--text-primary)]">{p.author}</span>
                      <Badge tone="neutral">{p.role}</Badge>
                      <span className="text-[10px] text-[var(--text-muted)]">{p.time}</span>
                    </div>
                    <p className="text-sm text-[var(--text-secondary)] mt-1 leading-relaxed">{p.content}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 pl-11 border-t border-[var(--border-subtle)] pt-2">
                  <motion.button
                    whileTap={{ scale: 0.8 }}
                    onClick={() =>
                      setLikedIds((prev) =>
                        prev.includes(p.id) ? prev.filter((x) => x !== p.id) : [...prev, p.id]
                      )
                    }
                    className={`inline-flex items-center gap-1.5 text-xs font-medium transition-colors ${
                      liked ? 'text-[#EC4899]' : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    <motion.span
                      key={liked ? 'liked' : 'unliked'}
                      initial={{ scale: liked ? 1.6 : 1 }}
                      animate={{ scale: 1 }}
                      transition={spring}
                      className="inline-flex"
                    >
                      <Heart className={`w-3.5 h-3.5 ${liked ? 'fill-current' : ''}`} />
                    </motion.span>
                    {p.likes + (liked ? 1 : 0)}
                  </motion.button>
                  <span className="inline-flex items-center gap-1.5 text-xs text-[var(--text-muted)]">
                    <MessageSquare className="w-3.5 h-3.5" />
                    {p.comments}
                  </span>
                  <button
                    onClick={() => showToast('Reply threads coming soon — try the AI Mentor meanwhile.', 'info')}
                    className="text-xs text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                  >
                    Reply
                  </button>
                  <button
                    onClick={() => {
                      setReportTarget(p);
                      setReportReason('');
                    }}
                    className="ml-auto inline-flex items-center gap-1 text-[10px] text-[var(--text-muted)] hover:text-[var(--status-error)]"
                    title="Report content"
                  >
                    <Flag className="w-3 h-3" />
                    Report
                  </button>
                </div>
              </Card>
              </motion.div>
            );
          })}
        </motion.div>

        {/* RIGHT RAIL — online, events, leaderboard */}
        <motion.div
          {...fadeUp}
          transition={{ ...fadeUp.transition, delay: 0.15 }}
          className="lg:col-span-3 space-y-4 order-3"
        >
          <Card padding="sm" className="space-y-1">
            <div className="type-label text-[var(--text-muted)] px-2 pt-1 pb-1.5">
              Online — {streamMeta.shortName}
            </div>
            {ONLINE_NOW.map((m) => (
              <div key={m.name} className="flex items-center gap-2.5 px-2 py-1.5 rounded-[8px] hover:bg-[var(--bg-subtle)]">
                <div className="relative">
                  <Avatar name={m.name} size={26} />
                  <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-[#7CF5C8] border-2 border-[var(--bg-elevated)]" />
                </div>
                <div className="min-w-0">
                  <div className="text-[11px] font-semibold text-[var(--text-primary)] truncate">{m.name}</div>
                  <div className="text-[9px] text-[var(--text-muted)] truncate">{m.status}</div>
                </div>
              </div>
            ))}
            <div className="px-2 pt-1 text-[10px] text-[var(--text-muted)]">+ 1,278 more online</div>
          </Card>

          <Card padding="sm" className="space-y-2">
            <div className="type-label text-[var(--text-muted)] px-2 pt-1 pb-0.5 flex items-center gap-1.5">
              <Calendar className="w-3 h-3" /> Upcoming Events
            </div>
            {events.map((ev) => {
              const rsvped = rsvpIds.includes(ev.id);
              return (
                <div
                  key={ev.id}
                  className="p-2.5 rounded-[10px] bg-[var(--bg-subtle)] border border-[var(--border-subtle)] space-y-1.5"
                >
                  <div className="text-[11px] font-semibold text-[var(--text-primary)] leading-tight">{ev.title}</div>
                  <div className="text-[10px] text-[var(--text-muted)]">{ev.when} · {ev.spots} joined</div>
                  <Button
                    size="sm"
                    variant={rsvped ? 'secondary' : 'outline'}
                    className="w-full !h-7 !text-[10px]"
                    onClick={() => {
                      setRsvpIds((prev) =>
                        prev.includes(ev.id) ? prev.filter((x) => x !== ev.id) : [...prev, ev.id]
                      );
                      showToast(rsvped ? `Left ${ev.title}.` : `RSVP'd for ${ev.title}!`, rsvped ? 'info' : 'success');
                    }}
                  >
                    {rsvped ? 'RSVP ✓' : 'RSVP'}
                  </Button>
                </div>
              );
            })}
          </Card>

          <Card padding="sm" className="space-y-1">
            <div className="type-label text-[var(--text-muted)] px-2 pt-1 pb-1.5 flex items-center gap-1.5">
              <Trophy className="w-3 h-3 text-[#F59E0B]" /> Top Contributors
            </div>
            {leaderboard.map((m, i) => (
              <div key={m.name} className="flex items-center gap-2 px-2 py-1">
                <span className="w-4 text-center font-mono text-[10px] font-bold text-[var(--text-muted)]">
                  {i + 1}
                </span>
                <Avatar name={m.name} size={24} />
                <span className="flex-1 text-[11px] font-medium text-[var(--text-primary)] truncate">
                  {m.name}
                </span>
                <span className="font-mono text-[10px] text-[#8B2CF5] font-semibold inline-flex items-center gap-0.5">
                  <Flame className="w-2.5 h-2.5" />
                  {m.xp}
                </span>
              </div>
            ))}
          </Card>
        </motion.div>
      </div>

      {/* Report / takedown modal */}
      <AnimatePresence>
      {reportTarget && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[70] flex items-center justify-center p-4"
        >
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setReportTarget(null)}
          />
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.97 }}
            transition={spring}
            className="relative w-full max-w-md rounded-[16px] border border-[var(--border-strong)] bg-[var(--bg-elevated)] p-5 space-y-4 shadow-floating"
          >
            <div>
              <h4 className="font-display font-bold text-base text-[var(--text-primary)]">
                Report this post
              </h4>
              <p className="text-[11px] text-[var(--text-muted)] mt-0.5">
                Reports are reviewed under our Community Guidelines and the IT Rules, 2021.
                Court orders are actioned within 36 hours; other valid reports within 24–48 hours.
              </p>
            </div>
            <div className="p-2.5 rounded-[10px] bg-[var(--bg-subtle)] border border-[var(--border-subtle)]">
              <div className="text-[10px] font-semibold text-[var(--text-muted)] uppercase tracking-wide">
                {reportTarget.author}
              </div>
              <p className="text-xs text-[var(--text-secondary)] mt-1 line-clamp-3">
                {reportTarget.content}
              </p>
            </div>
            <div className="space-y-1.5">
              <label className="text-[11px] font-semibold text-[var(--text-secondary)]">
                Reason
              </label>
              <select
                value={reportReason}
                onChange={(e) => setReportReason(e.target.value)}
                className="w-full h-9 px-3 rounded-[10px] bg-[var(--bg-subtle)] border border-[var(--border-subtle)] text-xs text-[var(--text-primary)] outline-none focus:border-[#8B2CF5]"
              >
                <option value="">Select a reason…</option>
                <option value="spam">Spam or scam</option>
                <option value="harassment">Harassment or hate speech</option>
                <option value="misinformation">Misinformation</option>
                <option value="copyright">Copyright infringement</option>
                <option value="illegal">Illegal content</option>
                <option value="other">Other</option>
              </select>
            </div>
            <p className="text-[10px] text-[var(--text-muted)]">
              For copyright or legal notices email{' '}
              <span className="text-[#8B2CF5] font-medium">legal@prabodha.ai</span> with the work and URL.
            </p>
            <div className="flex justify-end gap-2 pt-1">
              <Button size="sm" variant="secondary" onClick={() => setReportTarget(null)}>
                Cancel
              </Button>
              <Button
                size="sm"
                variant="danger"
                disabled={!reportReason}
                onClick={() => {
                  showToast(`Report submitted (${reportReason}) — our Grievance Officer will review it.`, 'success');
                  setReportTarget(null);
                }}
              >
                Submit Report
              </Button>
            </div>
          </motion.div>
        </motion.div>
      )}
      </AnimatePresence>
    </div>
  );
};
