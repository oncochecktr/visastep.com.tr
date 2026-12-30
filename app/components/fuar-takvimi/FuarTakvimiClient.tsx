"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import { homeBtnOutlineClass, homeBtnPrimaryClass, homeHeadingClass, homeSubheadingClass } from "@/app/components/home/home-styles";
import { ProtectedEmail } from "@/app/components/site/ProtectedEmail";
import { fetchManifest, loadFairDetail, syncCountryList } from "@/lib/fuar-takvimi/client/sync";
import { buildFilterOptions, filterFairs, monthLabel } from "@/lib/fuar-takvimi/filter";
import { canRefreshList } from "@/lib/fuar-takvimi/storage/cache-policy";
import {
  getBookmarks,
  isBookmarked,
  removeBookmark,
  toggleBookmark,
  type FairBookmark,
} from "@/lib/fuar-takvimi/storage/bookmarks";
import {
  getLeadProfile,
  isFairUnlocked,
  markFairUnlocked,
  saveLeadProfile,
} from "@/lib/fuar-takvimi/storage/profile";
import type {
  FairCountryCode,
  FairCountryManifestEntry,
  FairDetail,
  FairFilters,
  FairListItem,
  FairManifest,
} from "@/lib/fuar-takvimi/types";
import {
  Badge,
  COMMERCE_BADGES,
  FAIR_TRAVELER_FORM_HREF,
  FAIR_TRAVELER_FORM_LABEL,
  filterSelectClass,
  parseSectorBadges,
  UNLOCK_BENEFITS,
} from "./fair-ui-bits";

type View = "list" | "bookmarks";

const COUNTRY_LABEL: Record<FairCountryCode, string> = {
  de: "Germany",
  fr: "France",
  nl: "Netherlands",
};

const COUNTRY_HERO: Record<FairCountryCode, { title: string; subtitle: string }> = {
  de: {
    title: "Germany Trade Fairs",
    subtitle: "Business exhibitions and industry events in Germany.",
  },
  fr: {
    title: "France Trade Fairs",
    subtitle: "Business exhibitions and industry events in France.",
  },
  nl: {
    title: "Netherlands Trade Fairs",
    subtitle: "Business exhibitions and industry events in the Netherlands.",
  },
};

function FairCard({
  item,
  onOpen,
  onBookmark,
  bookmarked,
}: {
  item: FairListItem;
  onOpen: () => void;
  onBookmark: () => void;
  bookmarked: boolean;
}) {
  const sectors = parseSectorBadges(item.sector, 2);

  return (
    <article className="flex h-full flex-col rounded-xl border border-slate-200/90 bg-white p-4">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <h2 className="text-sm font-semibold leading-snug text-navy-900">{item.title}</h2>
        <Badge variant="organizer">Organizer available</Badge>
      </div>
      <p className="mt-1.5 text-xs text-slate-600">
        {item.city ? <span>{item.city}</span> : null}
        {item.city && item.date ? <span className="text-slate-300"> · </span> : null}
        {item.date ? <span>{item.date}</span> : null}
      </p>

      {sectors.length > 0 ? (
        <div className="mt-3 flex flex-wrap gap-1">
          {sectors.map((s) => (
            <Badge key={s} variant="neutral">
              {s.length > 36 ? `${s.slice(0, 36)}…` : s}
            </Badge>
          ))}
        </div>
      ) : null}

      <div className="mt-3 flex flex-wrap gap-1 border-t border-slate-100 pt-3">
        {COMMERCE_BADGES.map((label) => (
          <Badge key={label} variant="commerce">
            {label}
          </Badge>
        ))}
      </div>

      <div className="mt-4 flex flex-col gap-2">
        <div className="flex gap-2">
          <button type="button" onClick={onOpen} className={`${homeBtnPrimaryClass} flex-1 !min-h-[40px] !py-2 text-xs`}>
            View details
          </button>
          <button
            type="button"
            aria-label={bookmarked ? "Remove from saved" : "Save fair"}
            onClick={onBookmark}
            className={`${homeBtnOutlineClass} !min-h-[40px] shrink-0 !px-3 text-xs`}
          >
            {bookmarked ? "Remove" : "Save"}
          </button>
        </div>
        <Link
          href={FAIR_TRAVELER_FORM_HREF}
          className={`${homeBtnOutlineClass} w-full !min-h-[40px] justify-center !py-2 text-center text-xs`}
        >
          {FAIR_TRAVELER_FORM_LABEL} →
        </Link>
      </div>
    </article>
  );
}

