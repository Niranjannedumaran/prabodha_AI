import React, { useMemo, useState } from 'react';
import {
  Bookmark,
  BookOpen,
  FileText,
  FolderOpen,
  HardDriveDownload,
  Lock,
  Search,
} from 'lucide-react';
import { LearningResourceRecord } from '../../store/AppDataStore';
import { useSharedStore } from '../../store/useSharedStore';
import { useWorkspace } from '../../context/WorkspaceContext';
import { resourceService } from '../../services/resourceService';
import { Badge, Card } from '../../components/ui/DisplayPrimitives';
import { Button } from '../../components/ui/Button';
import { InAppResourceViewer } from './InAppResourceViewer';

export const StudentResourceLibraryPanel: React.FC = () => {
  const { academicStream, authSession, navigateTo } = useWorkspace();
  const store = useSharedStore();

  const student =
    store.students.find(
      (s) => s.email.toLowerCase() === (authSession?.email || 'alex.rivera@example.com').toLowerCase()
    ) ?? store.students[0];
  const entitlements = resourceService.getStudentEntitlements(store, student.planSlug);

  const [category, setCategory] = useState<'all' | 'pyq' | 'notes' | 'collections' | 'saved'>('all');
  const [query, setQuery] = useState('');
  const [yearFilter, setYearFilter] = useState('all');
  const [activeResource, setActiveResource] = useState<LearningResourceRecord | null>(null);

  const streamResources = useMemo(
    () => resourceService.getStudentResources(store, academicStream),
    [store, academicStream]
  );

  const years = useMemo(
    () =>
      Array.from(
        new Set(streamResources.map((r) => r.year).filter((y): y is number => typeof y === 'number'))
      ).sort((a, b) => b - a),
    [streamResources]
  );

  const filtered = useMemo(() => {
    let list = streamResources;
    if (category === 'pyq') {
      list = list.filter((r) => ['pyq', 'answer_key', 'solution'].includes(r.resourceType));
    } else if (category === 'notes') {
      list = list.filter((r) => ['notes', 'study_material', 'reference', 'syllabus'].includes(r.resourceType));
    } else if (category === 'saved') {
      list = list.filter((r) => store.bookmarkedResourceIds.includes(r.id));
    }
    if (yearFilter !== 'all') {
      list = list.filter((r) => String(r.year) === yearFilter);
    }
    return resourceService.searchResources(list, query);
  }, [streamResources, category, yearFilter, query, store.bookmarkedResourceIds]);

  const collections = store.resourceCollections.filter(
    (c) => c.stage === 'Published' && c.streamId === academicStream
  );

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {[
            { id: 'all', label: `All Resources (${streamResources.length})` },
            { id: 'pyq', label: 'Previous Year Papers' },
            { id: 'notes', label: 'Notes & Study Materials' },
            { id: 'collections', label: `Collections (${collections.length})` },
            { id: 'saved', label: 'Saved Bookmarks' },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setCategory(t.id as typeof category)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors ${
                category === t.id
                  ? 'bg-[#8B2CF5] text-white border-[#8B2CF5]'
                  : 'bg-[var(--bg-elevated)] text-[var(--text-secondary)] border-[var(--border-subtle)]'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <Button
          size="sm"
          variant="outline"
          leftIcon={<HardDriveDownload className="w-3.5 h-3.5" />}
          onClick={() => navigateTo('offline-library')}
        >
          My Offline Library
        </Button>
      </div>

      {category !== 'collections' && (
        <div className="flex flex-wrap gap-2">
          <div className="relative flex-1 min-w-[200px]">
            <Search className="w-4 h-4 text-[var(--text-muted)] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search PYQs, notes, subjects, or tags..."
              className="w-full h-9 pl-9 pr-3 rounded-[9px] bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-xs"
            />
          </div>
          {years.length > 0 && (
            <select
              value={yearFilter}
              onChange={(e) => setYearFilter(e.target.value)}
              aria-label="Filter by year"
              className="h-9 px-3 rounded-[9px] bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-xs"
            >
              <option value="all">All Years</option>
              {years.map((y) => (
                <option key={y} value={String(y)}>{y}</option>
              ))}
            </select>
          )}
        </div>
      )}

      {category === 'collections' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {collections.length === 0 ? (
            <Card padding="lg" className="md:col-span-2 text-center text-xs text-[var(--text-muted)]">
              No published collections for this stream yet.
            </Card>
          ) : (
            collections.map((col) => {
              const items = store.resources.filter(
                (r) => col.resourceIds.includes(r.id) && r.stage === 'Published'
              );
              return (
                <Card key={col.id} padding="md" className="space-y-3">
                  <div className="flex items-center gap-2">
                    <FolderOpen className="w-4 h-4 text-[#8B2CF5]" />
                    <Badge tone="violet">{col.exam}</Badge>
                  </div>
                  <h3 className="font-semibold text-sm">{col.title}</h3>
                  <p className="text-xs text-[var(--text-muted)]">{col.description}</p>
                  <div className="space-y-1.5 pt-2 border-t border-[var(--border-subtle)]">
                    {items.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setActiveResource(item)}
                        className="w-full text-left px-3 py-2 rounded-[9px] bg-[var(--bg-subtle)] hover:border-[#8B2CF5] border border-transparent text-xs flex items-center justify-between gap-2"
                      >
                        <span className="truncate font-medium">{item.title}</span>
                        <Badge tone="neutral">{item.resourceType}</Badge>
                      </button>
                    ))}
                  </div>
                </Card>
              );
            })
          )}
        </div>
      ) : filtered.length === 0 ? (
        <Card padding="lg" className="text-center text-xs text-[var(--text-muted)]">
          No published resources match your filters for {academicStream.toUpperCase()}.
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map((res) => {
            const bookmarked = store.bookmarkedResourceIds.includes(res.id);
            const locked = res.accessType === 'subscription' && !entitlements.canAccessPremiumResources;
            return (
              <Card key={res.id} padding="md" className="space-y-3 flex flex-col justify-between">
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5">
                      <Badge tone="violet">
                        {res.resourceType === 'pyq' ? (
                          <FileText className="w-3 h-3 mr-1 inline" />
                        ) : (
                          <BookOpen className="w-3 h-3 mr-1 inline" />
                        )}
                        {res.resourceType.toUpperCase()}
                      </Badge>
                      {res.year && <Badge tone="neutral">{res.year}</Badge>}
                    </div>
                    <Badge tone={locked ? 'warning' : res.accessType === 'free' ? 'success' : 'lime'}>
                      {locked ? (
                        <>
                          <Lock className="w-3 h-3 mr-1 inline" /> Subscription Required
                        </>
                      ) : res.accessType === 'free' ? (
                        'Free Online'
                      ) : (
                        'Included in Plan'
                      )}
                    </Badge>
                  </div>
                  <h3 className="font-semibold text-sm text-[var(--text-primary)]">{res.title}</h3>
                  <p className="text-xs text-[var(--text-muted)] line-clamp-2">{res.description}</p>
                  <div className="text-[11px] text-[var(--text-muted)]">
                    {res.exam} · {res.subject} {res.session ? `· ${res.session}` : ''} · v{res.version}
                  </div>
                </div>

                <div className="flex items-center justify-between gap-2 pt-2 border-t border-[var(--border-subtle)]">
                  <Button size="sm" variant="primary" onClick={() => setActiveResource(res)}>
                    Read in Prabodha
                  </Button>
                  <Button
                    size="sm"
                    variant={bookmarked ? 'secondary' : 'ghost'}
                    leftIcon={<Bookmark className="w-3.5 h-3.5" />}
                    onClick={() => resourceService.toggleBookmark(res.id)}
                  >
                    {bookmarked ? 'Saved' : 'Save'}
                  </Button>
                </div>
              </Card>
            );
          })}
        </div>
      )}

      {activeResource && (
        <InAppResourceViewer
          resource={activeResource}
          onClose={() => setActiveResource(null)}
          onSelectResource={(next) => setActiveResource(next)}
        />
      )}
    </div>
  );
};
