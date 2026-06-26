const skillGroups = [
  {
    title: 'BIM / MEP Automation',
    items: ['Revit API', 'C# Add-in', 'MEP QA', 'Parameter Control', 'Model Data Extraction'],
  },
  {
    title: 'Data Processing',
    items: ['Python', 'Excel / CSV', 'BOM Cleaning', 'Quotation Logic', 'Data Matching'],
  },
  {
    title: 'Coordination Tools',
    items: ['Navisworks', 'Clash Review', 'Grasshopper', 'BIM Coordination'],
  },
  {
    title: 'Web / Presentation',
    items: ['React', 'TypeScript', 'Data Visualization', 'Responsive UI'],
  },
]

export function SkillsSummary() {
  return (
    <section className="skills-summary" id="skills">
      <div className="section-title">
        <p className="eyebrow">Skills Summary</p>
        <h2>자동화 포트폴리오를 구성하는 핵심 기술</h2>
      </div>
      <div className="skills-summary-grid">
        {skillGroups.map((group) => (
          <article className="skill-summary-card" key={group.title}>
            <h3>{group.title}</h3>
            <ul>
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  )
}