function SavedFairCard({
  bookmark,
  item,
  onOpen,
  onRemove,
}: {
  bookmark: FairBookmark;
  item: FairListItem;
  onOpen: () => void;
  onRemove: () => void;
}) {
  return (
    <article className="flex h-full flex-col rounded-xl border border-slate-200/90 bg-white p-4">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <h2 className="text-sm font-semibold leading-snug text-navy-900">{bookmark.title}</h2>
        <Badge variant="neutral">{COUNTRY_LABEL[bookmark.country]}</Badge>
      </div>
      {item.city || item.date ? (
        <p className="mt-1.5 text-xs text-slate-600">
          {[item.city, item.date].filter(Boolean).join(" · ")}
        </p>
      ) : (
        <p className="mt-1.5 text-xs text-slate-500">Open details to load full info</p>
      )}
      <div className="mt-4 flex flex-col gap-2">
        <div className="flex gap-2">
          <button type="button" onClick={onOpen} className={`${homeBtnPrimaryClass} flex-1 !min-h-[40px] !py-2 text-xs`}>
            View details
          </button>
          <button
            type="button"
            onClick={onRemove}
            className="touch-manipulation inline-flex min-h-[40px] shrink-0 items-center justify-center rounded-xl border border-red-200 bg-white px-3 text-xs font-semibold text-red-700 hover:bg-red-50"
          >
            Remove
          </button>
        </div>
        <Link
          href={FAIR_TRAVELER_FORM_HREF}
          className={`${homeBtnOutlineClass} w-full !min-h-[40px] justify-center !py-2 text-center text-xs`}
        >
          {FAIR_TRAVELER_FORM_LABEL} →
        </Link>
      </div>
    </article>
  );
}

function bookmarkToListItem(bookmark: FairBookmark, items: FairListItem[]): FairListItem {
  const found = items.find((i) => i.id === bookmark.id);
  if (found) return found;
  return {
    id: bookmark.id,
    country: bookmark.country,
    title: bookmark.title,
    city: null,
    date: null,
    sector: null,
    searchText: bookmark.title.toLowerCase(),
  };
}

