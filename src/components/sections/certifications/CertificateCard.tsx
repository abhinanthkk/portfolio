import type { Certification } from '@/data/certifications';

interface CertificateCardProps {
  cert: Certification;
  index: number;
}

/** One certificate as a table row; the whole row and its button open the certificate. */
export default function CertificateCard({ cert }: CertificateCardProps) {
  const link = cert.verifyLink ?? cert.certificate;

  const handleOpen = () => {
    window.open(link, '_blank', 'noopener,noreferrer');
  };

  return (
    <tr className="cert-row" onClick={handleOpen}>
      <td className="hide-s">
        {cert.thumbnail && (
          <img src={cert.thumbnail} alt="" className="cert-thumb" loading="lazy" width={96} height={72} />
        )}
      </td>
      <td>
        <span className="row-title">{cert.title}</span>
        <p className="stack">{cert.skills.join(', ')}</p>
      </td>
      <td>{cert.issuer}</td>
      <td className="num hide-s" style={{ whiteSpace: 'nowrap' }}>{cert.issueDate}</td>
      <td>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            handleOpen();
          }}
          className="btn btn--quiet btn--small"
          aria-label={`Verify certificate: ${cert.title}`}
        >
          Verify
        </button>
      </td>
    </tr>
  );
}
