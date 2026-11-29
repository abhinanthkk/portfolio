import type { Achievement } from '@/data/certifications';

interface AchievementCardProps {
  achievement: Achievement;
  index: number;
}

/** One achievement as a table row; opens its proof when there is one. */
export default function AchievementCard({ achievement }: AchievementCardProps) {
  const link = achievement.proofLink ?? achievement.image;

  const handleOpen = () => {
    if (link) {
      window.open(link, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <tr className={link ? 'cert-row' : undefined} onClick={link ? handleOpen : undefined}>
      <td>
        <span className="row-title">{achievement.title}</span>
        <p className="stack">{achievement.description}</p>
      </td>
      <td>{achievement.organization}</td>
      <td className="num hide-s" style={{ whiteSpace: 'nowrap' }}>{achievement.date}</td>
      <td>
        {link && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handleOpen();
            }}
            className="btn btn--quiet btn--small"
            aria-label={`View achievement: ${achievement.title}`}
          >
            View
          </button>
        )}
      </td>
    </tr>
  );
}