function LockedContactBlock({
  unlocked,
  detail,
  leadFirst,
  leadLast,
  leadEmail,
  leadError,
  leadSubmitting,
  onFirst,
  onLast,
  onEmail,
  onSubmit,
}: {
  unlocked: boolean;
  detail: FairDetail;
  leadFirst: string;
  leadLast: string;
  leadEmail: string;
  leadError: string | null;
  leadSubmitting: boolean;
  onFirst: (v: string) => void;
  onLast: (v: string) => void;
  onEmail: (v: string) => void;
  onSubmit: (e: React.FormEvent) => void;
}) {
  if (unlocked) {
    return (
      <section className="rounded-xl border border-sky-200/80 bg-sky-50/40 p-4">
        <h3 className="text-xs font-semibold uppercase tracking-wide text-sky-800">Organizer contact</h3>
        <ul className="mt-3 space-y-1.5 text-sm text-slate-700">
          {detail.firma_adi ? (
            <li>
              <span className="text-slate-500">Organizer · </span>
              {detail.firma_adi}
            </li>
          ) : null}
          {detail.adres ? <li className="text-slate-600">{detail.adres}</li> : null}
          {detail.email ? (
            <li>
              <ProtectedEmail email={detail.email} className="font-medium text-navy-900 underline" />
            </li>
          ) : null}
          {detail.tel ? (
            <li>
              <a href={`tel:${detail.tel.replace(/\s/g, "")}`} className="text-navy-900">
                {detail.tel}
              </a>
            </li>
          ) : null}
        </ul>
      </section>
    );
  }

  return (
    <section className="rounded-xl border border-navy-900/15 bg-slate-50 p-4">
      <h3 className="text-sm font-semibold text-navy-900">Get organizer contact</h3>
      <ul className="mt-2 space-y-1.5">
        {UNLOCK_BENEFITS.map((line) => (
          <li key={line} className="flex gap-2 text-xs leading-snug text-slate-600">
            <span className="mt-0.5 shrink-0 text-emerald-600" aria-hidden>
              ✓
            </span>
            {line}
          </li>
        ))}
      </ul>
      <form onSubmit={onSubmit} className="mt-4 space-y-2">
          <div className="grid grid-cols-2 gap-2">
            <input
              required
              placeholder="First name"
              value={leadFirst}
              onChange={(e) => onFirst(e.target.value)}
              className="rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm"
            />
            <input
              required
              placeholder="Last name"
              value={leadLast}
              onChange={(e) => onLast(e.target.value)}
              className="rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm"
            />
          </div>
          <input
            required
            type="email"
            placeholder="Email"
            value={leadEmail}
            onChange={(e) => onEmail(e.target.value)}
            className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm"
          />
          {leadError ? <p className="text-center text-xs text-red-600">{leadError}</p> : null}
          <button
            type="submit"
            disabled={leadSubmitting}
            className={`${homeBtnPrimaryClass} w-full !min-h-[48px] shrink-0 text-sm`}
          >
            {leadSubmitting ? "Sending…" : "Unlock organizer contact"}
          </button>
        <p className="text-center text-[0.65rem] leading-relaxed text-slate-400">
          Saved on your device. Our team receives a notification — no account required.
        </p>
      </form>
    </section>
  );
}

