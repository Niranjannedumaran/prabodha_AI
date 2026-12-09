import React, { useState } from 'react';
import { Copy, Gift, MapPin, Plus, RefreshCw, Tag } from 'lucide-react';
import { useAdminAuth } from '../context/AdminAuthContext';
import { hasPermission } from '../permissions/rbac';
import { mockApi } from '../../services/mockApi';
import { SubscriptionPlanRecord } from '../../store/AppDataStore';
import {
  AdminDataTable,
  AdminKpiCard,
  AdminPageHeader,
  AdminPermissionGuard,
  AdminStatusBadge,
} from '../shared/AdminComponents';
import { Badge, Card, ProgressBar, Tabs } from '../../components/ui/DisplayPrimitives';
import { Button } from '../../components/ui/Button';

export const AdminSubscriptions: React.FC = () => {
  const { store, metrics, adminUser, actor, requestConfirmation, showAdminToast } = useAdminAuth();
  const [tab, setTab] = useState<'overview' | 'plans' | 'subscribers' | 'invoices'>('plans');
  const canEdit = hasPermission(adminUser?.role, 'subscriptions', 'edit');

  const [newName, setNewName] = useState('');
  const [newSlug, setNewSlug] = useState('');
  const [newMonthly, setNewMonthly] = useState('799');
  const [newAnnual, setNewAnnual] = useState('7990');
  const [newTrial, setNewTrial] = useState('7');
  const [newFeatures, setNewFeatures] = useState('Priority AI Agent, Unlimited Diagnostics, Career Mentor');

  const [editingPlan, setEditingPlan] = useState<SubscriptionPlanRecord | null>(null);
  const [editPrice, setEditPrice] = useState('');

  return (
    <AdminPermissionGuard resource="subscriptions" action="view">
      <div className="space-y-6">
        <AdminPageHeader
          badge="Monetization · Subscriptions & Billing"
          title="Subscriptions, Plans & Pricing Control"
          subtitle="Create plans, update pricing, and manage student entitlements. Confirmed changes immediately update the Student Checkout & Pricing UI."
        />

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <AdminKpiCard label="Active / Trial" value={`${metrics.activeSubscriptions} / ${metrics.trialSubscriptions}`} sublabel={`${metrics.cancelledSubscriptions} cancelled/revoked`} definition="Active and trial student subscriptions" source="Subscriptions" tone="success" />
          <AdminKpiCard label="Paid vs Free" value={`${metrics.paidUsers} / ${metrics.freeUsers}`} sublabel="Active paying vs free tier" definition="Distribution of paying vs free users" source="Subscribers" tone="violet" />
          <AdminKpiCard label="Monthly Recurring" value={`₹${metrics.mrrInr.toLocaleString()}`} sublabel={`ARR: ₹${metrics.arrInr.toLocaleString()}`} definition="Monthly recurring revenue from active plans" source="Revenue" tone="info" />
          <AdminKpiCard label="Billing Invoices" value={store.invoices.length} sublabel="Historical prices preserved" definition="Recorded subscription invoices" source="Billing" tone="warning" />
        </div>

        <Tabs
          activeId={tab}
          onChange={(id) => setTab(id as typeof tab)}
          items={[
            { id: 'plans', label: `Plans & Pricing (${store.plans.length})` },
            { id: 'subscribers', label: `Student Subscriptions (${store.students.length})` },
            { id: 'invoices', label: `Invoices (${store.invoices.length})` },
            { id: 'overview', label: 'Plan Distribution' },
          ]}
        />

        {tab === 'plans' && (
          <div className="space-y-5">
            {canEdit && (
              <Card padding="md" className="space-y-3">
                <div className="text-xs font-bold uppercase tracking-[0.1em] text-[var(--text-muted)]">
                  Create New Subscription Plan
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-2.5">
                  <input value={newName} onChange={(e) => setNewName(e.target.value)} placeholder="Plan Name (e.g. Premium)" className="h-9 px-3 rounded-[9px] bg-[var(--bg-subtle)] border border-[var(--border-subtle)] text-xs" />
                  <input value={newSlug} onChange={(e) => setNewSlug(e.target.value)} placeholder="Slug (e.g. premium)" className="h-9 px-3 rounded-[9px] bg-[var(--bg-subtle)] border border-[var(--border-subtle)] text-xs" />
                  <input type="number" value={newMonthly} onChange={(e) => setNewMonthly(e.target.value)} placeholder="Monthly ₹" className="h-9 px-3 rounded-[9px] bg-[var(--bg-subtle)] border border-[var(--border-subtle)] text-xs" />
                  <input type="number" value={newAnnual} onChange={(e) => setNewAnnual(e.target.value)} placeholder="Annual ₹" className="h-9 px-3 rounded-[9px] bg-[var(--bg-subtle)] border border-[var(--border-subtle)] text-xs" />
                  <input type="number" value={newTrial} onChange={(e) => setNewTrial(e.target.value)} placeholder="Trial Days" className="h-9 px-3 rounded-[9px] bg-[var(--bg-subtle)] border border-[var(--border-subtle)] text-xs" />
                  <Button
                    size="sm"
                    variant="primary"
                    leftIcon={<Plus className="w-3.5 h-3.5" />}
                    onClick={() => {
                      if (!newName.trim()) return;
                      const monthly = Number(newMonthly) || 0;
                      const annual = Number(newAnnual) || monthly * 10;
                      const slug = (newSlug || newName).trim().toLowerCase().replace(/[^a-z0-9]+/g, '-');
                      requestConfirmation({
                        title: `Create Subscription Plan "${newName}"?`,
                        description: 'New plan will become immediately available in Student Checkout & Pricing.',
                        currentValue: `${store.plans.length} active catalog plans`,
                        proposedValue: `${newName} (${slug}) · ₹${monthly}/mo · ₹${annual}/yr`,
                        affectedScope: 'All students viewing Upgrade Checkout',
                        notificationSent: false,
                        reversible: true,
                        consequences: 'Students will be able to select and subscribe to this plan.',
                        onConfirm: async (reason) => {
                          await mockApi.subscriptions.createPlan(
                            actor,
                            {
                              slug,
                              name: newName.trim(),
                              description: `${newName.trim()} subscription tier.`,
                              monthlyPriceInr: monthly,
                              annualPriceInr: annual,
                              trialDays: Number(newTrial) || 0,
                              discountPercent: 0,
                              features: newFeatures.split(',').map((s) => s.trim()).filter(Boolean),
                              quotas: {
                                mentorTurnsPerDay: 250,
                                assessmentsPerMonth: 100,
                                canViewOnline: true,
                                canSaveOffline: monthly > 0,
                                canAccessPremiumResources: monthly > 0,
                                maxOfflineResources: monthly > 0 ? 50 : 0,
                                offlineExpiryPolicy: monthly > 0 ? 'subscription-end' : 'none',
                              },
                              status: 'active',
                            },
                            reason
                          );
                          setNewName('');
                          setNewSlug('');
                          showAdminToast(`Created plan "${newName}" and synced to Student Portal.`);
                        },
                      });
                    }}
                  >
                    Create Plan
                  </Button>
                </div>
                <input value={newFeatures} onChange={(e) => setNewFeatures(e.target.value)} placeholder="Comma-separated features..." className="w-full h-9 px-3 rounded-[9px] bg-[var(--bg-subtle)] border border-[var(--border-subtle)] text-xs" />
              </Card>
            )}

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {store.plans.map((p) => (
                <Card key={p.id} padding="lg" className="space-y-3 flex flex-col justify-between">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <Badge tone="violet">v{p.version} · {p.slug}</Badge>
                      <AdminStatusBadge status={p.status} />
                    </div>
                    <h3 className="font-display font-bold text-lg">{p.name}</h3>
                    <div className="font-mono text-xl font-bold text-[#8B2CF5] dark:text-[#C98AFF]">
                      ₹{p.monthlyPriceInr}/mo <span className="text-xs font-normal text-[var(--text-muted)]">· ₹{p.annualPriceInr}/yr</span>
                    </div>
                    <p className="text-xs text-[var(--text-muted)]">{p.description}</p>
                    <ul className="text-[11px] space-y-1 text-[var(--text-secondary)] list-disc pl-4">
                      {p.features.map((f) => <li key={f}>{f}</li>)}
                    </ul>
                  </div>

                  {canEdit && (
                    <div className="pt-3 border-t border-[var(--border-subtle)] flex flex-wrap gap-1.5">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => {
                          setEditingPlan(p);
                          setEditPrice(String(p.monthlyPriceInr));
                        }}
                      >
                        Edit Price
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        leftIcon={<Copy className="w-3 h-3" />}
                        onClick={() =>
                          requestConfirmation({
                            title: `Duplicate Plan "${p.name}"?`,
                            description: 'Creates a disabled copy of this plan for safe editing.',
                            currentValue: p.name,
                            proposedValue: `${p.name} (Copy) · Disabled`,
                            affectedScope: 'Plan Catalog',
                            reversible: true,
                            consequences: 'New draft copy is created without affecting active subscribers.',
                            onConfirm: async (reason) => {
                              await mockApi.subscriptions.duplicatePlan(actor, p.id, reason);
                              showAdminToast(`Duplicated "${p.name}".`);
                            },
                          })
                        }
                      >
                        Duplicate
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => {
                          const nextStatus = p.status === 'active' ? 'disabled' : 'active';
                          requestConfirmation({
                            title: `${nextStatus === 'active' ? 'Enable' : 'Disable'} Plan "${p.name}"?`,
                            description: 'Controls whether this plan appears in Student Checkout.',
                            currentValue: p.status,
                            proposedValue: nextStatus,
                            affectedScope: 'Student Upgrade Checkout',
                            reversible: true,
                            consequences: 'Existing subscribers keep their terms; new checkouts follow the new status.',
                            onConfirm: async (reason) => {
                              await mockApi.subscriptions.updatePlan(actor, p.id, { status: nextStatus }, reason);
                              showAdminToast(`Plan "${p.name}" set to ${nextStatus}.`);
                            },
                          });
                        }}
                      >
                        {p.status === 'active' ? 'Disable' : 'Enable'}
                      </Button>
                      {p.status !== 'archived' && p.slug !== 'free' && (
                        <Button
                          size="sm"
                          variant="danger"
                          onClick={() =>
                            requestConfirmation({
                              title: `Archive Plan "${p.name}"?`,
                              description: 'Obsolete plans are hidden from new signups while preserving historical invoices.',
                              currentValue: p.status,
                              proposedValue: 'archived',
                              affectedScope: 'Student Checkout & Plan Catalog',
                              reversible: false,
                              highRisk: true,
                              consequences: 'Plan will no longer be purchasable by students.',
                              onConfirm: async (reason) => {
                                await mockApi.subscriptions.updatePlan(actor, p.id, { status: 'archived' }, reason);
                                showAdminToast(`Archived plan "${p.name}".`);
                              },
                            })
                          }
                        >
                          Archive
                        </Button>
                      )}
                    </div>
                  )}
                </Card>
              ))}
            </div>

            {editingPlan && (
              <Card padding="md" className="border-[#8B2CF5] flex flex-wrap items-center justify-between gap-3">
                <div className="text-xs">
                  Editing Monthly Price for <strong>{editingPlan.name}</strong> (Current: ₹{editingPlan.monthlyPriceInr}/mo)
                </div>
                <div className="flex items-center gap-2">
                  <input type="number" value={editPrice} onChange={(e) => setEditPrice(e.target.value)} className="w-28 h-9 px-3 rounded-[9px] bg-[var(--bg-subtle)] border border-[var(--border-subtle)] text-xs font-mono" />
                  <Button
                    size="sm"
                    variant="primary"
                    onClick={() => {
                      const nextMonthly = Number(editPrice) || 0;
                      const target = editingPlan;
                      requestConfirmation({
                        title: `Change Pricing for "${target.name}"?`,
                        description: 'Updates live student pricing. Historical invoices remain immutable.',
                        currentValue: `₹${target.monthlyPriceInr}/mo`,
                        proposedValue: `₹${nextMonthly}/mo (₹${nextMonthly * 10}/yr)`,
                        affectedScope: 'Student Pricing & Upgrade Checkout',
                        reversible: true,
                        highRisk: true,
                        consequences: 'New checkouts will charge the updated amount; past invoices are untouched.',
                        onConfirm: async (reason) => {
                          await mockApi.subscriptions.updatePlan(
                            actor,
                            target.id,
                            { monthlyPriceInr: nextMonthly, annualPriceInr: nextMonthly * 10 },
                            reason
                          );
                          setEditingPlan(null);
                          showAdminToast(`Updated "${target.name}" pricing to ₹${nextMonthly}/mo.`);
                        },
                      });
                    }}
                  >
                    Preview &amp; Confirm Price
                  </Button>
                  <Button size="sm" variant="ghost" onClick={() => setEditingPlan(null)}>Cancel</Button>
                </div>
              </Card>
            )}
          </div>
        )}

        {tab === 'subscribers' && (
          <AdminDataTable
            rows={store.students}
            searchPlaceholder="Search subscribers..."
            searchMatch={(r, q) => r.name.toLowerCase().includes(q) || r.email.toLowerCase().includes(q) || r.planSlug.toLowerCase().includes(q)}
            columns={[
              { key: 'name', header: 'Student', render: (r) => <div><div className="font-semibold">{r.name}</div><div className="text-[11px] text-[var(--text-muted)]">{r.email}</div></div> },
              { key: 'plan', header: 'Current Plan', render: (r) => <Badge tone="violet">{r.planSlug}</Badge> },
              { key: 'status', header: 'Sub Status', render: (r) => <AdminStatusBadge status={r.subscriptionStatus} /> },
              { key: 'renewal', header: 'Renewal', render: (r) => <span className="font-mono">{r.renewalDate}</span> },
              {
                key: 'actions',
                header: 'Entitlement Actions',
                render: (r) =>
                  canEdit ? (
                    <div className="flex flex-wrap gap-1.5">
                      <select
                        aria-label={`Assign plan for ${r.name}`}
                        value={r.planId}
                        onChange={(e) => {
                          const nextPlan = store.plans.find((p) => p.id === e.target.value);
                          if (!nextPlan) return;
                          requestConfirmation({
                            title: `Change Plan for ${r.name}?`,
                            description: 'Immediately updates student entitlements and Pro access.',
                            currentValue: `${r.planSlug} (${r.subscriptionStatus})`,
                            proposedValue: `${nextPlan.name} (active)`,
                            affectedScope: `Student: ${r.email}`,
                            reversible: true,
                            consequences: 'Student UI unlocks or restricts Pro features based on the assigned plan.',
                            onConfirm: async (reason) => {
                              await mockApi.subscriptions.updateStudentSubscription(
                                actor,
                                r.id,
                                { planId: nextPlan.id, subscriptionStatus: 'active' },
                                reason
                              );
                              showAdminToast(`Assigned ${nextPlan.name} to ${r.name}.`);
                            },
                          });
                        }}
                        className="h-8 px-2 rounded-lg bg-[var(--bg-subtle)] border border-[var(--border-subtle)] text-[11px]"
                      >
                        {store.plans.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
                      </select>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => {
                          const nextStatus = r.subscriptionStatus === 'paused' ? 'active' : 'paused';
                          requestConfirmation({
                            title: `${nextStatus === 'paused' ? 'Pause' : 'Resume'} Subscription for ${r.name}?`,
                            description: 'Updates student subscription state.',
                            currentValue: r.subscriptionStatus,
                            proposedValue: nextStatus,
                            affectedScope: r.email,
                            reversible: true,
                            consequences: 'Student entitlement state reflects the change.',
                            onConfirm: async (reason) => {
                              await mockApi.subscriptions.updateStudentSubscription(actor, r.id, { subscriptionStatus: nextStatus }, reason);
                              showAdminToast(`Subscription ${nextStatus} for ${r.name}.`);
                            },
                          });
                        }}
                      >
                        {r.subscriptionStatus === 'paused' ? 'Resume' : 'Pause'}
                      </Button>
                      <Button
                        size="sm"
                        variant="danger"
                        onClick={() =>
                          requestConfirmation({
                            title: `Revoke Access for ${r.name}?`,
                            description: 'Immediately downgrades student to Free tier and revokes paid entitlements.',
                            currentValue: `${r.planSlug} (${r.subscriptionStatus})`,
                            proposedValue: 'free (revoked)',
                            affectedScope: r.email,
                            reversible: true,
                            highRisk: true,
                            consequences: 'Student loses Pro workspace features immediately.',
                            onConfirm: async (reason) => {
                              await mockApi.subscriptions.updateStudentSubscription(actor, r.id, { subscriptionStatus: 'revoked' }, reason);
                              showAdminToast(`Revoked paid subscription for ${r.name}.`);
                            },
                          })
                        }
                      >
                        Revoke
                      </Button>
                    </div>
                  ) : null,
              },
            ]}
          />
        )}

        {tab === 'invoices' && (
          <AdminDataTable
            rows={store.invoices}
            searchPlaceholder="Search invoices or coupon codes..."
            searchMatch={(r, q) => r.studentName.toLowerCase().includes(q) || r.planName.toLowerCase().includes(q) || (r.couponCode ?? '').toLowerCase().includes(q)}
            columns={[
              { key: 'id', header: 'Invoice ID', render: (r) => <span className="font-mono">{r.id}</span> },
              { key: 'student', header: 'Learner', render: (r) => <span className="font-semibold">{r.studentName}</span> },
              { key: 'plan', header: 'Plan Snapshot', render: (r) => r.planName },
              { key: 'amount', header: 'Amount', render: (r) => <span className="font-mono font-semibold">₹{r.amountInr}</span> },
              { key: 'coupon', header: 'Discount', render: (r) => r.couponCode ? <Badge tone="lime">{r.couponCode} (-₹{r.discountInr})</Badge> : r.discountInr > 0 ? <Badge tone="violet">Referral (-₹{r.discountInr})</Badge> : '—' },
              { key: 'status', header: 'Status', render: (r) => <AdminStatusBadge status={r.status} /> },
              {
                key: 'refund',
                header: 'Action',
                render: (r) =>
                  canEdit && r.status === 'paid' ? (
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() =>
                        requestConfirmation({
                          title: `Refund Invoice ${r.id}?`,
                          description: `Marks invoice for ${r.studentName} (₹${r.amountInr}) as refunded.`,
                          currentValue: r.status,
                          proposedValue: 'refunded',
                          affectedScope: r.studentName,
                          reversible: false,
                          highRisk: true,
                          consequences: 'Invoice status changes to refunded in billing history.',
                          onConfirm: async (reason) => {
                            await mockApi.subscriptions.refundInvoice(actor, r.id, reason);
                            showAdminToast(`Refunded invoice ${r.id}.`);
                          },
                        })
                      }
                    >
                      Refund
                    </Button>
                  ) : null,
              },
            ]}
          />
        )}

        {tab === 'overview' && (
          <Card padding="lg" className="space-y-4">
            <h3 className="type-section-title">Plan-Wise Subscriber Distribution</h3>
            {store.plans.map((p) => {
              const count = store.students.filter((s) => s.planId === p.id).length;
              const pct = Math.round((count / Math.max(1, store.students.length)) * 100);
              return (
                <div key={p.id} className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="font-semibold">{p.name}</span>
                    <span className="font-mono text-[var(--text-muted)]">{count} learners ({pct}%)</span>
                  </div>
                  <ProgressBar value={pct} size="sm" />
                </div>
              );
            })}
          </Card>
        )}
      </div>
    </AdminPermissionGuard>
  );
};

