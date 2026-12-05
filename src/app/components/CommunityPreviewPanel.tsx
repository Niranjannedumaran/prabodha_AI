import React, { useMemo, useState } from 'react';
import {
  Calendar,
  Flame,
  Heart,
  MessageSquare,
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
  content: string;
  likes: number;
  comments: number;
}

const AVATAR_COLORS = ['#8B2CF5', '#0EA5E9', '#10B981', '#F59E0B', '#EF4444', '#EC4899'];

const avatarColor = (name: string) =>
  AVATAR_COLORS[name.charCodeAt(0) % AVATAR_COLORS.length];

const Avatar: React.FC<{ name: string; size?: number }> = ({ name, size = 36 }) => (
  <div
    className="rounded-full flex items-center justify-center text-white font-bold shrink-0"
    style={{ width: size, height: size, backgroundColor: avatarColor(name), fontSize: size * 0.4 }}
  >
    {name.split(' ').map((p) => p[0]).join('').slice(0, 2).toUpperCase()}
  </div>
);

export const CommunityPreviewPanel: React.FC = () => {
  const { academicStream, showToast, profile } = useWorkspace();
  const streamMeta = ACADEMIC_STREAMS.find((s) => s.id === academicStream) ?? ACADEMIC_STREAMS[0];
  const [joinedIds, setJoinedIds] = useState<string[]>(['cg-1']);
  const [likedIds, setLikedIds] = useState<string[]>([]);
  const [rsvpIds, setRsvpIds] = useState<string[]>([]);
  const [postDraft, setPostDraft] = useState('');
  const [query, setQuery] = useState('');

  const groups = useMemo(
    () => [
      {
        id: 'cg-1',
        name: `${streamMeta.shortName} Daily 15m Accountability Circle`,
        members: 142,
        focus: streamMeta.subjects[0],
        tag: 'Active now',
      },
      {
        id: 'cg-2',
        name: `${streamMeta.name} Peer Review & Mock Guild`,
        members: 89,
        focus: streamMeta.subjects[1] ?? streamMeta.subjects[0],
        tag: 'Mock tests',
      },
      {
        id: 'cg-3',
        name: `${streamMeta.shortName} ${streamMeta.careerDirections[0].split('(')[0].trim()} Aspirants`,
        members: 215,
        focus: streamMeta.careerDirections[0],
        tag: 'Career track',
      },
    ],
    [streamMeta]
  );

  const posts = useMemo<CommunityPost[]>(() => {
    const base: CommunityPost[] = [
      {
        id: 'p-1',
        author: 'Priya Sharma',
        role: 'Lv 4 · 21d streak',
        time: '2h ago',
        content: `Finished today's ${streamMeta.studyBlocks[0].focus} block — ${streamMeta.subjects[0]} flashcards done. Who's joining the evening revision circle?`,
        likes: 24,
        comments: 8,
      },
      {
        id: 'p-2',
        author: 'Arjun Mehta',
        role: 'Lv 3 · NEET track',
        time: '5h ago',
        content: `Stuck on ${streamMeta.recommendedTopics[0].title}. Any tips for answering ${streamMeta.subjects[1] ?? streamMeta.subjects[0]} questions at ${streamMeta.careerDirections[0]} level?`,
        likes: 17,
        comments: 12,
      },
      {
        id: 'p-3',
        author: 'Sneha Kulkarni',
        role: 'Lv 5 · Top contributor',
        time: '1d ago',
        content: `Shared my ${streamMeta.sampleProjects[0].title} notes in the group — would love structured rubric feedback before I submit it to my portfolio.`,
        likes: 41,
        comments: 19,
      },
      {
        id: 'p-4',
        author: 'Rohan Patel',
        role: 'Lv 3 · 6d streak',
        time: '1d ago',
        content: `Mock score improved 12% this week. Consistency > intensity — whoever told me that was right.`,
        likes: 33,
        comments: 5,
      },
      {
        id: 'p-5',
        author: 'Ananya Iyer',
        role: 'Lv 2 · New member',
        time: '2d ago',
        content: `Just switched my stream to ${streamMeta.name}. The ${streamMeta.subjects[0]} study blocks are actually really well-paced — anyone else finding the ${streamMeta.studyBlocks[1]?.focus ?? 'revision'} blocks helpful?`,
        likes: 12,
        comments: 7,
      },
    ];
    return base;
  }, [streamMeta]);

  const [userPosts, setUserPosts] = useState<CommunityPost[]>([]);
  const allPosts = [...userPosts, ...posts];
  const filteredPosts = query.trim()
    ? allPosts.filter((p) => p.content.toLowerCase().includes(query.trim().toLowerCase()))
    : allPosts;

  const events = useMemo(
    () => [
      {
        id: 'ev-1',
        title: `${streamMeta.shortName} Live Mock Marathon`,
        when: 'Sat · 6:00 PM',
        spots: '38 / 60 joined',
        desc: `Timed full-length ${streamMeta.shortName} diagnostic with live leaderboard.`,
      },
      {
        id: 'ev-2',
        title: `${streamMeta.subjects[0]} AMA with Mentor`,
        when: 'Sun · 5:30 PM',
        spots: 'Open',
        desc: `Ask anything about ${streamMeta.subjects[0]} — answers archived for the group.`,
      },
      {
        id: 'ev-3',
        title: 'Weekly Subject Quiz Night',
        when: 'Fri · 8:00 PM',
        spots: '52 joined',
        desc: `Rapid-fire MCQs across all ${streamMeta.subjects.length} subjects. Top 3 win badges.`,
      },
    ],
    [streamMeta]
  );

  const leaderboard = useMemo(
    () => [
      { name: 'Sneha Kulkarni', xp: '2,840 XP', badge: 'Top Reviewer' },
      { name: 'Priya Sharma', xp: '2,410 XP', badge: '15m Streak' },
      { name: 'Arjun Mehta', xp: '2,120 XP', badge: 'Mock Master' },
      { name: 'Rohan Patel', xp: '1,980 XP', badge: 'Consistent' },
      { name: 'Ananya Iyer', xp: '1,640 XP', badge: 'Rising' },
    ],
    []
  );

  const submitPost = () => {
    const text = postDraft.trim();
    if (!text) return;
    setUserPosts((prev) => [
      {
        id: `up-${Date.now()}`,
        author: profile?.name?.split(' ')[0] ? `${profile.name.split(' ')[0]} ${profile.name.split(' ').slice(-1)[0]?.[0] ?? ''}.` : 'You',
        role: 'You · just now',
        time: 'Just now',
        content: text,
        likes: 0,
        comments: 0,
      },
      ...prev,
    ]);
    setPostDraft('');
    showToast('Post shared with your stream community.', 'success');
  };

  return (
    <div className="space-y-5">
      <Card variant="dark" padding="md" className="flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <Badge tone="lime">Community</Badge>
            <span className="font-mono text-[11px] text-[#C98AFF]">{streamMeta.name}</span>
            <span className="inline-flex items-center gap-1 text-[11px] text-[#7CF5C8]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#7CF5C8] animate-pulse" />
              1,284 online
            </span>
          </div>
          <h3 className="font-display font-bold text-lg text-[#FAF8FF]">
            {streamMeta.shortName} Learning Community
          </h3>
          <p className="text-xs text-[#C8BEDE]">
            Study groups, live events and peer support for {streamMeta.name} learners.
          </p>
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

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-8 space-y-4">
          <Card padding="md" className="space-y-3">
            <div className="flex items-center gap-3">
              <Avatar name={profile?.name ?? 'You'} size={38} />
              <input
                value={postDraft}
                onChange={(e) => setPostDraft(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && submitPost()}
                placeholder={`Share a win, question or resource for ${streamMeta.shortName} learners…`}
                className="flex-1 h-9 px-3 rounded-[10px] bg-[var(--bg-subtle)] border border-[var(--border-subtle)] focus:border-[#8B2CF5] outline-none text-xs text-[var(--text-primary)]"
              />
              <Button size="sm" variant="primary" leftIcon={<Send className="w-3.5 h-3.5" />} onClick={submitPost} disabled={!postDraft.trim()}>
                Post
              </Button>
            </div>
          </Card>

          {filteredPosts.map((p) => {
            const liked = likedIds.includes(p.id);
            return (
              <Card key={p.id} padding="md" className="space-y-3">
                <div className="flex items-start gap-3">
                  <Avatar name={p.author} />
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                      <span className="text-sm font-semibold text-[var(--text-primary)]">{p.author}</span>
                      <Badge tone="neutral">{p.role}</Badge>
                      <span className="text-[10px] text-[var(--text-muted)]">{p.time}</span>
                    </div>
                    <p className="text-sm text-[var(--text-secondary)] mt-1.5 leading-relaxed">{p.content}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 pt-1 border-t border-[var(--border-subtle)]">
                  <button
                    onClick={() => {
                      setLikedIds((prev) =>
                        prev.includes(p.id) ? prev.filter((x) => x !== p.id) : [...prev, p.id]
                      );
                    }}
                    className={`inline-flex items-center gap-1.5 text-xs font-medium transition-colors ${
                      liked ? 'text-[#EC4899]' : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    <Heart className={`w-3.5 h-3.5 ${liked ? 'fill-current' : ''}`} />
                    {p.likes + (liked ? 1 : 0)}
                  </button>
                  <span className="inline-flex items-center gap-1.5 text-xs text-[var(--text-muted)]">
                    <MessageSquare className="w-3.5 h-3.5" />
                    {p.comments}
                  </span>
                  <Button
                    size="sm"
                    variant="ghost"
                    className="ml-auto text-xs"
                    onClick={() =>
                      showToast('Replies are disabled in the local prototype — try the AI Mentor instead.', 'info')
                    }
                  >
                    Reply
                  </Button>
                </div>
              </Card>
            );
          })}
        </div>

        <div className="lg:col-span-4 space-y-4">
          <Card padding="md" className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="type-card-title text-[var(--text-primary)] flex items-center gap-1.5">
                <Users className="w-4 h-4 text-[#8B2CF5]" /> Study Groups
              </div>
              <Badge tone="violet">{groups.length}</Badge>
            </div>
            {groups.map((g) => {
              const joined = joinedIds.includes(g.id);
              return (
                <div key={g.id} className="p-3 rounded-[12px] bg-[var(--bg-subtle)] border border-[var(--border-subtle)] space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-[var(--text-primary)] leading-snug">{g.name}</span>
                    <Badge tone="neutral">{g.tag}</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] text-[var(--text-muted)] inline-flex items-center gap-1">
                      <Users className="w-3 h-3" /> {g.members} members · {g.focus}
                    </span>
                    <Button
                      size="sm"
                      variant={joined ? 'secondary' : 'primary'}
                      onClick={() => {
                        setJoinedIds((prev) =>
                          prev.includes(g.id) ? prev.filter((x) => x !== g.id) : [...prev, g.id]
                        );
                        showToast(joined ? `Left ${g.name}.` : `Joined ${g.name}!`, joined ? 'info' : 'success');
                      }}
                    >
                      {joined ? 'Joined' : 'Join'}
                    </Button>
                  </div>
                </div>
              );
            })}
          </Card>

          <Card padding="md" className="space-y-3">
            <div className="type-card-title text-[var(--text-primary)] flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-[#8B2CF5]" /> Upcoming Events
            </div>
            {events.map((ev) => {
              const rsvped = rsvpIds.includes(ev.id);
              return (
                <div key={ev.id} className="p-3 rounded-[12px] bg-[var(--bg-subtle)] border border-[var(--border-subtle)] space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <div className="text-xs font-semibold text-[var(--text-primary)] leading-snug">{ev.title}</div>
                      <div className="text-[10px] text-[var(--text-muted)] mt-0.5">{ev.when} · {ev.spots}</div>
                    </div>
                  </div>
                  <p className="text-[11px] text-[var(--text-secondary)] leading-snug">{ev.desc}</p>
                  <Button
                    size="sm"
                    variant={rsvped ? 'secondary' : 'outline'}
                    className="w-full"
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

          <Card padding="md" className="space-y-3">
            <div className="type-card-title text-[var(--text-primary)] flex items-center gap-1.5">
              <Trophy className="w-4 h-4 text-[#F59E0B]" /> Top Contributors
            </div>
            {leaderboard.map((m, i) => (
              <div key={m.name} className="flex items-center gap-2.5">
                <span className="w-5 text-center font-mono text-[11px] font-bold text-[var(--text-muted)]">
                  {i + 1}
                </span>
                <Avatar name={m.name} size={28} />
                <div className="min-w-0 flex-1">
                  <div className="text-xs font-semibold text-[var(--text-primary)] truncate">{m.name}</div>
                  <div className="text-[10px] text-[var(--text-muted)]">{m.badge}</div>
                </div>
                <span className="font-mono text-[10px] text-[#8B2CF5] font-semibold inline-flex items-center gap-1">
                  <Flame className="w-3 h-3" /> {m.xp}
                </span>
              </div>
            ))}
          </Card>
        </div>
      </div>
    </div>
  );
};