export function FuarTakvimiClient() {
  const [manifest, setManifest] = useState<FairManifest | null>(null);
  const [country, setCountry] = useState<FairCountryCode>("de");
  const [items, setItems] = useState<FairListItem[]>([]);
  const [syncStatus, setSyncStatus] = useState<string>("loading");
  const [lastSyncedAt, setLastSyncedAt] = useState<string | null>(null);
  const [filters, setFilters] = useState<FairFilters>({});
  const [view, setView] = useState<View>("list");
  const [bookmarkTick, setBookmarkTick] = useState(0);

  const [selected, setSelected] = useState<FairListItem | null>(null);
  const [detail, setDetail] = useState<FairDetail | null>(null);
  const [detailLoading, setDetailLoading] = useState(false);

  const [leadFirst, setLeadFirst] = useState("");
  const [leadLast, setLeadLast] = useState("");
  const [leadEmail, setLeadEmail] = useState("");
  const [leadSubmitting, setLeadSubmitting] = useState(false);
  const [leadError, setLeadError] = useState<string | null>(null);
  const [unlockTick, setUnlockTick] = useState(0);

  const loadList = useCallback(async (c: FairCountryCode, force = false) => {
    setSyncStatus(force ? "updating" : "loading");
    const result = await syncCountryList(c, { force });
    if (result.status === "inactive") {
      setSyncStatus("inactive");
      setItems([]);
      return;
    }
    if (result.status === "error") {
      setSyncStatus("error");
      return;
    }
    setItems(result.items);
    setLastSyncedAt(result.meta.syncedAt);
    if (result.status === "cooldown") setSyncStatus("cooldown");
    else if (result.status === "downloaded") setSyncStatus("updated");
    else setSyncStatus("ready");
  }, []);

  useEffect(() => {
    const profile = getLeadProfile();
    if (profile) {
      setLeadFirst(profile.firstName);
      setLeadLast(profile.lastName);
      setLeadEmail(profile.email);
    }
    fetchManifest()
      .then(setManifest)
      .catch(() => setManifest(null));
    void loadList("de");
  }, [loadList]);

  const countryEntries = useMemo(() => {
    if (!manifest) return [];
    return (["de", "fr", "nl"] as FairCountryCode[]).map((c) => manifest.countries[c]).filter(Boolean);
  }, [manifest]);

  const filtered = useMemo(() => filterFairs(items, filters), [items, filters]);
  const filterOptions = useMemo(() => buildFilterOptions(items), [items]);
  const bookmarks = useMemo(() => getBookmarks(), [bookmarkTick]);

  const displayItems = view === "bookmarks" ? [] : filtered;

  const canRefresh = canRefreshList(lastSyncedAt);

  function onCountryChange(c: FairCountryCode, entry: FairCountryManifestEntry) {
    if (!entry.active) return;
    setCountry(c);
    setFilters({});
    setSelected(null);
    setDetail(null);
    void loadList(c);
  }

  async function openFair(item: FairListItem) {
    setSelected(item);
    setDetail(null);
    setDetailLoading(true);
    setLeadError(null);
    try {
      const d = await loadFairDetail(item.country, item.id);
      setDetail(d);
    } catch {
      setLeadError("Could not load details.");
    } finally {
      setDetailLoading(false);
    }
  }

  function closeModal() {
    setSelected(null);
    setDetail(null);
    setLeadError(null);
  }

  useEffect(() => {
    if (!selected) return;
    const html = document.documentElement;
    html.classList.add("vs-modal-open");
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      html.classList.remove("vs-modal-open");
      document.body.style.overflow = prev;
    };
  }, [selected]);

  const contactUnlocked = useMemo(
    () => (selected ? isFairUnlocked(selected.id) : false),
    [selected, unlockTick],
  );

  async function submitLead(e: React.FormEvent) {
    e.preventDefault();
    if (!selected) return;
    setLeadSubmitting(true);
    setLeadError(null);
    try {
      const profile = saveLeadProfile({
        firstName: leadFirst.trim(),
        lastName: leadLast.trim(),
        email: leadEmail.trim(),
      });
      const res = await fetch("/api/fuar-takvimi/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName: profile.firstName,
          lastName: profile.lastName,
          email: profile.email,
          country: selected.country,
          fairId: selected.id,
          fairTitle: selected.title,
        }),
      });
      if (!res.ok) {
        const data = (await res.json().catch(() => ({}))) as { error?: string };
        throw new Error(data.error ?? "send_failed");
      }
      markFairUnlocked(selected.id);
      setUnlockTick((t) => t + 1);
    } catch {
      setLeadError("Could not send. Please try again.");
    } finally {
      setLeadSubmitting(false);
    }
  }

  const syncLine =
    syncStatus === "loading"
      ? "Loading directory…"
      : syncStatus === "ready"
        ? `${items.length} fairs · cached on device`
        : syncStatus === "updated"
          ? `${items.length} fairs · updated`
          : syncStatus === "cooldown"
            ? "Daily refresh limit reached"
            : syncStatus === "error"
              ? "Load error — check connection"
              : "";

  const hero = COUNTRY_HERO[country];

  return (
    <div className="space-y-6">
      <header className="border-b border-slate-100 pb-6">
        <p className="text-xs font-medium uppercase tracking-widest text-slate-500">Trade discovery</p>
        <h1 className={`${homeHeadingClass} mt-1`}>{hero.title}</h1>
        <p className={homeSubheadingClass}>{hero.subtitle}</p>
      </header>

      <div className="flex flex-wrap items-center gap-2">
        {countryEntries.map((entry) => (
          <button
            key={entry.country}
            type="button"
            disabled={!entry.active}
            onClick={() => onCountryChange(entry.country, entry)}
            className={`rounded-lg border px-3 py-1.5 text-xs font-semibold ${
              country === entry.country && entry.active
                ? "border-navy-900 bg-navy-900 text-white"
                : entry.active
                  ? "border-slate-200 bg-white text-slate-700"
                  : "cursor-not-allowed border-slate-100 bg-slate-50 text-slate-400"
            }`}
          >
            {entry.label}
          </button>
        ))}
        <span className="ml-auto text-xs text-slate-500">{syncLine}</span>
        <button
          type="button"
          disabled={!canRefresh || syncStatus === "loading" || syncStatus === "updating"}
          onClick={() => void loadList(country, true)}
          className={`${homeBtnOutlineClass} !min-h-[36px] !px-3 !py-1.5 text-xs`}
        >
          Refresh
        </button>
      </div>

      <div className="flex gap-4 border-b border-slate-100 text-sm">
        <button
          type="button"
          onClick={() => setView("list")}
          className={`border-b-2 pb-2 font-medium ${
            view === "list" ? "border-navy-900 text-navy-900" : "border-transparent text-slate-500"
          }`}
        >
          Directory
        </button>
        <button
          type="button"
          onClick={() => setView("bookmarks")}
          className={`border-b-2 pb-2 font-medium ${
            view === "bookmarks" ? "border-navy-900 text-navy-900" : "border-transparent text-slate-500"
          }`}
        >
          Saved ({bookmarks.length})
        </button>
      </div>

      {view === "list" ? (
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
          <label className="block text-xs text-slate-500">
            Sector
            <select
              className={`${filterSelectClass} mt-1`}
              value={filters.sector ?? ""}
              onChange={(e) => setFilters((f) => ({ ...f, sector: e.target.value || undefined }))}
            >
              <option value="">All</option>
              {filterOptions.sectors.slice(0, 60).map((s) => (
                <option key={s} value={s.toLowerCase()}>
                  {s.length > 40 ? `${s.slice(0, 40)}…` : s}
                </option>
              ))}
            </select>
          </label>
          <label className="block text-xs text-slate-500">
            City
            <select
              className={`${filterSelectClass} mt-1`}
              value={filters.city ?? ""}
              onChange={(e) => setFilters((f) => ({ ...f, city: e.target.value || undefined }))}
            >
              <option value="">All</option>
              {filterOptions.cities.map((c) => (
                <option key={c} value={c.toLowerCase()}>
                  {c}
                </option>
              ))}
            </select>
          </label>
          <label className="block text-xs text-slate-500">
            Month
            <select
              className={`${filterSelectClass} mt-1`}
              value={filters.month ?? ""}
              onChange={(e) => setFilters((f) => ({ ...f, month: e.target.value || undefined }))}
            >
              <option value="">All</option>
              {filterOptions.months.map((m) => (
                <option key={m} value={String(m)}>
                  {monthLabel(m)}
                </option>
              ))}
            </select>
          </label>
          <label className="block text-xs text-slate-500">
            Search
            <input
              type="search"
              placeholder="Title, city, sector…"
              className={`${filterSelectClass} mt-1`}
              value={filters.query ?? ""}
              onChange={(e) => setFilters((f) => ({ ...f, query: e.target.value || undefined }))}
            />
          </label>
        </div>
      ) : null}

      <p className="text-xs text-slate-500">
        {view === "bookmarks"
          ? `${bookmarks.length} saved on this device`
          : `${displayItems.length} results${filtered.length !== items.length ? ` · ${items.length} total` : ""}`}
      </p>

      {view === "bookmarks" ? (
        bookmarks.length === 0 ? (
          <p className="rounded-xl border border-dashed border-slate-200 bg-slate-50 px-4 py-8 text-center text-sm text-slate-600">
            No saved fairs yet. Tap <span className="font-medium">Save</span> on any fair in the directory.
          </p>
        ) : (
          <ul className="grid list-none gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {bookmarks.map((bookmark) => {
              const item = bookmarkToListItem(bookmark, items);
              return (
                <li key={bookmark.id}>
                  <SavedFairCard
                    bookmark={bookmark}
                    item={item}
                    onOpen={() => void openFair(item)}
                    onRemove={() => {
                      removeBookmark(bookmark.id);
                      setBookmarkTick((t) => t + 1);
                    }}
                  />
                </li>
              );
            })}
          </ul>
        )
      ) : (
        <ul className="grid list-none gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {displayItems.map((item) => (
            <li key={item.id}>
              <FairCard
                item={item}
                bookmarked={isBookmarked(item.id)}
                onOpen={() => void openFair(item)}
                onBookmark={() => {
                  toggleBookmark({ id: item.id, country: item.country, title: item.title });
                  setBookmarkTick((t) => t + 1);
                }}
              />
            </li>
          ))}
        </ul>
      )}

      {selected ? (
        <div
          className="fixed inset-0 z-[70] flex items-end justify-center bg-navy-900/45 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:items-center sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="fair-modal-title"
          onClick={closeModal}
        >
          <div
            className="flex max-h-[min(92dvh,720px)] w-full max-w-lg flex-col rounded-xl border border-slate-200 bg-white shadow-lg"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex shrink-0 items-start justify-between gap-3 border-b border-slate-100 px-5 py-4">
              <h2 id="fair-modal-title" className="pr-2 text-lg font-semibold leading-snug text-navy-900">
                {selected.title}
              </h2>
              <button
                type="button"
                onClick={closeModal}
                className="shrink-0 rounded-lg px-2 py-1 text-sm text-slate-500 hover:bg-slate-50 hover:text-slate-800"
                aria-label="Close"
              >
                Close
              </button>
            </div>

            <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-4 pb-[max(1.25rem,env(safe-area-inset-bottom,0px))] sm:pb-6">
            {detailLoading ? (
              <p className="text-sm text-slate-500">Loading…</p>
            ) : detail ? (
              <div className="space-y-4 text-sm text-slate-600">
                <p className="text-sm text-slate-800">
                  {[detail.city, detail.date, detail.venue].filter(Boolean).join(" · ")}
                  {detail.firma_adi ? (
                    <>
                      <span className="text-slate-300"> · </span>
                      <span className="text-slate-600">{detail.firma_adi}</span>
                    </>
                  ) : null}
                </p>

                <LockedContactBlock
                  unlocked={contactUnlocked}
                  detail={detail}
                  leadFirst={leadFirst}
                  leadLast={leadLast}
                  leadEmail={leadEmail}
                  leadError={leadError}
                  leadSubmitting={leadSubmitting}
                  onFirst={setLeadFirst}
                  onLast={setLeadLast}
                  onEmail={setLeadEmail}
                  onSubmit={(e) => void submitLead(e)}
                />

                <div className="space-y-3 border-t border-slate-100 pt-4">
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">About this fair</p>
                  {detail.sectors?.length || detail.sector ? (
                    <div className="flex flex-wrap gap-1">
                      {parseSectorBadges(detail.sector, 3).map((s) => (
                        <Badge key={s}>{s}</Badge>
                      ))}
                    </div>
                  ) : null}

                  {detail.summary ? (
                    <p className="line-clamp-4 leading-relaxed text-slate-600">{detail.summary}</p>
                  ) : null}

                  {detail.extra?.official_website ? (
                    <a
                      href={detail.extra.official_website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block text-sm font-medium text-navy-900 underline"
                    >
                      Official website
                    </a>
                  ) : null}

                  <Link
                    href={FAIR_TRAVELER_FORM_HREF}
                    className={`${homeBtnPrimaryClass} mt-2 inline-flex w-full justify-center !min-h-[44px] text-sm`}
                  >
                    {FAIR_TRAVELER_FORM_LABEL} →
                  </Link>
                </div>
              </div>
            ) : leadError ? (
              <p className="text-sm text-red-600">{leadError}</p>
            ) : null}
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
