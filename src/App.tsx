import { useState } from 'react';
import {
  bootstrapSecret,
  components,
  currentContext,
  limitationRows,
  monitoring,
  navItems,
  phases,
  ports,
  problemRows,
  resources,
  risks,
  runScript,
  serviceUpdateCommand,
  swarmSecretCommand,
  type KeyValue,
  type TableRow,
} from './content';

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="app-shell">
      <header className="topbar">
        <a className="brand" href="#inicio" onClick={closeMenu} aria-label="Ir al inicio">
          <span className="brand-mark" aria-hidden="true">I</span>
          <span>
            <strong>Infisical</strong>
            <small>Docker Swarm Secrets</small>
          </span>
        </a>

        <button
          className="nav-toggle"
          type="button"
          aria-label="Abrir menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((current) => !current)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav className={menuOpen ? 'nav-links is-open' : 'nav-links'} aria-label="Secciones">
          {navItems.map((item) => (
            <a key={item.id} href={`#${item.id}`} onClick={closeMenu}>
              {item.label}
            </a>
          ))}
        </nav>
      </header>

      <main id="inicio">
        <section className="hero-section section-offset" id="objetivo">
          <div className="hero-copy">
            <p className="eyebrow">Documento tecnico · Implementacion minima</p>
            <h1>Boveda centralizada de secretos con Infisical para Docker Swarm</h1>
            <p className="hero-lead">
              Propuesta para reemplazar secretos reales distribuidos por un modelo bootstrap:
              Docker Secrets conserva solo la credencial minima e Infisical administra los secretos
              finales por proyecto, ambiente y path.
            </p>

            <div className="hero-actions" aria-label="Acciones principales">
              <a className="primary-action" href="#implementacion">Ver despliegue tecnico</a>
              <a className="secondary-action" href="#roadmap">Ver fases</a>
            </div>
          </div>

          <div className="hero-visual" aria-label="Arquitectura resumida">
            <div className="signal-card active">
              <span>Docker Secret</span>
              <strong>Bootstrap</strong>
              <small>API URL · Token · Project · Env · Path</small>
            </div>
            <div className="flow-line" />
            <div className="signal-card main">
              <span>Infisical</span>
              <strong>Secretos reales</strong>
              <small>Versionado · Auditoria · Separacion por entorno</small>
            </div>
            <div className="flow-line" />
            <div className="signal-card active">
              <span>Java Service</span>
              <strong>Variables finales</strong>
              <small>infisical run + Docker Swarm</small>
            </div>
          </div>
        </section>

        <section className="content-band" id="contexto">
          <SectionIntro
            eyebrow="Contexto actual"
            title="El flujo existente funciona, pero concentra secretos en Docker Swarm"
            body="Los servicios Java siguen usando stack.yml, Docker Secrets externos, /run/secrets y scripts de arranque. La propuesta aprovecha ese canal, pero cambia que se guarda dentro del secret."
          />
          <KeyValueGrid items={currentContext} />

          <div className="split-panel">
            <Flow title="Flujo actual" items={['Operador crea global-secrets', 'docker secret create', '/run/secrets/global-secrets', 'set_env_secrets.sh exporta variables', 'Java arranca con secretos reales']} />
            <Flow title="Flujo propuesto" items={['Secretos reales en Infisical', 'Machine Identity por servicio', 'Docker Secret guarda bootstrap', 'set_env_secrets.sh exporta bootstrap', 'infisical run inyecta secretos finales']} highlighted />
          </div>
        </section>

        <section className="content-band" id="problema">
          <SectionIntro
            eyebrow="Problema identificado"
            title="Riesgos operativos y de seguridad del modelo actual"
            body="El principal problema no es que Docker Secrets no funcione; es que no ofrece una experiencia centralizada fuerte para gobierno, rotacion, trazabilidad y separacion granular por servicio."
          />
          <DataTable rows={problemRows} leftTitle="Riesgo / limitacion" rightTitle="Descripcion" />
        </section>

        <section className="solution-section" id="solucion">
          <SectionIntro
            eyebrow="Propuesta de solucion"
            title="Infisical self-hosted como fuente central de verdad"
            body="La implementacion minima no elimina Docker Secrets. Lo reutiliza como mecanismo bootstrap y mueve los secretos reales a Infisical."
          />

          <div className="before-after">
            <article>
              <p>Antes</p>
              <h3>Docker Secret contiene todos los secretos reales</h3>
              <ul>
                <li>Mayor exposicion en archivos operativos.</li>
                <li>Rotacion manual y dispersa.</li>
                <li>Permisos dificiles por servicio.</li>
              </ul>
            </article>
            <article className="recommended">
              <p>Despues</p>
              <h3>Docker Secret contiene solo el acceso minimo a Infisical</h3>
              <ul>
                <li>Secretos reales por proyecto, ambiente y path.</li>
                <li>Machine Identity con permisos read.</li>
                <li>Migracion servicio por servicio.</li>
              </ul>
            </article>
          </div>
        </section>

        <section className="content-band" id="arquitectura">
          <SectionIntro
            eyebrow="Arquitectura minima"
            title="Componentes necesarios para produccion inicial"
            body="Aunque las aplicaciones actuales usan MySQL, Infisical necesita su propia base PostgreSQL y Redis. PostgreSQL y Redis deben quedar internos; solo Infisical se publica por HAProxy."
          />

          <div className="architecture-map" aria-label="Mapa de arquitectura">
            <div className="arch-node proxy">HAProxy<br /><small>8181 / 443</small></div>
            <div className="arch-node app">Infisical App<br /><small>8080 interno</small></div>
            <div className="arch-node db">PostgreSQL<br /><small>5432 privado</small></div>
            <div className="arch-node cache">Redis<br /><small>6379 privado</small></div>
            <div className="arch-node swarm">Docker Swarm<br /><small>11 nodos + VPN</small></div>
          </div>

          <div className="split-panel">
            <DataTable rows={components} leftTitle="Componente" rightTitle="Funcion" />
            <div className="stacked-cards">
              <h3>Puertos clave</h3>
              <KeyValueGrid items={ports} compact />
            </div>
          </div>

          <DataTable rows={resources} leftTitle="Recurso" rightTitle="Minimo recomendado" noteTitle="Produccion inicial" />
        </section>

        <section className="implementation-section" id="implementacion">
          <SectionIntro
            eyebrow="Despliegue tecnico"
            title="Cambios concretos para integrar Infisical"
            body="El cambio fuerte esta en el contenido de Docker Secret, la imagen Docker y el script de arranque. El stack.yml puede mantenerse casi igual."
          />

          <div className="code-grid">
            <CodeBlock title="Docker Secret bootstrap" code={bootstrapSecret} />
            <CodeBlock title="Crear secret externo" code={swarmSecretCommand} />
            <CodeBlock title="run_all.sh propuesto" code={runScript} wide />
          </div>

          <div className="identity-panel">
            <div>
              <p className="eyebrow">Proyecto inicial</p>
              <h3>swarm-exp</h3>
              <p>Type: Secrets Management</p>
            </div>
            <div>
              <p className="eyebrow">Ambientes</p>
              <h3>dev · qa · prod</h3>
              <p>Separacion formal por etapa.</p>
            </div>
            <div>
              <p className="eyebrow">Path piloto</p>
              <h3>/vimeoinversiones</h3>
              <p>DB_HOST, DB_USER, DB_PASSWORD, SENDGRID_API_KEY, JWT_SECRET.</p>
            </div>
            <div>
              <p className="eyebrow">Machine Identity</p>
              <h3>swarm-vimeoinversiones-dev</h3>
              <p>Permiso read por proyecto, ambiente y path.</p>
            </div>
          </div>
        </section>

        <section className="content-band" id="operacion">
          <SectionIntro
            eyebrow="Operacion segura"
            title="Disponibilidad, backup, monitoreo y rotacion"
            body="En la fase minima, si Infisical cae, los servicios ya iniciados siguen vivos, pero nuevos reinicios o despliegues pueden fallar al leer secretos."
          />

          <div className="ops-grid">
            <article className="ops-card">
              <h3>Minimo aceptable</h3>
              <ul>
                <li>1 VM Infisical.</li>
                <li>PostgreSQL local y Redis local.</li>
                <li>Backup diario.</li>
                <li>HAProxy y acceso solo por VPN/red interna.</li>
              </ul>
            </article>
            <article className="ops-card emphasized">
              <h3>Fase 2 recomendada</h3>
              <ul>
                <li>2+ instancias Infisical.</li>
                <li>PostgreSQL administrado o replicado.</li>
                <li>Redis dedicado.</li>
                <li>Health checks, alertas y TLS interno.</li>
              </ul>
            </article>
            <article className="ops-card warning">
              <h3>Backup critico</h3>
              <ul>
                <li>PostgreSQL de Infisical.</li>
                <li>ENCRYPTION_KEY y AUTH_SECRET.</li>
                <li>HAProxy y stack de Infisical.</li>
                <li>Variables criticas de despliegue.</li>
              </ul>
            </article>
          </div>

          <div className="split-panel">
            <div className="stacked-cards">
              <h3>Monitoreo minimo</h3>
              <KeyValueGrid items={monitoring} compact />
            </div>
            <CodeBlock title="Rotacion o rollback: redeploy requerido" code={serviceUpdateCommand} />
          </div>

          <DataTable rows={limitationRows} leftTitle="Limitacion self-hosted/free" rightTitle="Impacto operativo" />
        </section>

        <section className="roadmap-section" id="roadmap">
          <SectionIntro
            eyebrow="Plan de implementacion"
            title="Migracion incremental con rollback claro"
            body="La recomendacion es avanzar por servicio, validar el piloto y recien despues migrar secretos criticos como MySQL y APIs externas."
          />

          <div className="timeline">
            {phases.map((phase, index) => (
              <article className="timeline-item" key={phase.title}>
                <span className="timeline-number">{index + 1}</span>
                <h3>{phase.title}</h3>
                <ul>
                  {phase.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <div className="risk-panel">
            <h3>Riesgos principales y mitigacion</h3>
            <div className="risk-grid">
              {risks.map((item) => (
                <article key={item.risk}>
                  <strong>{item.risk}</strong>
                  <span>{item.mitigation}</span>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="closing-section">
          <p className="eyebrow">Conclusion</p>
          <h2>La adopcion de Infisical es viable sin romper el flujo actual</h2>
          <p>
            Docker Secrets queda como canal bootstrap; Infisical se convierte en la plataforma
            centralizada de secretos reales. El enfoque reduce exposicion, permite gobierno por
            entorno y path, y mantiene compatibilidad con Docker Swarm, HAProxy, MySQL y los
            scripts actuales de arranque.
          </p>
        </section>
      </main>
    </div>
  );
}

function SectionIntro({ eyebrow, title, body }: { eyebrow: string; title: string; body: string }) {
  return (
    <div className="section-intro">
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      <p>{body}</p>
    </div>
  );
}

function KeyValueGrid({ items, compact = false }: { items: KeyValue[]; compact?: boolean }) {
  return (
    <div className={compact ? 'kv-grid compact' : 'kv-grid'}>
      {items.map((item) => (
        <article className="kv-item" key={`${item.label}-${item.value}`}>
          <span>{item.label}</span>
          <strong>{item.value}</strong>
        </article>
      ))}
    </div>
  );
}

function DataTable({
  rows,
  leftTitle,
  rightTitle,
  noteTitle,
}: {
  rows: TableRow[];
  leftTitle: string;
  rightTitle: string;
  noteTitle?: string;
}) {
  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th>{leftTitle}</th>
            <th>{rightTitle}</th>
            {noteTitle ? <th>{noteTitle}</th> : null}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={`${row.left}-${row.right}`}>
              <td>{row.left}</td>
              <td>{row.right}</td>
              {noteTitle ? <td>{row.note}</td> : null}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Flow({ title, items, highlighted = false }: { title: string; items: string[]; highlighted?: boolean }) {
  return (
    <article className={highlighted ? 'flow-card highlighted' : 'flow-card'}>
      <h3>{title}</h3>
      <ol>
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ol>
    </article>
  );
}

function CodeBlock({ title, code, wide = false }: { title: string; code: string; wide?: boolean }) {
  return (
    <article className={wide ? 'code-card wide' : 'code-card'}>
      <div className="code-title">{title}</div>
      <pre>
        <code>{code}</code>
      </pre>
    </article>
  );
}

export default App;