export const AdminCoupons: React.FC = () => {
  const { store, adminUser, actor, requestConfirmation, showAdminToast } = useAdminAuth();
  const canEdit = hasPermission(adminUser?.role, 'coupons', 'create');

  const [code, setCode] = useState('');
  const [discountType, setDiscountType] = useState<'percent' | 'fixed'>('percent');
  const [discountValue, setDiscountValue] = useState('25');
  const [minPurchase, setMinPurchase] = useState('199');
  const [expiresAt, setExpiresAt] = useState('2027-12-31');

  return (
    <AdminPermissionGuard resource="coupons" action="view">
      <div className="space-y-6">
        <AdminPageHeader
          badge="Monetization · Promotions"
          title="Coupons & Discounts"
          subtitle="Create and manage coupon codes. Student Upgrade Checkout validates and applies active codes from this shared store."
        />

        {canEdit && (
          <Card padding="md" className="space-y-3">
            <div className="text-xs font-bold uppercase tracking-[0.1em] text-[var(--text-muted)]">
              Create Coupon Code
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-2.5">
              <div className="flex gap-1">
                <input value={code} onChange={(e) => setCode(e.target.value.toUpperCase())} placeholder="CODE25" className="flex-1 min-w-0 h-9 px-3 rounded-[9px] bg-[var(--bg-subtle)] border border-[var(--border-subtle)] text-xs font-mono uppercase" />
                <button
                  type="button"
                  title="Generate random code"
                  onClick={() => setCode(`PRAB${Math.floor(1000 + Math.random() * 9000)}`)}
                  className="h-9 px-2 rounded-[9px] bg-[var(--bg-subtle)] border border-[var(--border-subtle)]"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                </button>
              </div>
              <select value={discountType} onChange={(e) => setDiscountType(e.target.value as 'percent' | 'fixed')} className="h-9 px-3 rounded-[9px] bg-[var(--bg-subtle)] border border-[var(--border-subtle)] text-xs">
                <option value="percent">Percent (%)</option>
                <option value="fixed">Fixed (₹)</option>
              </select>
              <input type="number" value={discountValue} onChange={(e) => setDiscountValue(e.target.value)} placeholder="Value" className="h-9 px-3 rounded-[9px] bg-[var(--bg-subtle)] border border-[var(--border-subtle)] text-xs" />
              <input type="number" value={minPurchase} onChange={(e) => setMinPurchase(e.target.value)} placeholder="Min ₹" className="h-9 px-3 rounded-[9px] bg-[var(--bg-subtle)] border border-[var(--border-subtle)] text-xs" />
              <input type="date" value={expiresAt} onChange={(e) => setExpiresAt(e.target.value)} className="h-9 px-3 rounded-[9px] bg-[var(--bg-subtle)] border border-[var(--border-subtle)] text-xs" />
              <Button
                size="sm"
                variant="primary"
                leftIcon={<Tag className="w-3.5 h-3.5" />}
                onClick={() => {
                  const finalCode = code.trim().toUpperCase();
                  if (!finalCode) return;
                  requestConfirmation({
                    title: `Publish Coupon "${finalCode}"?`,
                    description: 'Students will immediately be able to redeem this coupon in Checkout.',
                    currentValue: `${store.coupons.length} coupons`,
                    proposedValue: `${finalCode} (${discountValue}${discountType === 'percent' ? '%' : '₹'} off, min ₹${minPurchase})`,
                    affectedScope: 'All eligible Student Checkouts',
                    reversible: true,
                    consequences: 'Redemptions will discount checkout totals up to the configured limit.',
                    onConfirm: async (reason) => {
                      await mockApi.coupons.createCoupon(
                        actor,
                        {
                          code: finalCode,
                          discountType,
                          discountValue: Number(discountValue) || 10,
                          maxDiscountInr: discountType === 'percent' ? 300 : Number(discountValue) || 100,
                          minPurchaseInr: Number(minPurchase) || 0,
                          startsAt: new Date().toISOString().slice(0, 10),
                          expiresAt,
                          maxRedemptions: 100,
                          allowedPlans: [],
                          allowedStreams: [],
                          status: 'active',
                        },
                        reason
                      );
                      setCode('');
                      showAdminToast(`Coupon "${finalCode}" is now active for students.`);
                    },
                  });
                }}
              >
                Create Coupon
              </Button>
            </div>
          </Card>
        )}

        <AdminDataTable
          rows={store.coupons}
          searchPlaceholder="Search coupon codes..."
          searchMatch={(r, q) => r.code.toLowerCase().includes(q)}
          columns={[
            { key: 'code', header: 'Code', render: (r) => <span className="font-mono font-bold text-[#8B2CF5]">{r.code}</span> },
            { key: 'discount', header: 'Discount', render: (r) => r.discountType === 'percent' ? `${r.discountValue}% (max ₹${r.maxDiscountInr})` : `₹${r.discountValue} flat` },
            { key: 'min', header: 'Min Order', render: (r) => `₹${r.minPurchaseInr}` },
            { key: 'usage', header: 'Redemptions', render: (r) => <span className="font-mono">{r.redemptionCount} / {r.maxRedemptions}</span> },
            { key: 'expiry', header: 'Expires', render: (r) => r.expiresAt },
            { key: 'status', header: 'Status', render: (r) => <AdminStatusBadge status={r.status} /> },
            {
              key: 'actions',
              header: 'Control',
              render: (r) =>
                canEdit ? (
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => {
                      const next = r.status === 'active' ? 'disabled' : 'active';
                      requestConfirmation({
                        title: `${next === 'active' ? 'Enable' : 'Disable'} Coupon ${r.code}?`,
                        description: 'Updates whether students can apply this coupon in Checkout.',
                        currentValue: r.status,
                        proposedValue: next,
                        affectedScope: 'Student Checkout Validation',
                        reversible: true,
                        consequences: 'Disabled coupons immediately return invalid in Checkout.',
                        onConfirm: async (reason) => {
                          await mockApi.coupons.updateCoupon(actor, r.id, { status: next }, reason);
                          showAdminToast(`Coupon ${r.code} ${next}.`);
                        },
                      });
                    }}
                  >
                    {r.status === 'active' ? 'Disable' : 'Enable'}
                  </Button>
                ) : null,
            },
          ]}
        />
      </div>
    </AdminPermissionGuard>
  );
};

