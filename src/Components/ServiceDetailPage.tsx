import { useParams } from 'react-router-dom';
import { Code2 } from 'lucide-react';
import { servicePages, servicePath } from '../Data/servicePages';
import './ServiceDetailPage.css';

export default function ServiceDetailPage({ serviceSlug }: { serviceSlug?: string }) {
  const { slug } = useParams();
  const service = servicePages.find(item => item.slug === (serviceSlug ?? slug));
  if (!service) return null;
  const audit = service.slug === 'smart-contract-audit';
  return (
    <article className="service-detail container">
      <nav className="service-breadcrumb" aria-label="Breadcrumb">
        <a href="/">Home</a><span aria-hidden="true">/</span>
        <a href="/services">Services</a><span aria-hidden="true">/</span>
        <span aria-current="page">{service.label}</span>
      </nav>
      <header className="service-detail-hero">
        <Code2 size={32} aria-hidden="true" />
        <h1>{service.heading}</h1>
        <p>{service.intro}</p>
        <a className="btn-primary" href={audit ? '/request-audit' : '/inquiry'}>
          {audit ? 'Discuss your audit scope' : 'Discuss your project'}
        </a>
      </header>
      <div className="service-detail-grid">
        <section aria-labelledby="service-capabilities">
          <h2 id="service-capabilities">What we can help with</h2>
          <ul>{service.capabilities.map(item => <li key={item}>{item}</li>)}</ul>
        </section>
        <section aria-labelledby="service-deliverables">
          <h2 id="service-deliverables">Engagement deliverables</h2>
          <ul>{service.deliverables.map(item => <li key={item}>{item}</li>)}</ul>
          <p>Scope, deliverables and timelines are agreed before work begins.</p>
        </section>
      </div>
      <section className="service-detail-faq" aria-labelledby="service-questions">
        <h2 id="service-questions">Frequently asked questions</h2>
        {service.faqs.map(({ question, answer }) => (
          <details key={question}><summary>{question}</summary><p>{answer}</p></details>
        ))}
      </section>
      <section className="service-related" aria-labelledby="service-related">
        <h2 id="service-related">Explore related services</h2>
        <nav aria-label="Related services">
          {servicePages.filter(item => item.slug !== service.slug).map(item => (
            <a key={item.slug} href={servicePath(item)}>{item.label}</a>
          ))}
        </nav>
        <p>See our <a href="/projects">projects and published security reports</a>,
          review our <a href="/flowofaudit">audit methodology</a>, or
          meet the <a href="/inquiry">Cyphrix team</a>.</p>
      </section>
    </article>
  );
}
