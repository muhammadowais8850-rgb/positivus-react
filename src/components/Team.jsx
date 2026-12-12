import SectionHead from './SectionHead';
import { LinkedIn } from './Icons';
import { team } from '../data';

export default function Team() {
  return (
    <section className="section">
      <SectionHead title="Team">Meet the skilled and experienced team behind our successful digital marketing strategies</SectionHead>
      <div className="team">
        {team.map(([name, role, bio], i) => (
          <article className="member" key={name}>
            <div className="member-top">
              <img className="photo" src={`assets/team-${i + 1}.svg`} alt={name} width="106" height="103" />
              <div>
                <h4>{name}</h4>
                <div className="role">{role}</div>
              </div>
              <a href="#" className="in" aria-label={`${name} on LinkedIn`}><LinkedIn /></a>
            </div>
            <p>{bio}</p>
          </article>
        ))}
      </div>
      <div className="team-more"><a href="#" className="btn btn-dark">See all team</a></div>
    </section>
  );
}
