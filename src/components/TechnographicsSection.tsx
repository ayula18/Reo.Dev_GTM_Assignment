import type { TechnographicsData } from '../types';

interface Props {
  data: TechnographicsData;
}

export default function TechnographicsSection({ data }: Props) {
  return (
    <section className="techno-section" id="s-techno">
      <span className="section-label label-blue">TECHNOGRAPHICS</span>
      <h2 className="techno-heading">{data.heading}</h2>

      <div className="techno-group">
        <span className="techno-group-label">TARGET TECHNOLOGIES</span>
        <div className="techno-pills">
          {data.target_technologies.map((tech, i) => (
            <span key={i} className="pill pill-blue">{tech}</span>
          ))}
        </div>
      </div>

      <div className="techno-group">
        <span className="techno-group-label">COMPETITOR / ALTERNATIVE</span>
        <div className="techno-pills">
          {data.competitors.map((comp, i) => (
            <span key={i} className="pill pill-red">{comp}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
