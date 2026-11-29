import { skillCategories } from '@/data/skills';

const groups = [
  { title: 'Technical skills', column: 'left' as const },
  { title: 'Tools & technologies', column: 'right' as const },
];

export default function Skills() {
  return (
    <section id="skills" className="section section--l">
      <div className="container">
        <div className="head">
          <h2>Skills</h2>
          <p className="lead">Technologies and tools I work with</p>
        </div>

        <table className="table skills-table">
          {groups.map((group) => (
            <tbody key={group.column}>
              <tr className="group">
                <th colSpan={2} scope="colgroup">{group.title}</th>
              </tr>
              {skillCategories
                .filter((c) => c.column === group.column)
                .map((cat) => (
                  <tr key={cat.id}>
                    <th scope="row">{cat.title}</th>
                    <td>{cat.skills.join(', ')}</td>
                  </tr>
                ))}
            </tbody>
          ))}
        </table>
      </div>
    </section>
  );
}
