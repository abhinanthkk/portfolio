import { useState, useMemo } from 'react';
import { certifications, achievements } from '@/data/certifications';
import CertificateCard from '@/components/sections/certifications/CertificateCard';
import AchievementCard from '@/components/sections/certifications/AchievementCard';
import SearchBar from '@/components/sections/certifications/SearchBar';
import FilterBar from '@/components/sections/certifications/FilterBar';
import StatsHeader from '@/components/sections/certifications/StatsHeader';

// Dates read like 'July 2026'; comparing them as strings sorted by month name.
const issued = (d: string) => Date.parse(`1 ${d}`) || 0;

type SortOption = 'newest' | 'oldest' | 'issuer-az' | 'title-az';

const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: 'newest',   label: 'Newest first' },
  { value: 'oldest',   label: 'Oldest first' },
  { value: 'issuer-az', label: 'Issuer, A to Z' },
  { value: 'title-az', label: 'Title, A to Z' },
];

export default function Certifications() {
  const [search, setSearch]           = useState('');
  const [activeIssuer, setActiveIssuer] = useState('');
  const [sort, setSort]               = useState<SortOption>('newest');

  // Unique issuers derived from data
  const issuers = useMemo(
    () => Array.from(new Set(certifications.map((c) => c.issuer))).sort(),
    []
  );

  const orgCount  = issuers.length;

  // Filtered + sorted
  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    let result = certifications.filter((cert) => {
      const matchesSearch =
        !q ||
        cert.title.toLowerCase().includes(q) ||
        cert.issuer.toLowerCase().includes(q) ||
        cert.skills.some((s) => s.toLowerCase().includes(q));
      const matchesIssuer = !activeIssuer || cert.issuer === activeIssuer;
      return matchesSearch && matchesIssuer;
    });

    return [...result].sort((a, b) => {
      switch (sort) {
        case 'oldest':    return issued(a.issueDate) - issued(b.issueDate);
        case 'issuer-az': return a.issuer.localeCompare(b.issuer);
        case 'title-az':  return a.title.localeCompare(b.title);
        default:          return issued(b.issueDate) - issued(a.issueDate);
      }
    });
  }, [search, activeIssuer, sort]);

  return (
    <section id="certifications" className="section">
      <div className="container">
        <div className="head">
          <h2>Certifications &amp; achievements</h2>
          <p className="lead">
            Credentials that validate my expertise and commitment to continuous learning
          </p>
        </div>

        <StatsHeader
          certCount={certifications.length}
          achievementCount={achievements.length}
          orgCount={orgCount}
        />

        <div className="controls">
          <SearchBar value={search} onChange={setSearch} />
          <div className="field">
            <label htmlFor="cert-sort">Sort</label>
            <select
              id="cert-sort"
              value={sort}
              onChange={(e) => setSort(e.target.value as SortOption)}
              className="input"
            >
              {SORT_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        </div>
        <FilterBar issuers={issuers} active={activeIssuer} onChange={setActiveIssuer} />

        {certifications.length === 0 ? (
          <div className="empty">
            <p>No certifications added yet. Check back soon.</p>
          </div>
        ) : filtered.length === 0 ? (
          <div className="empty">
            <p>No certifications match your search.</p>
            <button
              type="button"
              onClick={() => { setSearch(''); setActiveIssuer(''); }}
              className="btn btn--quiet btn--small"
              style={{ marginTop: 'var(--space-md)' }}
            >
              Clear filters
            </button>
          </div>
        ) : (
          <table className="table">
            <thead>
              <tr>
                <th className="hide-s"><span className="visually-hidden">Preview</span></th>
                <th>Certificate</th>
                <th>Issuer</th>
                <th className="hide-s">Issued</th>
                <th><span className="visually-hidden">Open</span></th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((cert, index) => (
                <CertificateCard key={cert.id} cert={cert} index={index} />
              ))}
            </tbody>
          </table>
        )}

        <h2 className="subhead">Notable achievements</h2>

        {achievements.length === 0 ? (
          <div className="empty">
            <p>No achievements added yet. Stay tuned for updates.</p>
          </div>
        ) : (
          <table className="table">
            <thead>
              <tr>
                <th>Achievement</th>
                <th>From</th>
                <th className="hide-s">Date</th>
                <th><span className="visually-hidden">Open</span></th>
              </tr>
            </thead>
            <tbody>
              {achievements.map((achievement, index) => (
                <AchievementCard key={achievement.id} achievement={achievement} index={index} />
              ))}
            </tbody>
          </table>
        )}
      </div>
    </section>
  );
}
