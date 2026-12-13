import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Loader2, Plus, Save, Trash2, Upload, X, MapPin } from 'lucide-react';

// The partner roster behind the Sunny widget. Areas are assigned on a UK
// postcode-area map; the widget uses that mapping to pick a local partner from
// the visitor's IP location.

type Position = [number, number];
type Ring = Position[];
type Polygon = Ring[];
type MultiPolygon = Polygon[];

interface AreaFeature {
  properties: { area: string };
  geometry: { type: 'MultiPolygon'; coordinates: MultiPolygon };
}

interface Partner {
  id: string;
  name: string;
  slug: string;
  logo_url: string | null;
  accent_colour: string;
  greeting: string | null;
  website_url: string | null;
  description: string | null;
  features: string[] | null;
  active: boolean;
  areas: string[];
}

interface Draft {
  id?: string;
  name: string;
  slug: string;
  accent_colour: string;
  greeting: string;
  website_url: string;
  description: string;
  features: string;
  active: boolean;
  logo_url: string | null;
  areas: string[];
}

const VIEW_W = 640;
const VIEW_H = 1180;
const DEFAULT_COLOUR = '#1E3A5F';
const PRESET_COLOURS = ['#1E3A5F', '#2D5A27', '#B45309', '#7C3AED', '#0E7490', '#BE123C'];

const slugify = (value: string) =>
  value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

const emptyDraft = (): Draft => ({
  name: '',
  slug: '',
  accent_colour: DEFAULT_COLOUR,
  greeting: '',
  website_url: '',
  description: '',
  features: '',
  active: true,
  logo_url: null,
  areas: [],
});

/**
 * Web-Mercator projection fitted to the loaded boundaries. Returns one SVG path
 * per postcode area so the map is a single pass of <path> elements.
 */
const buildAreaPaths = (features: AreaFeature[]) => {
  const mercator = (lon: number, lat: number): Position => [
    (lon * Math.PI) / 180,
    Math.log(Math.tan(Math.PI / 4 + (lat * Math.PI) / 360)),
  ];

  let minX = Infinity;
  let maxX = -Infinity;
  let minY = Infinity;
  let maxY = -Infinity;

  for (const feature of features) {
    for (const polygon of feature.geometry.coordinates) {
      for (const ring of polygon) {
        for (const [lon, lat] of ring) {
          const [x, y] = mercator(lon, lat);
          if (x < minX) minX = x;
          if (x > maxX) maxX = x;
          if (y < minY) minY = y;
          if (y > maxY) maxY = y;
        }
      }
    }
  }

  const padding = 10;
  const scale = Math.min(
    (VIEW_W - padding * 2) / (maxX - minX),
    (VIEW_H - padding * 2) / (maxY - minY)
  );
  const offsetX = padding + (VIEW_W - padding * 2 - (maxX - minX) * scale) / 2 - minX * scale;
  // Y is flipped, so the north-most coordinate sits at the top offset.
  const offsetY =
    padding + (VIEW_H - padding * 2 - (maxY - minY) * scale) / 2 + maxY * scale;

  const toPath = (polygon: Polygon) =>
    polygon
      .map((ring) => {
        let d = '';
        for (let i = 0; i < ring.length; i++) {
          const [x, y] = mercator(ring[i][0], ring[i][1]);
          d += `${i === 0 ? 'M' : 'L'}${(x * scale + offsetX).toFixed(1)} ${(
            offsetY - y * scale
          ).toFixed(1)}`;
        }
        return `${d}Z`;
      })
      .join('');

  return features.map((feature) => ({
    area: feature.properties.area,
    d: feature.geometry.coordinates.map(toPath).join(''),
  }));
};

interface Props {
  adminToken: string;
}

