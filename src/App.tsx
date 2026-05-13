import { useState } from 'react';
import nuevoActualImage from './image/nuevo-actual.png';
import nuevoFlujoImage from './image/nuevo-flujo.png';
import {
  bootstrapSecret,
  components,
  comparisonRows,
  currentContext,
  decisionRows,
  infisicalAdvantages,
  infisicalIdentityRows,
  infisicalObjective,
  infisicalSecurity,
  infisicalSwarmBootstrap,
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
  vaultAdvantages,
  vaultAppRoleRows,
  vaultBootstrapSecret,
  vaultComplexityRows,
  vaultComponents,
  vaultFindings,
  vaultImplementation,
  vaultLimitations,
  vaultObjective,
  vaultRuntimeScript,
  vaultSecurity,
  vaultSwarmBootstrap,
} from './content';

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedPoc, setSelectedPoc] = useState<'infisical' | 'vault' | null>(null);

  const closeMenu = () => setMenuOpen(false);
  const switchComparedPoc = () => {
    const nextPoc = selectedPoc === 'infisical' ? 'vault' : 'infisical';
    setSelectedPoc(nextPoc);
  };

  return (
    <div className="app-shell">
      <header className="topbar">
        <a className="brand" href="#inicio" onClick={closeMenu} aria-label="Ir al inicio">
          <span className="brand-mark" aria-hidden="true">I</span>
          <span>
            <strong>Secrets POC</strong>
            <small>Infisical vs Vault</small>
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
            <p className="eyebrow">Documento tecnico · Comparativa de POC</p>
            <h1>Infisical vs Vault, gestion de secretos con Docker Swarm</h1>
            <p className="hero-lead">
              Evaluacion tecnica de dos pruebas de concepto self-hosted para reemplazar secretos
              reales distribuidos por un modelo bootstrap. Docker Secrets conserva solo credenciales
              minimas; Infisical y Vault administran los secretos finales con enfoques distintos de
              Developer Experience, identidad, policies, auditoria y operacion.
            </p>

            <div className="hero-actions" aria-label="Acciones principales">
              <a className="primary-action" href="#solucion">Ir al VS tecnico</a>
              <a className="secondary-action" href="#comparativa">Ver comparativa final</a>
            </div>
          </div>

          <div className="hero-visual" aria-label="Arquitectura resumida">
            <div className="signal-card active">
              <span>Docker Secret</span>
              <strong>Bootstrap</strong>
              <small>Infisical token o Vault AppRole · Path · Ambiente</small>
            </div>
            <div className="flow-line" />
            <div className="signal-card main">
              <span>Infisical vs Vault</span>
              <strong>POC comparativa</strong>
              <small>DX · Policies · Auditoria · Runtime injection · Operacion</small>
            </div>
            <div className="flow-line" />
            <div className="signal-card active">
              <span>Spring Boot Services</span>
              <strong>Secretos runtime</strong>
              <small>infisical run o wrapper AppRole sobre Docker Swarm</small>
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

          <div className="context-image-section" aria-label="Diagramas del flujo actual y nuevo flujo">
            <article className="context-image-card">
              <div>
                <p className="eyebrow">Estado actual</p>
                <h3>Flujo con secretos concentrados en Docker Swarm</h3>
              </div>
              <img src={nuevoActualImage} alt="Diagrama del flujo actual con secretos gestionados en Docker Swarm" />
            </article>
            <article className="context-image-card">
              <div>
                <p className="eyebrow">Nuevo flujo</p>
                <h3>Modelo bootstrap con secretos gestionados por plataforma centralizada</h3>
              </div>
              <img src={nuevoFlujoImage} alt="Diagrama del nuevo flujo con bootstrap y gestion centralizada de secretos" />
            </article>
          </div>

          <div className="split-panel">
            <Flow title="Flujo actual" items={['Operador crea global-secrets', 'docker secret create', '/run/secrets/global-secrets', 'set_env_secrets.sh exporta variables', 'Java arranca con secretos reales']} />
            <Flow title="Flujo propuesto" items={['Secretos reales en plataforma centralizada', 'Identidad tecnica por servicio', 'Docker Secret guarda bootstrap', 'Wrapper de arranque autentica contra la plataforma', 'Servicio Java recibe secretos runtime']} highlighted />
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
            title="Dos POC frente a frente: Infisical vs Vault"
            body="A partir de este punto la presentacion cambia a una evaluacion comparativa. Ambas alternativas reutilizan Docker Secrets como bootstrap, pero compiten con enfoques distintos: velocidad y Developer Experience frente a control enterprise, identidad y seguridad avanzada."
          />

          <div className="battle-arena" aria-label="Seleccion de POC">
            <button
              className={selectedPoc === 'infisical' ? 'fighter-card infisical-fighter is-selected' : 'fighter-card infisical-fighter'}
              type="button"
              aria-pressed={selectedPoc === 'infisical'}
              onClick={() => setSelectedPoc('infisical')}
            >
              <span className="fighter-tag">Challenger 01</span>
              <strong>Infisical</strong>
              <small>Developer Experience · CLI nativa · onboarding rapido</small>
              <ul>
                <li>Muy practico para Docker Swarm.</li>
                <li>Runtime injection directo con infisical run.</li>
                <li>Menor carga operativa inicial.</li>
              </ul>
            </button>

            <div className="versus-badge" aria-hidden="true">VS</div>

            <button
              className={selectedPoc === 'vault' ? 'fighter-card vault-fighter is-selected' : 'fighter-card vault-fighter'}
              type="button"
              aria-pressed={selectedPoc === 'vault'}
              onClick={() => setSelectedPoc('vault')}
            >
              <span className="fighter-tag">Challenger 02</span>
              <strong>Vault</strong>
              <small>Identity · Policies · Audit · Security Automation</small>
              <ul>
                <li>Mayor profundidad enterprise.</li>
                <li>AppRole y tokens temporales por servicio.</li>
                <li>Mas control, mas complejidad operacional.</li>
              </ul>
            </button>
          </div>

          <div className="selection-status">
            {selectedPoc === null ? (
              <span>Selecciona una POC para desplegar su contenido tecnico. El resto permanece oculto para mantener la lectura ordenada.</span>
            ) : (
              <span>
                Vista activa: <strong>{selectedPoc === 'infisical' ? 'Infisical self-hosted' : 'HashiCorp Vault OSS'}</strong>
              </span>
            )}
          </div>
        </section>

        {selectedPoc === 'infisical' ? (
          <>
            <section className="content-band poc-detail infisical-detail" id="infisical">
              <PocHeader
                logo="I"
                label="POC seleccionada"
                title="Infisical self-hosted"
                body="Secret Manager orientado a Developer Experience. La POC prioriza onboarding rapido, integracion simple con Docker Swarm y runtime injection usando CLI nativa."
              />
              <div className="badge-row" aria-label="Resumen Infisical">
                <span>Developer Experience</span>
                <span>Docker Swarm bootstrap</span>
                <span>infisical run</span>
                <span>Menor complejidad inicial</span>
              </div>
              <KeyValueGrid items={infisicalObjective} />
            </section>

            <section className="content-band poc-detail infisical-detail" id="infisical-arquitectura">
              <SectionIntro
                eyebrow="Infisical · Arquitectura"
                title="Componentes de la POC"
                body="Infisical queda publicado por HAProxy y usa PostgreSQL y Redis internos. Docker Swarm solo conserva el bootstrap para que los servicios Java consulten secretos al iniciar."
              />
              <div className="architecture-map" aria-label="Mapa de arquitectura Infisical">
                <div className="arch-node proxy">HAProxy<br /><small>8181 / 443</small></div>
                <div className="new-component-group" aria-label="Componentes nuevos para Infisical">
                  <span className="new-component-label">Nuevos componentes</span>
                  <div className="arch-node app">Infisical App<br /><small>8080 interno</small></div>
                  <div className="arch-node db">PostgreSQL<br /><small>5432 privado</small></div>
                  <div className="arch-node cache">Redis<br /><small>6379 privado</small></div>
                </div>
                <div className="arch-node swarm">Docker Swarm<br /><small>11 nodos + VPN</small></div>
              </div>
              <DataTable rows={components} leftTitle="Componente" rightTitle="Funcion" />
            </section>

            <section className="content-band poc-detail infisical-detail" id="infisical-recursos">
              <SectionIntro
                eyebrow="Infisical · Recursos"
                title="Recursos y puertos de produccion inicial"
                body="La POC separa los recursos propios de Infisical de las bases MySQL de las aplicaciones. PostgreSQL y Redis no se publican fuera de la red interna."
              />
              <div className="split-panel">
                <DataTable rows={resources} leftTitle="Recurso" rightTitle="Minimo recomendado" noteTitle="Produccion inicial" />
                <div className="stacked-cards">
                  <h3>Puertos clave</h3>
                  <KeyValueGrid items={ports} compact />
                </div>
              </div>
            </section>

            <section className="content-band poc-detail infisical-detail" id="infisical-implementacion">
              <SectionIntro
                eyebrow="Infisical · Implementacion"
                title="Cambios concretos en Docker Secret, imagen y arranque"
                body="El stack puede mantenerse casi igual. El ajuste principal esta en el contenido del Docker Secret, la inclusion de Infisical CLI y el comando de arranque."
              />
              <div className="code-grid">
                <CodeBlock title="Docker Secret bootstrap" code={bootstrapSecret} />
                <CodeBlock title="Crear secret externo" code={swarmSecretCommand} />
                <CodeBlock title="run_all.sh propuesto" code={runScript} wide />
              </div>
            </section>

            <section className="content-band poc-detail infisical-detail" id="infisical-identidad">
              <SectionIntro
                eyebrow="Infisical · Identidad"
                title="Proyecto, ambientes, path y Machine Identity"
                body="El acceso se modela por proyecto, ambiente y path. La Machine Identity entrega permisos read al servicio piloto sin almacenar los secretos reales en Swarm."
              />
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
              <DataTable rows={infisicalIdentityRows} leftTitle="Componente" rightTitle="Funcion" />
            </section>

            <section className="content-band poc-detail infisical-detail" id="infisical-swarm">
              <SectionIntro
                eyebrow="Infisical · Docker Swarm"
                title="Docker Secret queda como bootstrap, no como boveda final"
                body="El contenedor lee la credencial minima desde Docker Secrets, autentica contra Infisical y arranca Spring Boot con secretos inyectados en runtime."
              />
              <div className="split-panel">
                <div className="stacked-cards">
                  <h3>Bootstrap Infisical</h3>
                  <KeyValueGrid items={infisicalSwarmBootstrap} compact />
                </div>
                <Flow
                  title="Runtime injection Infisical"
                  items={[
                    'Docker Secret entrega bootstrap Infisical',
                    'set_env_secrets.sh exporta variables minimas',
                    'infisical run consulta secretos por proyecto, ambiente y path',
                    'Variables finales quedan en memoria del proceso',
                    'Spring Boot inicia sin persistir archivos .env',
                  ]}
                  highlighted
                />
              </div>
            </section>

            <section className="content-band poc-detail infisical-detail" id="infisical-operacion">
              <SectionIntro
                eyebrow="Infisical · Seguridad y operacion"
                title="Controles, monitoreo y dependencias operativas"
                body="La POC reduce secretos reales dentro de Swarm, pero mantiene dependencias operativas: disponibilidad de Infisical, backup de PostgreSQL/Redis y redeploy para tomar cambios runtime."
              />
              <div className="split-panel">
                <div className="stacked-cards">
                  <h3>Seguridad observada</h3>
                  <KeyValueGrid items={infisicalSecurity} compact />
                </div>
                <div className="stacked-cards">
                  <h3>Monitoreo minimo</h3>
                  <KeyValueGrid items={monitoring} compact />
                </div>
              </div>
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
              <CodeBlock title="Rotacion o rollback: redeploy requerido" code={serviceUpdateCommand} />
            </section>

            <section className="content-band poc-detail infisical-detail" id="infisical-evaluacion">
              <SectionIntro
                eyebrow="Infisical · Evaluacion"
                title="Ventajas, limitaciones y roadmap"
                body="La recomendacion es avanzar por servicio, validar el piloto y recien despues migrar secretos criticos como MySQL y APIs externas."
              />
              <div className="split-panel">
                <DataTable rows={infisicalAdvantages} leftTitle="Ventaja" rightTitle="Impacto tecnico" />
                <DataTable rows={limitationRows} leftTitle="Limitacion" rightTitle="Impacto operativo" />
              </div>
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
          </>
        ) : null}

        {selectedPoc === 'vault' ? (
          <>
            <section className="content-band poc-detail vault-detail" id="vault">
              <PocHeader
                logo="V"
                label="POC seleccionada"
                title="POC enterprise de secrets management sobre Docker Swarm"
                body="La prueba con Vault valido un enfoque mas robusto de identidad, policies, auditoria y secretos dinamicos. No reemplaza la POC de Infisical: complementa la evaluacion con una plataforma de seguridad mas amplia y mayor complejidad operacional."
              />
              <div className="badge-row" aria-label="Resumen Vault">
                <span>Security Automation</span>
                <span>Raft Storage</span>
                <span>AppRole</span>
                <span>Mayor control enterprise</span>
              </div>
              <KeyValueGrid items={vaultObjective} />
            </section>

            <section className="content-band poc-detail vault-detail" id="vault-arquitectura">
              <SectionIntro
                eyebrow="Vault · Arquitectura"
                title="Cluster Vault publicado por HAProxy"
                body="Vault quedo publicado detras de HAProxy, con TLS terminado en el proxy y comunicacion interna controlada hacia el cluster. Las aplicaciones solo reciben bootstrap para autenticarse y leer secretos runtime."
              />
              <div className="architecture-map vault-map" aria-label="Arquitectura Vault">
                <div className="arch-node proxy">HAProxy<br /><small>443 / TLS</small></div>
                <div className="new-component-group vault-new-component" aria-label="Componente nuevo para Vault">
                  <span className="new-component-label">Nuevo componente</span>
                  <div className="arch-node vault-node">Vault Server<br /><small>Vault OSS · /ui · Raft · KV v2 · Policies · AppRole</small></div>
                </div>
                <div className="arch-node swarm">Docker Swarm<br /><small>Bootstrap secret</small></div>
                <div className="arch-node app">Spring Boot<br /><small>Variables al iniciar</small></div>
              </div>
              <DataTable rows={vaultComponents} leftTitle="Componente" rightTitle="Funcion en la POC" />
            </section>

            <section className="content-band poc-detail vault-detail" id="vault-recursos">
              <SectionIntro
                eyebrow="Vault · Recursos"
                title="Stack tecnico validado en la POC"
                body="La POC uso Ubuntu Server, Vault OSS, storage integrado Raft, KV v2, HAProxy y consumo desde aplicaciones Spring Boot 2.6 con Java 11."
              />
              <KeyValueGrid items={vaultImplementation} compact />
              <div className="technical-callout">
                <strong>Resultado validado:</strong>
                <span>
                  Vault expuso API REST y UI en /ui; HAProxy manejo TLS; KV v2 almaceno secretos
                  versionados; y las aplicaciones Spring Boot consumieron secretos usando AppRole.
                </span>
              </div>
            </section>

            <section className="content-band poc-detail vault-detail" id="vault-implementacion">
              <SectionIntro
                eyebrow="Vault · Implementacion"
                title="Bootstrap y wrapper runtime custom"
                body="A diferencia de Infisical, Vault no entrega una experiencia simple equivalente a infisical run para Swarm. La POC requirio un wrapper para AppRole login, lectura KV v2 y export de variables."
              />
              <div className="code-grid vault-code">
                <CodeBlock title="Docker Secret bootstrap Vault" code={vaultBootstrapSecret} />
                <CodeBlock title="Wrapper runtime POC" code={vaultRuntimeScript} wide />
              </div>
            </section>

            <section className="content-band poc-detail vault-detail" id="vault-swarm">
              <SectionIntro
                eyebrow="Vault · Docker Swarm"
                title="Docker Secret solo contiene bootstrap AppRole"
                body="La rotacion de secretos reales ocurre en Vault. No se recrean Docker Secrets por cada cambio de password, API key o JDBC URL."
              />
              <div className="split-panel">
                <div className="stacked-cards">
                  <h3>Bootstrap Vault</h3>
                  <KeyValueGrid items={vaultSwarmBootstrap} compact />
                </div>
                <Flow
                  title="Runtime injection Vault"
                  items={[
                    'Docker Secret entrega bootstrap Vault',
                    'Contenedor ejecuta AppRole login',
                    'Vault emite token temporal',
                    'Wrapper descarga secretos KV v2',
                    'Variables se exportan en memoria',
                    'Spring Boot inicia con configuracion final',
                  ]}
                  highlighted
                />
              </div>
            </section>

            <section className="content-band poc-detail vault-detail" id="vault-identidad">
              <SectionIntro
                eyebrow="Vault · Identidad"
                title="Policies, AppRole y tokens temporales"
                body="AppRole permite autenticacion machine-to-machine sin tokens permanentes. Las policies definen permisos por path y los tokens emitidos pueden tener TTL y revocacion."
              />
              <DataTable rows={vaultAppRoleRows} leftTitle="Componente" rightTitle="Funcion" />
            </section>

            <section className="content-band poc-detail vault-detail" id="vault-operacion">
              <SectionIntro
                eyebrow="Vault · Seguridad y operacion"
                title="Mayor control, mayor responsabilidad operacional"
                body="Vault ofrece seguridad enterprise fuerte, pero tambien exige operar Raft, unseal, HAProxy, TLS, backups, policies, auditoria y upgrades con ownership claro."
              />
              <div className="split-panel">
                <div className="stacked-cards">
                  <h3>Seguridad observada</h3>
                  <KeyValueGrid items={vaultSecurity} compact />
                </div>
                <DataTable rows={vaultComplexityRows} leftTitle="Area" rightTitle="Complejidad encontrada" />
              </div>
            </section>

            <section className="content-band poc-detail vault-detail" id="vault-evaluacion">
              <SectionIntro
                eyebrow="Vault · Evaluacion"
                title="Ventajas, limitaciones y hallazgos reales"
                body="El modelo fue viable, pero los hallazgos del wrapper runtime muestran que la integracion manual con Swarm debe tratarse como codigo critico de plataforma."
              />
              <div className="split-panel">
                <DataTable rows={vaultAdvantages} leftTitle="Ventaja" rightTitle="Impacto tecnico" />
                <DataTable rows={vaultLimitations} leftTitle="Limitacion" rightTitle="Impacto operativo" />
              </div>
              <div className="table-spacer" />
              <DataTable rows={vaultFindings} leftTitle="Hallazgo POC" rightTitle="Aprendizaje tecnico" />
            </section>
          </>
        ) : null}

        <section className="content-band comparison-section" id="comparativa">
          <SectionIntro
            eyebrow="Comparativa final"
            title="Infisical vs Vault: fortalezas distintas, tradeoffs reales"
            body="La evaluacion no deja un ganador absoluto. Infisical acelera adopcion y reduce friccion para equipos de desarrollo; Vault ofrece mayor profundidad de seguridad, identidad y gobierno enterprise a cambio de mas complejidad."
          />

          <DataTable rows={comparisonRows} leftTitle="Caracteristica" rightTitle="Infisical" noteTitle="Vault" />

          <div className="split-panel">
            <article className="flow-card highlighted">
              <h3>Cuando elegir Infisical</h3>
              <ul>
                <li>Se necesita onboarding rapido y buena experiencia para developers.</li>
                <li>Docker Swarm es el runtime principal y se valora infisical run.</li>
                <li>La organizacion busca centralizar secretos sin elevar mucho la carga operativa.</li>
              </ul>
            </article>
            <article className="flow-card vault-choice">
              <h3>Cuando elegir Vault</h3>
              <ul>
                <li>Se requieren dynamic secrets, auditoria avanzada y revocacion fuerte.</li>
                <li>La plataforma debe cubrir Swarm, Kubernetes, VMs, CI/CD y servicios legacy.</li>
                <li>Existe equipo con ownership claro sobre Raft, unseal, TLS, policies y auth methods.</li>
              </ul>
            </article>
          </div>

          <DataTable rows={decisionRows} leftTitle="Decision" rightTitle="Criterio recomendado" />
        </section>

        <section className="closing-section">
          <p className="eyebrow">Conclusion</p>
          <h2>La decision depende del balance entre velocidad y control enterprise</h2>
          <p>
            Infisical es muy fuerte cuando la prioridad es adopcion rapida, baja friccion y una
            integracion simple con Docker Swarm. Vault es mas robusto para seguridad enterprise,
            autenticacion avanzada, auditoria, dynamic secrets y arquitecturas multi-plataforma,
            pero exige mas operacion y disciplina tecnica. La POC muestra que ambos enfoques son
            viables; la eleccion debe responder al nivel de gobierno requerido y a la capacidad
            real de operar la plataforma.
          </p>
        </section>
      </main>

      {selectedPoc ? (
        <button
          className={selectedPoc === 'infisical' ? 'compare-switch vault-target' : 'compare-switch infisical-target'}
          type="button"
          onClick={switchComparedPoc}
          aria-label={`Cambiar contenido comparado a ${selectedPoc === 'infisical' ? 'Vault' : 'Infisical'}`}
        >
          <span>Cambiar a</span>
          <strong>{selectedPoc === 'infisical' ? 'Vault' : 'Infisical'}</strong>
        </button>
      ) : null}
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

function PocHeader({ logo, label, title, body }: { logo: string; label: string; title: string; body: string }) {
  return (
    <div className="poc-header">
      <div className="poc-logo" aria-hidden="true">{logo}</div>
      <div>
        <p className="eyebrow">{label}</p>
        <h2>{title}</h2>
        <p>{body}</p>
      </div>
    </div>
  );
}
