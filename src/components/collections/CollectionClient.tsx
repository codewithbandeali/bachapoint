'use client';

import React, { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { ArrowUpDown, Banknote, ChevronLeft, ChevronRight, Instagram, SlidersHorizontal, Truck, X } from 'lucide-react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import ProductCard from '@/components/home/ProductCard';
import { BUDGET_BANDS, SORT_OPTIONS, type CollectionDef, type SortKey } from '@/lib/collections';
import { discountPercent, inStockFirst, isInStock } from '@/lib/product-utils';

const PER_PAGE_OPTIONS = [12, 24, 36, 48];
const DISCOUNT_OPTIONS = [10, 25, 50];
const AGE_LABELS: Record<string, string> = {
  infant: 'Infant (0-1)',
  toddler: 'Toddler (1-3)',
  'pre-schooler': 'Pre-schooler (3-6)',
  'school-aged': 'School aged (6-11)',
  adolescent: 'Adolescent (11-19)',
};

const toInt = (v: string | null, fallback: number) => {
  const n = Number.parseInt(v ?? '', 10);
  return Number.isFinite(n) ? n : fallback;
};

export default function CollectionClient({ slug, collection }: { slug: string; collection: CollectionDef }) {
  return (
    <Suspense fallback={null}>
      <CollectionInner slug={slug} collection={collection} />
    </Suspense>
  );
}

function CollectionInner({ slug, collection }: { slug: string; collection: CollectionDef }) {
  const router = useRouter();
  const pathname = usePathname();
  const search = useSearchParams();

  const products = collection.products;

  // ---------- facets that exist in the data ----------
  const prices = useMemo(() => products.map(p => p.price), [products]);
  const floor = prices.length ? Math.floor(Math.min(...prices) / 50) * 50 : 0;
  const ceil = prices.length ? Math.ceil(Math.max(...prices) / 50) * 50 : 0;
  const ageOptions = useMemo(() => Array.from(new Set(products.flatMap(p => p.ageGroups ?? []))), [products]);
  const categoryOptions = useMemo(() => Array.from(new Set(products.flatMap(p => p.collections ?? []))), [products]);

  // ---------- state lives in the URL ----------
  const sort = (SORT_OPTIONS.some(o => o.value === search.get('sort')) ? search.get('sort') : collection.defaultSort) as SortKey;
  const perPage = PER_PAGE_OPTIONS.includes(toInt(search.get('per'), 24)) ? toInt(search.get('per'), 24) : 24;
  const onlyAvailable = search.get('available') === '1';
  const minDiscount = DISCOUNT_OPTIONS.includes(toInt(search.get('discount'), 0)) ? toInt(search.get('discount'), 0) : 0;
  const minP = Math.max(floor, toInt(search.get('min'), floor));
  const maxP = Math.min(ceil, toInt(search.get('max'), ceil));
  const ages = (search.get('age') ?? '').split(',').filter(a => ageOptions.includes(a as never));
  const cats = (search.get('cat') ?? '').split(',').filter(c => categoryOptions.includes(c));
  const budget = BUDGET_BANDS.find(b => b.id === search.get('budget'));
  const rawPage = Math.max(1, toInt(search.get('page'), 1));

  const [sheet, setSheet] = useState<null | 'filter' | 'sort'>(null);
  const [cols, setCols] = useState<3 | 4>(4);
  const [minInput, setMinInput] = useState(String(minP));
  const [maxInput, setMaxInput] = useState(String(maxP));
  useEffect(() => { setMinInput(String(minP)); setMaxInput(String(maxP)); }, [minP, maxP]);

  const hrefWith = (changes: Record<string, string | null>, resetPage = true) => {
    const next = new URLSearchParams(search.toString());
    for (const [k, v] of Object.entries(changes)) (v === null || v === '' ? next.delete(k) : next.set(k, v));
    if (resetPage && !('page' in changes)) next.delete('page');
    const qs = next.toString();
    return qs ? `${pathname}?${qs}` : pathname;
  };
  const update = (changes: Record<string, string | null>, resetPage = true) =>
    router.replace(hrefWith(changes, resetPage), { scroll: false });

  const toggleIn = (list: string[], value: string) => (list.includes(value) ? list.filter(v => v !== value) : [...list, value]).join(',') || null;

  // ---------- filter -> sort -> in-stock first ----------
  const filtered = useMemo(() => {
    let list = products.filter(p => {
      if (onlyAvailable && !isInStock(p)) return false;
      if (minDiscount && discountPercent(p) < minDiscount) return false;
      if (p.price < minP || p.price > maxP) return false;
      if (budget && (p.price < budget.min || p.price >= budget.max)) return false;
      if (ages.length && !ages.some(a => p.ageGroups?.includes(a as never))) return false;
      if (cats.length && !cats.some(c => p.collections?.includes(c))) return false;
      return true;
    });
    list = [...list];
    if (sort === 'price-low') list.sort((a, b) => a.price - b.price);
    else if (sort === 'price-high') list.sort((a, b) => b.price - a.price);
    else if (sort === 'title-asc') list.sort((a, b) => a.name.localeCompare(b.name));
    else if (sort === 'title-desc') list.sort((a, b) => b.name.localeCompare(a.name));
    else if (sort === 'discount') list.sort((a, b) => discountPercent(b) - discountPercent(a));
    return inStockFirst(list); // out-of-stock items are never hidden, just pushed to the end
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [products, onlyAvailable, minDiscount, minP, maxP, budget, ages.join(','), cats.join(','), sort]);

  const total = filtered.length;
  const pageCount = Math.max(1, Math.ceil(total / perPage));
  const page = Math.min(rawPage, pageCount);
  const pageItems = filtered.slice((page - 1) * perPage, page * perPage);
  const from = total === 0 ? 0 : (page - 1) * perPage + 1;
  const to = Math.min(total, page * perPage);

  // ---------- active filter chips ----------
  const chips: { key: string; label: string; clear: Record<string, string | null> }[] = [];
  if (onlyAvailable) chips.push({ key: 'available', label: 'In stock only', clear: { available: null } });
  if (minDiscount) chips.push({ key: 'discount', label: `${minDiscount}%+ off`, clear: { discount: null } });
  if (minP !== floor || maxP !== ceil) chips.push({ key: 'price', label: `Rs. ${minP.toLocaleString('en-PK')} - ${maxP.toLocaleString('en-PK')}`, clear: { min: null, max: null } });
  if (budget) chips.push({ key: 'budget', label: budget.label, clear: { budget: null } });
  for (const a of ages) chips.push({ key: `age-${a}`, label: AGE_LABELS[a] ?? a, clear: { age: toggleIn(ages, a) } });
  for (const c of cats) chips.push({ key: `cat-${c}`, label: c.replace(/-/g, ' '), clear: { cat: toggleIn(cats, c) } });
  const clearAll = () => update({ available: null, discount: null, min: null, max: null, budget: null, age: null, cat: null });

  const applyPrice = () => {
    let lo = Math.max(floor, toInt(minInput, floor));
    let hi = Math.min(ceil, toInt(maxInput, ceil));
    if (lo > hi) [lo, hi] = [hi, lo];
    update({ min: lo === floor ? null : String(lo), max: hi === ceil ? null : String(hi) });
  };

  // ---------- shared filter controls (sidebar + bottom sheet) ----------
  const filterGroups = (
    <div className="space-y-6">
      <fieldset>
        <legend className="mb-2 text-[16px] font-extrabold text-[#172033]">Availability</legend>
        <label className="flex min-h-[44px] cursor-pointer items-center gap-3 text-[15px] text-[#242A35]">
          <input type="checkbox" checked={onlyAvailable} onChange={e => update({ available: e.target.checked ? '1' : null })} className="h-5 w-5 accent-[#F6B900]" />
          In stock only
        </label>
      </fieldset>

      <fieldset>
        <legend className="mb-2 text-[16px] font-extrabold text-[#172033]">Discount</legend>
        {[0, ...DISCOUNT_OPTIONS].map(d => (
          <label key={d} className="flex min-h-[44px] cursor-pointer items-center gap-3 text-[15px] text-[#242A35]">
            <input type="radio" name="discount" checked={minDiscount === d} onChange={() => update({ discount: d ? String(d) : null })} className="h-5 w-5 accent-[#F6B900]" />
            {d ? `${d}% or more` : 'Any'}
          </label>
        ))}
      </fieldset>

      {ageOptions.length > 0 && (
        <fieldset>
          <legend className="mb-2 text-[16px] font-extrabold text-[#172033]">Age</legend>
          {ageOptions.map(a => (
            <label key={a} className="flex min-h-[44px] cursor-pointer items-center gap-3 text-[15px] text-[#242A35]">
              <input type="checkbox" checked={ages.includes(a)} onChange={() => update({ age: toggleIn(ages, a) })} className="h-5 w-5 accent-[#F6B900]" />
              {AGE_LABELS[a] ?? a}
            </label>
          ))}
        </fieldset>
      )}

      {categoryOptions.length > 0 && (
        <fieldset>
          <legend className="mb-2 text-[16px] font-extrabold text-[#172033]">Category</legend>
          {categoryOptions.map(c => (
            <label key={c} className="flex min-h-[44px] cursor-pointer items-center gap-3 text-[15px] capitalize text-[#242A35]">
              <input type="checkbox" checked={cats.includes(c)} onChange={() => update({ cat: toggleIn(cats, c) })} className="h-5 w-5 accent-[#F6B900]" />
              {c.replace(/-/g, ' ')}
            </label>
          ))}
        </fieldset>
      )}

      <fieldset>
        <legend className="mb-2 text-[16px] font-extrabold text-[#172033]">Price (Rs.)</legend>
        <div className="flex items-center gap-2">
          <input type="number" inputMode="numeric" aria-label="Minimum price" min={floor} max={ceil} value={minInput} onChange={e => setMinInput(e.target.value)} className="h-11 w-full min-w-0 rounded-[8px] border border-[#DCE1E8] bg-white px-3 text-[15px] focus:border-[#1877C9]" />
          <span className="text-[14px] text-[#515B6B]">to</span>
          <input type="number" inputMode="numeric" aria-label="Maximum price" min={floor} max={ceil} value={maxInput} onChange={e => setMaxInput(e.target.value)} className="h-11 w-full min-w-0 rounded-[8px] border border-[#DCE1E8] bg-white px-3 text-[15px] focus:border-[#1877C9]" />
        </div>
        <button type="button" onClick={applyPrice} className="btn-yellow mt-3 h-11 w-full">Apply</button>
      </fieldset>
    </div>
  );

  const sortList = (
    <fieldset>
      <legend className="sr-only">Sort by</legend>
      {SORT_OPTIONS.map(o => (
        <label key={o.value} className="flex min-h-[48px] cursor-pointer items-center gap-3 text-[16px] text-[#242A35]">
          <input type="radio" name="sort" checked={sort === o.value} onChange={() => { update({ sort: o.value === collection.defaultSort ? null : o.value }); setSheet(null); }} className="h-5 w-5 accent-[#F6B900]" />
          {o.label}
        </label>
      ))}
    </fieldset>
  );

  // ---------- pagination ----------
  const pageNumbers: (number | '…')[] = [];
  for (let i = 1; i <= pageCount; i++) {
    if (i === 1 || i === pageCount || Math.abs(i - page) <= 1) pageNumbers.push(i);
    else if (pageNumbers[pageNumbers.length - 1] !== '…') pageNumbers.push('…');
  }
  const pageHref = (n: number) => hrefWith({ page: n === 1 ? null : String(n) }, false);

  const gridClass = cols === 3 ? 'grid-cols-2 sm:grid-cols-3' : 'grid-cols-2 sm:grid-cols-3 xl:grid-cols-4';

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Header />

      <div className="w-full border-b border-[#EAEDEF] bg-[#FAFBFC] py-3">
        <div className="extrokids-container">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-[14px] text-[#515B6B]">
            <Link href="/" className="py-1.5 hover:text-[#B98200] hover:underline">Home</Link>
            <span aria-hidden="true">&gt;</span>
            <span aria-current="page" className="font-semibold text-[#172033]">{collection.title}</span>
          </nav>
        </div>
      </div>

      <main className="flex-1 bg-[#FAFBFC] py-6 md:py-8">
        <div className="extrokids-container mb-12">
          <div className="flex flex-col gap-8 lg:flex-row">
            {/* Sidebar (desktop) */}
            <aside className="hidden w-[250px] shrink-0 space-y-5 lg:block" aria-label="Filters">
              <div className="rounded-[12px] border border-[#EAEDEF] bg-white p-4 shadow-[0_2px_6px_rgba(20,30,50,.06)]">
                <h2 className="mb-4 border-b border-[#EAEDEF] pb-3 font-poppins text-[18px] font-bold text-[#172033]">Filter products</h2>
                {filterGroups}
              </div>
              <ul className="space-y-3">
                <li className="flex items-center gap-3 rounded-[12px] border border-[#CBEFDC] bg-[#E4F8EE] p-3.5 text-[14px] font-semibold text-[#172033]">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/80"><Instagram className="h-[18px] w-[18px]" aria-hidden="true" /></span>
                  Follow us on Instagram for regular offers
                </li>
                <li className="flex items-center gap-3 rounded-[12px] border border-[#FFD9B0] bg-[#FFF0DF] p-3.5 text-[14px] font-semibold text-[#172033]">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/80"><Truck className="h-[18px] w-[18px]" aria-hidden="true" /></span>
                  Free shipping on orders above Rs. 4,999
                </li>
                <li className="flex items-center gap-3 rounded-[12px] border border-[#F9C6DD] bg-[#FFE5F1] p-3.5 text-[14px] font-semibold text-[#172033]">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/80"><Banknote className="h-[18px] w-[18px]" aria-hidden="true" /></span>
                  Cash on Delivery available
                </li>
              </ul>
            </aside>

            {/* Main content */}
            <div className="min-w-0 flex-1">
              <h1 className="font-poppins text-[28px] font-bold text-[#172033] md:text-[34px]">{collection.title}</h1>
              <div className="mb-3 mt-2 h-1 w-12 rounded-full bg-[#F6B900]" />
              <p className="mb-5 max-w-2xl text-[15px] text-[#515B6B] md:text-[16px]">{collection.description}</p>

              {/* Budget chips (gifts) */}
              {collection.budgetChips && (
                <div className="mb-5 flex flex-wrap gap-2" role="group" aria-label="Shop by budget">
                  {BUDGET_BANDS.map(b => (
                    <button
                      key={b.id}
                      type="button"
                      aria-pressed={budget?.id === b.id}
                      onClick={() => update({ budget: budget?.id === b.id ? null : b.id })}
                      className={`h-11 cursor-pointer rounded-full border px-4 text-[14px] font-bold transition-colors ${
                        budget?.id === b.id ? 'border-[#F6B900] bg-[#F6B900] text-[#172033]' : 'border-[#DCE1E8] bg-white text-[#172033] hover:border-[#F6B900]'
                      }`}
                    >
                      {b.label}
                    </button>
                  ))}
                </div>
              )}

              {/* Mobile: Filter + Sort buttons */}
              <div className="mb-4 grid grid-cols-2 gap-3 lg:hidden">
                <button type="button" onClick={() => setSheet('filter')} className="btn-secondary-extrokids h-12">
                  <SlidersHorizontal className="h-5 w-5" aria-hidden="true" /> Filter{chips.length ? ` (${chips.length})` : ''}
                </button>
                <button type="button" onClick={() => setSheet('sort')} className="btn-secondary-extrokids h-12">
                  <ArrowUpDown className="h-5 w-5" aria-hidden="true" /> Sort
                </button>
              </div>

              {/* Desktop toolbar */}
              <div className="mb-4 hidden flex-wrap items-center justify-between gap-4 rounded-[12px] border border-[#EAEDEF] bg-white px-4 py-3 text-[14px] text-[#172033] lg:flex">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-[#515B6B]">View as</span>
                  {([3, 4] as const).map(c => (
                    <button key={c} type="button" aria-label={`${c} columns`} aria-pressed={cols === c} onClick={() => setCols(c)}
                      className={`flex h-9 min-w-9 cursor-pointer items-center justify-center rounded-[6px] px-2 text-[14px] font-bold ${cols === c ? 'bg-[#F6B900] text-[#172033]' : 'text-[#687386] hover:text-[#172033]'}`}>
                      {c}
                    </button>
                  ))}
                </div>
                <div className="flex flex-wrap items-center gap-4">
                  <label className="flex items-center gap-2">
                    <span className="font-bold text-[#515B6B]">Items per page</span>
                    <select value={perPage} onChange={e => update({ per: e.target.value === '24' ? null : e.target.value })} className="h-10 cursor-pointer rounded-[8px] border border-[#DCE1E8] bg-white px-3 focus:border-[#1877C9]">
                      {PER_PAGE_OPTIONS.map(n => <option key={n} value={n}>{n}</option>)}
                    </select>
                  </label>
                  <label className="flex items-center gap-2">
                    <span className="font-bold text-[#515B6B]">Sort by</span>
                    <select value={sort} onChange={e => update({ sort: e.target.value === collection.defaultSort ? null : e.target.value })} className="h-10 cursor-pointer rounded-[8px] border border-[#DCE1E8] bg-white px-3 focus:border-[#1877C9]">
                      {SORT_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
                    </select>
                  </label>
                </div>
              </div>

              {/* Live count + active filter chips */}
              <div className="mb-5 flex flex-wrap items-center gap-2">
                <p role="status" className="mr-2 text-[15px] text-[#515B6B]">
                  {total === 0 ? 'No products found' : `Showing ${from}-${to} of ${total} ${total === 1 ? 'product' : 'products'}`}
                </p>
                {chips.map(c => (
                  <button key={c.key} type="button" onClick={() => update(c.clear)} className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-full border border-[#F6B900] bg-[#FFF3C4] px-3 text-[14px] font-bold capitalize text-[#172033] hover:bg-[#FFE9A0]" aria-label={`Remove filter: ${c.label}`}>
                    {c.label} <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                ))}
                {chips.length > 0 && (
                  <button type="button" onClick={clearAll} className="min-h-[36px] cursor-pointer rounded-full px-3 text-[14px] font-bold text-[#1877C9] underline hover:text-[#0F5FA8]">
                    Clear all
                  </button>
                )}
              </div>

              {total === 0 ? (
                <div className="rounded-[16px] border border-[#EAEDEF] bg-white p-10 text-center shadow-[0_2px_6px_rgba(20,30,50,.06)]">
                  <h2 className="font-poppins text-[22px] font-bold text-[#172033]">No products match your filters</h2>
                  <p className="mx-auto mt-2 max-w-sm text-[15px] text-[#515B6B]">Try removing a filter or widening your price range.</p>
                  <button type="button" onClick={clearAll} className="btn-yellow mt-6 h-12 px-8">Clear all filters</button>
                </div>
              ) : (
                <div className={`grid gap-3 md:gap-4 ${gridClass}`}>
                  {pageItems.map((product, i) => <ProductCard key={product.id} product={product} eager={i < 4} />)}
                </div>
              )}

              {/* Pagination (numbered, URL-driven) */}
              {pageCount > 1 && (
                <nav aria-label="Pagination" className="mt-8 flex flex-wrap items-center justify-center gap-2">
                  {page > 1 && (
                    <Link href={pageHref(page - 1)} aria-label="Previous page" className="flex h-11 w-11 items-center justify-center rounded-[8px] border border-[#DCE1E8] bg-white hover:border-[#F6B900]">
                      <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                    </Link>
                  )}
                  {pageNumbers.map((n, i) =>
                    n === '…' ? (
                      <span key={`gap-${i}`} aria-hidden="true" className="px-1 text-[#687386]">…</span>
                    ) : (
                      <Link key={n} href={pageHref(n)} aria-label={`Page ${n}`} aria-current={n === page ? 'page' : undefined}
                        className={`flex h-11 min-w-11 items-center justify-center rounded-[8px] border px-3 text-[15px] font-bold ${n === page ? 'border-[#F6B900] bg-[#F6B900] text-[#172033]' : 'border-[#DCE1E8] bg-white text-[#172033] hover:border-[#F6B900]'}`}>
                        {n}
                      </Link>
                    )
                  )}
                  {page < pageCount && (
                    <Link href={pageHref(page + 1)} aria-label="Next page" className="flex h-11 w-11 items-center justify-center rounded-[8px] border border-[#DCE1E8] bg-white hover:border-[#F6B900]">
                      <ChevronRight className="h-5 w-5" aria-hidden="true" />
                    </Link>
                  )}
                </nav>
              )}
            </div>
          </div>
        </div>
      </main>

      <BottomSheet open={sheet !== null} title={sheet === 'sort' ? 'Sort by' : 'Filter products'} onClose={() => setSheet(null)}
        footer={sheet === 'filter' ? (
          <div className="flex gap-3">
            {chips.length > 0 && <button type="button" onClick={clearAll} className="btn-secondary-extrokids h-12 flex-1">Clear all</button>}
            <button type="button" onClick={() => setSheet(null)} className="btn-yellow h-12 flex-[2]">Show {total} {total === 1 ? 'product' : 'products'}</button>
          </div>
        ) : null}>
        {sheet === 'sort' ? sortList : filterGroups}
      </BottomSheet>

      <Footer />
    </div>
  );
}

/** Mobile bottom sheet: dialog semantics, Escape to close, scroll lock, focus moved in and restored. */
function BottomSheet({ open, title, onClose, children, footer }: { open: boolean; title: string; onClose: () => void; children: React.ReactNode; footer?: React.ReactNode }) {
  const closeRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement as HTMLElement | null;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKey);
    return () => { document.body.style.overflow = ''; document.removeEventListener('keydown', onKey); previous?.focus?.(); };
  }, [open, onClose]);

  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-end lg:hidden" role="dialog" aria-modal="true" aria-label={title}>
      <div className="absolute inset-0 bg-[#102B57]/60" onClick={onClose} aria-hidden="true" />
      <div className="relative z-10 flex max-h-[88vh] w-full flex-col rounded-t-[20px] bg-white shadow-[0_-12px_32px_rgba(20,30,50,.12)]">
        <div className="flex items-center justify-between border-b border-[#EAEDEF] px-5 py-3">
          <h2 className="font-poppins text-[18px] font-bold text-[#172033]">{title}</h2>
          <button ref={closeRef} type="button" onClick={onClose} aria-label="Close" className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full hover:bg-[#F5F7FA]">
            <X className="h-6 w-6" aria-hidden="true" />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto px-5 py-4">{children}</div>
        {footer && <div className="border-t border-[#EAEDEF] bg-white px-5 py-3">{footer}</div>}
      </div>
    </div>
  );
}