export const AdminReferrals: React.FC = () => {
  const { store, metrics, adminUser, actor, requestConfirmation, showAdminToast } = useAdminAuth();
  const canEdit = hasPermission(adminUser?.role, 'referrals', 'moderate');

  const activeCamp = store.referralCampaigns[0];
  const [campName, setCampName] = useState(activeCamp?.name ?? 'Refer 5 Friends · Unlock 15% Off');
  const [reqCount, setReqCount] = useState(String(activeCamp?.requiredQualifiedReferrals ?? 5));
  const [rewardPct, setRewardPct] = useState(String(activeCamp?.rewardValue ?? 15));
  const [repeatRewards, setRepeatRewards] = useState(activeCamp?.repeatRewards ?? true);
  const [allowStacking, setAllowStacking] = useState(activeCamp?.allowStacking ?? false);

  const conversionRate = metrics.totalReferrals
    ? Math.round((metrics.qualifiedReferrals / metrics.totalReferrals) * 100)
    : 0;

  const regionCounts = store.referrals.reduce<Record<string, number>>((acc, r) => {
    acc[r.region] = (acc[r.region] || 0) + 1;
    return acc;
  }, {});

  return (
    <AdminPermissionGuard resource="referrals" action="view">
      <div className="space-y-6">
        <AdminPageHeader
          badge="Monetization · Refer & Earn Engine"
          title="Referrals, Milestones & Reward Rules"
          subtitle="Configure the 5-referral → 15% discount rule, qualify/reject referrals, and monitor unlocked student rewards."
        />

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <AdminKpiCard label="Qualified Referrals" value={`${metrics.qualifiedReferrals} / ${metrics.totalReferrals}`} sublabel={`${conversionRate}% qualification rate`} definition="Unique qualified referrals" source="Referrals" tone="violet" />
          <AdminKpiCard label="Unlocked Rewards" value={store.referralRewards.filter((r) => r.status === 'available').length} sublabel="Ready for student checkout" definition="Available referral discount rewards" source="Wallet" tone="success" />
          <AdminKpiCard label="Redeemed Rewards" value={store.referralRewards.filter((r) => r.status === 'redeemed').length} sublabel="Applied to subscriptions" definition="Redeemed referral discounts" source="Checkout" tone="info" />
          <AdminKpiCard label="Active Rule" value={`${activeCamp?.requiredQualifiedReferrals ?? 5} → ${activeCamp?.rewardValue ?? 15}%`} sublabel={activeCamp?.enabled ? 'Campaign Enabled' : 'Campaign Paused'} definition="Current referral threshold and discount %" source="Campaign" tone="warning" />
        </div>

        {canEdit && activeCamp && (
          <Card padding="md" className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-bold uppercase tracking-[0.1em] text-[var(--text-muted)]">
                Configure Active Campaign Rules (Existing earned rewards keep their original %)
              </span>
              <Button
                size="sm"
                variant="ghost"
                onClick={() =>
                  requestConfirmation({
                    title: `${activeCamp.enabled ? 'Pause' : 'Activate'} Campaign "${activeCamp.name}"?`,
                    description: 'Controls whether students see and earn rewards under this campaign.',
                    currentValue: activeCamp.enabled ? 'Enabled' : 'Paused',
                    proposedValue: activeCamp.enabled ? 'Paused' : 'Enabled',
                    affectedScope: 'Student Refer & Earn Dashboard',
                    reversible: true,
                    consequences: 'Students will immediately see the updated campaign state.',
                    onConfirm: async (reason) => {
                      await mockApi.referrals.updateCampaign(actor, activeCamp.id, { enabled: !activeCamp.enabled }, reason);
                      showAdminToast(`Campaign ${!activeCamp.enabled ? 'activated' : 'paused'}.`);
                    },
                  })
                }
              >
                {activeCamp.enabled ? 'Pause Campaign' : 'Activate Campaign'}
              </Button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5 items-center">
              <input value={campName} onChange={(e) => setCampName(e.target.value)} placeholder="Campaign Name" className="h-9 px-3 rounded-[9px] bg-[var(--bg-subtle)] border border-[var(--border-subtle)] text-xs" />
              <input type="number" value={reqCount} onChange={(e) => setReqCount(e.target.value)} placeholder="Required Referrals" className="h-9 px-3 rounded-[9px] bg-[var(--bg-subtle)] border border-[var(--border-subtle)] text-xs" />
              <input type="number" value={rewardPct} onChange={(e) => setRewardPct(e.target.value)} placeholder="Discount %" className="h-9 px-3 rounded-[9px] bg-[var(--bg-subtle)] border border-[var(--border-subtle)] text-xs" />
              <div className="flex items-center gap-3 text-xs">
                <label className="inline-flex items-center gap-1.5 cursor-pointer">
                  <input type="checkbox" checked={repeatRewards} onChange={(e) => setRepeatRewards(e.target.checked)} />
                  <span>Repeat</span>
                </label>
                <label className="inline-flex items-center gap-1.5 cursor-pointer">
                  <input type="checkbox" checked={allowStacking} onChange={(e) => setAllowStacking(e.target.checked)} />
                  <span>Stackable</span>
                </label>
              </div>
              <Button
                size="sm"
                variant="primary"
                leftIcon={<Gift className="w-3.5 h-3.5" />}
                onClick={() =>
                  requestConfirmation({
                    title: `Update Referral Campaign Rules?`,
                    description: 'Applies to future qualifications while preserving already-unlocked student rewards.',
                    currentValue: `${activeCamp.requiredQualifiedReferrals} referrals -> ${activeCamp.rewardValue}% off`,
                    proposedValue: `${Number(reqCount) || 5} referrals -> ${Number(rewardPct) || 15}% off`,
                    affectedScope: 'Student Refer & Earn + Future Rewards',
                    reversible: true,
                    highRisk: true,
                    consequences: 'New reward unlocks will use the updated threshold and percentage.',
                    onConfirm: async (reason) => {
                      await mockApi.referrals.updateCampaign(
                        actor,
                        activeCamp.id,
                        {
                          name: campName.trim() || activeCamp.name,
                          requiredQualifiedReferrals: Math.max(1, Number(reqCount) || 5),
                          rewardValue: Math.max(1, Math.min(100, Number(rewardPct) || 15)),
                          repeatRewards,
                          allowStacking,
                        },
                        reason
                      );
                      showAdminToast('Updated referral campaign rules.');
                    },
                  })
                }
              >
                Save Rules
              </Button>
            </div>
          </Card>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8 space-y-4">
            <AdminDataTable
              rows={store.referrals}
              searchPlaceholder="Search referral codes, emails, or regions..."
              searchMatch={(r, q) =>
                r.referralCode.toLowerCase().includes(q) ||
                r.referredEmail.toLowerCase().includes(q) ||
                r.region.toLowerCase().includes(q)
              }
              columns={[
                { key: 'code', header: 'Code', render: (r) => <span className="font-mono font-semibold">{r.referralCode}</span> },
                { key: 'referred', header: 'Referred Member', render: (r) => <div><div className="font-semibold">{r.referredName}</div><div className="text-[11px] text-[var(--text-muted)]">{r.referredEmail}</div></div> },
                { key: 'region', header: 'Region', render: (r) => r.region },
                { key: 'status', header: 'Status', render: (r) => <AdminStatusBadge status={r.status} /> },
                {
                  key: 'actions',
                  header: 'Decision',
                  render: (r) =>
                    canEdit && r.status !== 'qualified' ? (
                      <div className="flex gap-1">
                        <Button
                          size="sm"
                          variant="secondary"
                          onClick={() =>
                            requestConfirmation({
                              title: `Qualify Referral for ${r.referredName}?`,
                              description: 'Counts this referral toward the referrer’s 5-referral milestone.',
                              currentValue: r.status,
                              proposedValue: 'qualified',
                              affectedScope: r.referrerEmail,
                              reversible: true,
                              consequences: 'Automatically unlocks a 15% reward if threshold is reached.',
                              onConfirm: async (reason) => {
                                await mockApi.referrals.decideReferral(actor, r.id, 'qualified', reason);
                                showAdminToast(`Qualified referral for ${r.referredName}.`);
                              },
                            })
                          }
                        >
                          Qualify
                        </Button>
                        {r.status !== 'ineligible' && (
                          <Button
                            size="sm"
                            variant="danger"
                            onClick={() =>
                              requestConfirmation({
                                title: `Mark ${r.referredName} Ineligible?`,
                                description: 'Excludes this referral from reward progress.',
                                currentValue: r.status,
                                proposedValue: 'ineligible',
                                affectedScope: r.referrerEmail,
                                reversible: true,
                                consequences: 'Referral will not count toward unlocking rewards.',
                                onConfirm: async (reason) => {
                                  await mockApi.referrals.decideReferral(actor, r.id, 'ineligible', reason);
                                  showAdminToast(`Marked ${r.referredName} ineligible.`);
                                },
                              })
                            }
                          >
                            Reject
                          </Button>
                        )}
                      </div>
                    ) : null,
                },
              ]}
            />
          </div>

          <Card padding="lg" className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#8B2CF5]" />
              <h3 className="type-card-title">Regional Attribution</h3>
            </div>
            <div className="space-y-2.5">
              {Object.entries(regionCounts).map(([region, count]) => (
                <div key={region} className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="font-medium">{region}</span>
                    <span className="font-mono text-[var(--text-muted)]">{count} referrals</span>
                  </div>
                  <ProgressBar value={Math.min(100, count * 35)} size="sm" />
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </AdminPermissionGuard>
  );
};
