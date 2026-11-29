interface StatsHeaderProps {
  certCount: number;
  achievementCount: number;
  orgCount: number;
}

export default function StatsHeader({ certCount, achievementCount, orgCount }: StatsHeaderProps) {
  const items = [
    { label: 'Certifications', value: certCount },
    { label: 'Achievements', value: achievementCount },
    { label: 'Organizations', value: orgCount },
  ];

  return (
    <dl className="figures">
      {items.map((item) => (
        <div key={item.label}>
          <dt>{item.label}</dt>
          <dd>{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}