const PartnersAdmin: React.FC<Props> = ({ adminToken }) => {
  const [shapePaths, setShapePaths] = useState<{ area: string; d: string }[]>([]);
  const [shapesError, setShapesError] = useState('');
  const [partners, setPartners] = useState<Partner[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [draft, setDraft] = useState<Draft | null>(null);
  const [slugTouched, setSlugTouched] = useState(false);
  const [logoFile, setLogoFile] = useState<File | null>(null);
  const [hovered, setHovered] = useState('');
  const fileInput = useRef<HTMLInputElement>(null);

  useEffect(() => {
    fetch('/postcode-areas.geojson')
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((geo: { features: AreaFeature[] }) => setShapePaths(buildAreaPaths(geo.features)))
      .catch(() => setShapesError('Could not load the postcode-area boundaries.'));
  }, []);

  const loadPartners = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/admin/partners', { headers: { 'x-admin-token': adminToken } });
      const body = await res.json();
      if (!res.ok) throw new Error(body.error || 'Could not load partners.');
      setPartners(body.partners);
      setError('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not load partners.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPartners();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [adminToken]);

  const colourByArea = useMemo(() => {
    const map = new Map<string, string>();
    for (const partner of partners) {
      for (const area of partner.areas) {
        if (!map.has(area)) map.set(area, partner.accent_colour);
      }
    }
    return map;
  }, [partners]);

  const startNew = () => {
    setDraft(emptyDraft());
    setSlugTouched(false);
    setLogoFile(null);
    setError('');
    setNotice('');
  };

  const startEdit = (partner: Partner) => {
    setDraft({
      id: partner.id,
      name: partner.name,
      slug: partner.slug,
      accent_colour: partner.accent_colour || DEFAULT_COLOUR,
      greeting: partner.greeting || '',
      website_url: partner.website_url || '',
      description: partner.description || '',
      features: (partner.features || []).join('\n'),
      active: partner.active,
      logo_url: partner.logo_url,
      areas: [...partner.areas],
    });
    setSlugTouched(true);
    setLogoFile(null);
    setError('');
    setNotice('');
  };

  const toggleArea = (area: string) => {
    setDraft((current) => {
      const next = current || emptyDraft();
      const areas = next.areas.includes(area)
        ? next.areas.filter((a) => a !== area)
        : [...next.areas, area].sort();
      return { ...next, areas };
    });
  };

  const updateName = (name: string) => {
    setDraft((current) => {
      const next = current || emptyDraft();
      return { ...next, name, slug: slugTouched ? next.slug : slugify(name) };
    });
  };

  const save = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!draft) return;

    setSaving(true);
    setError('');
    setNotice('');
    try {
      let logoUrl = draft.logo_url;

      if (logoFile) {
        const form = new FormData();
        form.append('file', logoFile);
        form.append('slug', draft.slug || slugify(draft.name));
        const upload = await fetch('/api/admin/partner-logo', {
          method: 'POST',
          headers: { 'x-admin-token': adminToken },
          body: form,
        });
        const uploaded = await upload.json();
        if (!upload.ok) throw new Error(uploaded.error || 'Logo upload failed.');
        logoUrl = uploaded.url;
      }

      const res = await fetch('/api/admin/partners', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-admin-token': adminToken },
        body: JSON.stringify({
          ...draft,
          logo_url: logoUrl,
          features: draft.features
            .split('\n')
            .map((feature) => feature.trim())
            .filter(Boolean),
        }),
      });
      const body = await res.json();
      if (!res.ok) throw new Error(body.error || 'Could not save the partner.');

      setNotice(`Saved ${body.partner.name} with ${body.partner.areas.length} area(s).`);
      setLogoFile(null);
      setSlugTouched(true);
      setDraft({ ...draft, id: body.partner.id, logo_url: logoUrl });
      await loadPartners();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not save the partner.');
    } finally {
      setSaving(false);
    }
  };

  const remove = async (partner: Partner) => {
    if (!window.confirm(`Delete ${partner.name}? This also frees up ${partner.areas.length} area(s).`)) {
      return;
    }
    setError('');
    setNotice('');
    try {
      const res = await fetch(`/api/admin/partners?id=${encodeURIComponent(partner.id)}`, {
        method: 'DELETE',
        headers: { 'x-admin-token': adminToken },
      });
      const body = await res.json();
      if (!res.ok) throw new Error(body.error || 'Could not delete the partner.');
      if (draft?.id === partner.id) setDraft(null);
      setNotice(`Deleted ${partner.name}.`);
      await loadPartners();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not delete the partner.');
    }
  };

  const draftSet = new Set(draft?.areas || []);
  const assignedCount = colourByArea.size;

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-3xl border border-brand-accent shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-serif font-bold text-brand-navy">Local Partners</h2>
          <p className="text-brand-muted text-sm mt-1">
            {partners.length} partner{partners.length === 1 ? '' : 's'} · {assignedCount} of{' '}
            {shapePaths.length} postcode areas covered
          </p>
        </div>
        <button
          type="button"
          onClick={startNew}
          className="inline-flex items-center gap-2 bg-brand-navy text-white px-5 py-2.5 rounded-xl font-bold hover:bg-brand-navy/90 transition-colors"
        >
          <Plus className="w-4 h-4" />
          New partner
        </button>
      </div>

      {(error || notice) && (
        <div
          className={`p-4 rounded-2xl border text-sm font-medium ${
            error
              ? 'bg-red-50 border-red-200 text-red-700'
              : 'bg-brand-green/10 border-brand-green/20 text-brand-green'
          }`}
        >
          {error || notice}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* Map */}
        <div className="lg:col-span-3 bg-white p-6 rounded-3xl border border-brand-accent shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-serif font-bold text-brand-navy">Coverage map</h3>
            <span className="text-xs text-brand-muted">
              {hovered ? (
                <span className="font-mono font-bold text-brand-navy">
                  {hovered}
                  {colourByArea.has(hovered) && !draftSet.has(hovered) ? ' · assigned elsewhere' : ''}
                </span>
              ) : draft ? (
                'Click areas to toggle them'
              ) : (
                'Click an area to start a partner'
              )}
            </span>
          </div>

          {shapesError ? (
            <p className="text-sm text-red-600 py-20 text-center">{shapesError}</p>
          ) : shapePaths.length === 0 ? (
            <div className="py-20 flex items-center justify-center text-brand-muted gap-2">
              <Loader2 className="w-5 h-5 animate-spin" /> Loading boundaries…
            </div>
          ) : (
            <svg
              viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
              className="w-full h-auto max-h-[70vh]"
              role="img"
              aria-label="UK postcode area coverage"
            >
              {shapePaths.map(({ area, d }) => {
                const selected = draftSet.has(area);
                const assigned = colourByArea.get(area);
                const fill = selected
                  ? draft?.accent_colour || DEFAULT_COLOUR
                  : assigned || '#E5E7EB';

                return (
                  <path
                    key={area}
                    d={d}
                    fill={fill}
                    stroke={selected ? '#0A1B3D' : assigned ? '#ffffff' : '#cbd5e1'}
                    strokeWidth={selected ? 1.6 : 0.5}
                    className="cursor-pointer transition-[fill] duration-100 hover:brightness-110"
                    onClick={() => toggleArea(area)}
                    onMouseEnter={() => setHovered(area)}
                    onMouseLeave={() => setHovered('')}
                  >
                    <title>{area}</title>
                  </path>
                );
              })}
            </svg>
          )}

          <p className="text-[11px] text-brand-muted mt-4">
            Coverage derived from postcode-area boundaries built on OS OpenData Code-Point Open and
            Boundary-Line. Contains OS data © Crown copyright and database right.
          </p>
        </div>

        {/* Editor */}
        <div className="lg:col-span-2 space-y-6">
          {draft ? (
            <form
              onSubmit={save}
              className="bg-white p-6 rounded-3xl border border-brand-accent shadow-sm space-y-4"
            >
              <div className="flex items-center justify-between">
                <h3 className="font-serif font-bold text-brand-navy">
                  {draft.id ? 'Edit partner' : 'New partner'}
                </h3>
                <button
                  type="button"
                  onClick={() => setDraft(null)}
                  className="p-1.5 rounded-full border border-brand-accent text-brand-muted hover:text-brand-navy hover:border-brand-navy transition-colors"
                  aria-label="Close editor"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-brand-muted mb-1.5">
                  Partner name
                </label>
                <input
                  type="text"
                  value={draft.name}
                  onChange={(e) => updateName(e.target.value)}
                  placeholder="e.g. CloseCooper"
                  className="w-full px-4 py-2.5 rounded-xl border border-brand-accent focus:ring-2 focus:ring-brand-navy focus:border-brand-navy outline-none transition-all"
                />
                <p className="text-[11px] text-brand-muted mt-1">
                  Leads are emailed as “New {draft.name || 'Partner'} Lead”.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-brand-muted mb-1.5">
                    Slug
                  </label>
                  <input
                    type="text"
                    value={draft.slug}
                    onChange={(e) => {
                      setSlugTouched(true);
                      setDraft({ ...draft, slug: slugify(e.target.value) });
                    }}
                    placeholder="closecooper"
                    className="w-full px-4 py-2.5 rounded-xl border border-brand-accent focus:ring-2 focus:ring-brand-navy focus:border-brand-navy outline-none transition-all font-mono text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-brand-muted mb-1.5">
                    Accent colour
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      type="color"
                      value={draft.accent_colour}
                      onChange={(e) => setDraft({ ...draft, accent_colour: e.target.value })}
                      className="w-11 h-11 rounded-xl border border-brand-accent cursor-pointer bg-white p-1"
                    />
                    <div className="flex flex-wrap gap-1">
                      {PRESET_COLOURS.map((colour) => (
                        <button
                          key={colour}
                          type="button"
                          onClick={() => setDraft({ ...draft, accent_colour: colour })}
                          style={{ backgroundColor: colour }}
                          className="w-5 h-5 rounded-full border border-white shadow"
                          aria-label={`Use ${colour}`}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-brand-muted mb-1.5">
                  Widget greeting
                </label>
                <input
                  type="text"
                  value={draft.greeting}
                  onChange={(e) => setDraft({ ...draft, greeting: e.target.value })}
                  placeholder="Optional — e.g. Hi from CloseCooper"
                  className="w-full px-4 py-2.5 rounded-xl border border-brand-accent focus:ring-2 focus:ring-brand-navy focus:border-brand-navy outline-none transition-all"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-brand-muted mb-1.5">
                  Website URL
                </label>
                <input
                  type="url"
                  value={draft.website_url}
                  onChange={(e) => setDraft({ ...draft, website_url: e.target.value })}
                  placeholder="https://example.co.uk"
                  className="w-full px-4 py-2.5 rounded-xl border border-brand-accent focus:ring-2 focus:ring-brand-navy focus:border-brand-navy outline-none transition-all"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-brand-muted mb-1.5">
                  Intro / description
                </label>
                <textarea
                  rows={4}
                  value={draft.description}
                  onChange={(e) => setDraft({ ...draft, description: e.target.value })}
                  placeholder="A short introduction shown on the partner's public page."
                  className="w-full px-4 py-2.5 rounded-xl border border-brand-accent focus:ring-2 focus:ring-brand-navy focus:border-brand-navy outline-none transition-all resize-y"
                />
                <p className="text-[11px] text-brand-muted mt-1">
                  Shown on /partners/{draft.slug || 'slug'}. Leave blank to hide the section.
                </p>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-brand-muted mb-1.5">
                  Features
                </label>
                <textarea
                  rows={5}
                  value={draft.features}
                  onChange={(e) => setDraft({ ...draft, features: e.target.value })}
                  placeholder={'One per line, e.g.\nSolar PV panels\nBattery storage\nEV charging'}
                  className="w-full px-4 py-2.5 rounded-xl border border-brand-accent focus:ring-2 focus:ring-brand-navy focus:border-brand-navy outline-none transition-all resize-y font-mono text-sm"
                />
                <p className="text-[11px] text-brand-muted mt-1">
                  One per line. These become the “What they offer” list.
                </p>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-brand-muted mb-1.5">
                  Logo
                </label>
                <div className="flex items-center gap-3">
                  {draft.logo_url && !logoFile && (
                    <img
                      src={draft.logo_url}
                      alt=""
                      className="w-11 h-11 rounded-xl object-contain border border-brand-accent bg-white"
                    />
                  )}
                  <button
                    type="button"
                    onClick={() => fileInput.current?.click()}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-brand-accent text-sm font-bold text-brand-navy hover:border-brand-navy transition-colors"
                  >
                    <Upload className="w-4 h-4" />
                    {logoFile ? logoFile.name : draft.logo_url ? 'Replace logo' : 'Upload logo'}
                  </button>
                  <input
                    ref={fileInput}
                    type="file"
                    accept="image/png,image/jpeg,image/webp,image/svg+xml"
                    className="hidden"
                    onChange={(e) => setLogoFile(e.target.files?.[0] || null)}
                  />
                </div>
              </div>

              <label className="flex items-center gap-3 text-sm font-medium text-brand-navy">
                <input
                  type="checkbox"
                  checked={draft.active}
                  onChange={(e) => setDraft({ ...draft, active: e.target.checked })}
                  className="w-4 h-4 rounded border-brand-accent text-brand-navy focus:ring-brand-navy"
                />
                Active — the widget can route leads to this partner
              </label>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-brand-muted">
                    Areas ({draft.areas.length})
                  </span>
                  {draft.areas.length > 0 && (
                    <button
                      type="button"
                      onClick={() => setDraft({ ...draft, areas: [] })}
                      className="text-xs font-medium text-brand-muted hover:text-brand-navy"
                    >
                      Clear
                    </button>
                  )}
                </div>
                {draft.areas.length === 0 ? (
                  <p className="text-xs text-brand-muted">No areas yet — click them on the map.</p>
                ) : (
                  <div className="flex flex-wrap gap-1.5 max-h-32 overflow-y-auto">
                    {draft.areas.map((area) => (
                      <button
                        key={area}
                        type="button"
                        onClick={() => toggleArea(area)}
                        className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-brand-white border border-brand-accent text-xs font-mono font-bold text-brand-navy hover:border-brand-navy"
                      >
                        {area}
                        <X className="w-3 h-3" />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <button
                type="submit"
                disabled={saving || !draft.name || !draft.slug}
                className="w-full inline-flex items-center justify-center gap-2 bg-brand-navy text-white px-6 py-3 rounded-xl font-bold hover:bg-brand-navy/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                {saving ? 'Saving…' : 'Save partner'}
              </button>
            </form>
          ) : (
            <div className="bg-white p-6 rounded-3xl border border-brand-accent shadow-sm text-center">
              <MapPin className="w-8 h-8 text-brand-muted mx-auto mb-3" />
              <p className="text-sm text-brand-muted">
                Pick a partner to edit, or click areas on the map to create one.
              </p>
            </div>
          )}

          <div className="bg-white p-6 rounded-3xl border border-brand-accent shadow-sm">
            <h3 className="font-serif font-bold text-brand-navy mb-4">Roster</h3>
            {loading && partners.length === 0 ? (
              <div className="py-8 flex items-center justify-center text-brand-muted gap-2 text-sm">
                <Loader2 className="w-4 h-4 animate-spin" /> Loading…
              </div>
            ) : partners.length === 0 ? (
              <p className="text-sm text-brand-muted">
                No partners yet. Every visitor currently gets the standard Sunny experience.
              </p>
            ) : (
              <ul className="space-y-3">
                {partners.map((partner) => {
                  const isEditing = draft?.id === partner.id;
                  return (
                    <li
                      key={partner.id}
                      className={`p-4 rounded-2xl border transition-colors ${
                        isEditing ? 'border-brand-navy bg-brand-white' : 'border-brand-accent'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <div
                          className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold shrink-0 overflow-hidden"
                          style={{ backgroundColor: partner.accent_colour }}
                        >
                          {partner.logo_url ? (
                            <img src={partner.logo_url} alt="" className="w-full h-full object-contain bg-white" />
                          ) : (
                            partner.name.charAt(0).toUpperCase()
                          )}
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => startEdit(partner)}
                              className="font-bold text-brand-navy hover:text-brand-green transition-colors text-left truncate"
                            >
                              {partner.name}
                            </button>
                            {!partner.active && (
                              <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">
                                Inactive
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-brand-muted font-mono truncate">{partner.slug}</p>
                          <p className="text-xs text-brand-muted mt-1">
                            {partner.areas.length === 0
                              ? 'No areas'
                              : partner.areas.length <= 8
                                ? partner.areas.join(', ')
                                : `${partner.areas.slice(0, 8).join(', ')} +${partner.areas.length - 8} more`}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => remove(partner)}
                          className="p-2 rounded-lg text-brand-muted hover:text-red-600 hover:bg-red-50 transition-colors shrink-0"
                          aria-label={`Delete ${partner.name}`}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PartnersAdmin;
