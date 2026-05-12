export type NavItem = {
  id: string;
  label: string;
};

export type KeyValue = {
  label: string;
  value: string;
};

export type TableRow = {
  left: string;
  right: string;
  note?: string;
};

export type Phase = {
  title: string;
  items: string[];
};

export type Risk = {
  risk: string;
  mitigation: string;
};

export const navItems: NavItem[] = [
  { id: 'objetivo', label: 'Objetivo' },
  { id: 'contexto', label: 'Contexto' },
  { id: 'problema', label: 'Riesgos' },
  { id: 'solucion', label: 'VS POC' },
  { id: 'comparativa', label: 'Comparativa' },
];

export const currentContext: KeyValue[] = [
  { label: 'Orquestador', value: 'Docker Swarm' },
  { label: 'Nodos productivos', value: '11 nodos' },
  { label: 'Balanceador', value: 'HAProxy' },
  { label: 'Base de datos apps', value: 'MySQL' },
  { label: 'Gestion actual', value: 'Docker Secrets externos' },
  { label: 'Inyeccion', value: 'Script dentro de imagen Docker' },
  { label: 'Servicios', value: 'Aplicaciones Java en contenedores' },
  { label: 'Red', value: 'Multiples redes conectadas por VPN' },
];

export const problemRows: TableRow[] = [
  {
    left: 'Secretos distribuidos',
    right: 'No existe una consola central fuerte para versionado, auditoria y administracion por proyecto.',
  },
  {
    left: 'Rotacion manual',
    right: 'Cambiar un valor requiere recrear Docker Secret y forzar redeploy.',
  },
  {
    left: 'Trazabilidad limitada',
    right: 'No hay una vista centralizada clara de quien cambio que secreto y cuando.',
  },
  {
    left: 'Separacion de entornos',
    right: 'Dev, QA, staging y produccion dependen de convenciones manuales.',
  },
  {
    left: 'Global secrets',
    right: 'Un unico archivo puede acumular credenciales de multiples servicios.',
  },
  {
    left: 'Permisos granulares',
    right: 'Es dificil entregar permisos por servicio, path o entorno sin duplicar procesos.',
  },
  {
    left: 'Exposicion operacional',
    right: 'Los secretos pueden terminar en temporales, consolas, backups o soporte manual.',
  },
];

export const components: TableRow[] = [
  { left: 'Infisical App', right: 'Consola web, API y backend de gestion de secretos.' },
  { left: 'PostgreSQL', right: 'Base propia de Infisical.' },
  { left: 'Redis', right: 'Cache y soporte interno de la plataforma.' },
  { left: 'HAProxy', right: 'Publicacion controlada hacia redes internas.' },
  { left: 'Docker Swarm', right: 'Consumo de secretos por servicios productivos.' },
  { left: 'Docker Secrets', right: 'Bootstrap seguro para credenciales minimas de Infisical.' },
  { left: 'Infisical CLI', right: 'Cliente dentro del contenedor para leer secretos al arranque.' },
  { left: 'MySQL', right: 'Base actual de aplicaciones, no de Infisical.' },
];

export const resources: TableRow[] = [
  { left: 'CPU', right: '2 vCPU minimo', note: '4 vCPU para produccion inicial' },
  { left: 'RAM', right: '4 GB minimo', note: '8 GB para produccion inicial' },
  { left: 'Disco', right: '40 GB SSD minimo', note: '80-100 GB SSD recomendado' },
  { left: 'Sistema operativo', right: 'Linux', note: 'Ubuntu Server o Debian' },
  { left: 'Red', right: 'Acceso VPN desde Swarm', note: 'Firewall restrictivo' },
  { left: 'Backup', right: 'Manual minimo', note: 'Backup diario PostgreSQL' },
  { left: 'Alta disponibilidad', right: 'No incluida en minimo', note: 'Fase 2' },
];

export const ports: KeyValue[] = [
  { label: '8080', value: 'Infisical interno' },
  { label: '8181', value: 'Acceso interno sugerido' },
  { label: '5432', value: 'PostgreSQL solo interno' },
  { label: '6379', value: 'Redis solo interno' },
  { label: '443', value: 'TLS via HAProxy' },
];

export const phases: Phase[] = [
  {
    title: 'Fase 1: Base self-hosted',
    items: [
      'Levantar Infisical self-hosted con PostgreSQL y Redis.',
      'Publicar por HAProxy con puerto interno y TLS cuando aplique.',
      'Configurar backup diario de PostgreSQL.',
      'Validar acceso desde Docker Swarm por VPN.',
    ],
  },
  {
    title: 'Fase 2: Piloto',
    items: [
      'Crear proyecto swarm-exp, ambiente dev y path /vimeoinversiones.',
      'Registrar TEST_SECRET y secretos iniciales de prueba.',
      'Crear Machine Identity swarm-vimeoinversiones-dev con permiso read.',
      'Crear Docker Secret global-secrets solo con bootstrap Infisical.',
      'Modificar imagen Docker para incluir Infisical CLI y ejecutar servicio piloto.',
    ],
  },
  {
    title: 'Fase 3: Migracion controlada',
    items: [
      'Migrar secretos no criticos y validar arranque.',
      'Revisar logs, healthchecks y rollback.',
      'Migrar credenciales MySQL y APIs externas como SendGrid.',
      'Documentar procedimiento de rotacion manual.',
    ],
  },
  {
    title: 'Fase 4: Endurecimiento',
    items: [
      'TLS obligatorio y acceso por VPN/firewall.',
      'Identities separadas por servicio y ambiente.',
      'Eliminar secretos reales de Docker Swarm.',
      'Centralizar logs y crear alertas por fallos de lectura.',
      'Evaluar Pro/Enterprise para rotacion, auditoria avanzada, SSO o dynamic secrets.',
    ],
  },
];

export const monitoring: KeyValue[] = [
  { label: 'Infisical App', value: 'HTTP status y logs de error' },
  { label: 'PostgreSQL', value: 'CPU, memoria, conexiones y espacio' },
  { label: 'Redis', value: 'Disponibilidad y memoria' },
  { label: 'HAProxy', value: 'Backend up/down y latencia' },
  { label: 'Docker Swarm', value: 'Reinicios de servicios' },
  { label: 'VPN', value: 'Latencia y conectividad' },
  { label: 'Consumidores', value: 'Fallos de arranque por secretos' },
];

export const risks: Risk[] = [
  { risk: 'Infisical no disponible', mitigation: 'Healthcheck, monitoreo, backup y fase 2 con HA.' },
  { risk: 'Token expirado', mitigation: 'Politica de expiracion controlada y alertas.' },
  { risk: 'Perdida de ENCRYPTION_KEY', mitigation: 'Resguardo externo/offline y backup seguro.' },
  { risk: 'Servicio no toma secreto actualizado', mitigation: 'Forzar redeploy controlado.' },
  { risk: 'Una sola identity para todo', mitigation: 'Crear identity por servicio y ambiente.' },
  { risk: 'Acceso demasiado amplio', mitigation: 'Minimo privilegio por proyecto, entorno y path.' },
  { risk: 'Auditoria Free limitada', mitigation: 'Compensar con logs, backups y evaluar plan superior.' },
  { risk: 'Dependencia de VPN', mitigation: 'Monitorear conectividad Swarm hacia Infisical.' },
];

export const limitationRows: TableRow[] = [
  { left: 'Rotacion automatica', right: 'No disponible en Free; rotacion manual y redeploy.' },
  { left: 'Auditoria avanzada', right: 'Retencion, streaming o analisis avanzado pueden requerir plan superior.' },
  { left: 'Roles avanzados', right: 'Gestion granular por equipos puede requerir Pro o Enterprise.' },
  { left: 'SSO/SAML', right: 'No disponible en Free; usar autenticacion basica/local disponible.' },
  { left: 'IP allowlisting', right: 'Compensar con firewall, VPN y HAProxy.' },
  { left: 'Point-in-time recovery', right: 'Recuperacion depende de backups PostgreSQL en la fase minima.' },
  { left: 'Dynamic secrets', right: 'No se generan credenciales efimeras bajo demanda en plan basico.' },
  { left: 'Variables en contenedor', right: 'Cambios no se reflejan en caliente; requieren reinicio o redeploy.' },
];

export const infisicalObjective: KeyValue[] = [
  { label: 'Categoria', value: 'Secret Manager orientado a Developer Experience' },
  { label: 'Enfoque', value: 'Onboarding rapido, UI clara y runtime injection simple' },
  { label: 'Target POC', value: 'Docker Swarm, Spring Boot, Java y servicios con Docker Secrets' },
  { label: 'Diferencia clave', value: 'Menor complejidad operacional frente a plataformas security-first' },
];

export const infisicalSwarmBootstrap: KeyValue[] = [
  { label: 'INFISICAL_API_URL', value: 'Endpoint publicado por HAProxy' },
  { label: 'INFISICAL_TOKEN', value: 'Credencial minima de Machine Identity' },
  { label: 'INFISICAL_PROJECT_ID', value: 'Proyecto centralizado de secretos' },
  { label: 'INFISICAL_ENV', value: 'Ambiente dev, qa o prod' },
  { label: 'INFISICAL_SECRET_PATH', value: 'Path por aplicacion o dominio' },
];

export const infisicalIdentityRows: TableRow[] = [
  { left: 'Proyecto', right: 'Agrupa secretos por dominio tecnico o producto.' },
  { left: 'Environment', right: 'Separa dev, qa, staging y produccion.' },
  { left: 'Secret Path', right: 'Permite aislar secretos por servicio o bounded context.' },
  { left: 'Machine Identity', right: 'Identidad tecnica usada por el contenedor para leer secretos.' },
  { left: 'Token', right: 'Credencial bootstrap guardada como Docker Secret minimo.' },
];

export const infisicalSecurity: KeyValue[] = [
  { label: 'Bootstrap', value: 'Docker Secret minimo' },
  { label: 'Secretos reales', value: 'Centralizados en Infisical' },
  { label: 'Runtime', value: 'infisical run' },
  { label: 'Permisos', value: 'Read por proyecto/path' },
  { label: 'Entornos', value: 'Separacion formal' },
  { label: 'Rotacion', value: 'Requiere redeploy del servicio' },
  { label: 'Auditoria', value: 'Dependiente de plan/capacidades' },
  { label: 'Modelo', value: 'Muy practico para equipos DevOps' },
];

export const infisicalAdvantages: TableRow[] = [
  { left: 'Time to value', right: 'La integracion inicial es rapida y requiere pocos conceptos nuevos para el equipo.' },
  { left: 'Developer Experience', right: 'UI clara, CLI directa y flujo natural para administrar secretos por ambiente.' },
  { left: 'Docker Swarm', right: 'Encaja bien con el modelo bootstrap y runtime injection usando infisical run.' },
  { left: 'Operacion', right: 'Menor carga conceptual que Vault para una primera adopcion self-hosted.' },
];

export const bootstrapSecret = `INFISICAL_API_URL=http://192.168.20.30:8181
INFISICAL_TOKEN=eyJhbGciOi...
INFISICAL_PROJECT_ID=xxxxxxxxxxxxxxxx
INFISICAL_ENV=dev
INFISICAL_SECRET_PATH=/vimeoinversiones`;

export const runScript = `#!/bin/sh
set -e

. ./set_env_secrets.sh

exec infisical run \\
  --projectId "$INFISICAL_PROJECT_ID" \\
  --env "$INFISICAL_ENV" \\
  --path "\${INFISICAL_SECRET_PATH:-/}" \\
  -- java $JAVA_OPTS -Djava.security.egd=file:/dev/./urandom -jar /tipocambioapi.jar`;

export const swarmSecretCommand = `docker secret rm global-secrets 2>/dev/null || true
docker secret create global-secrets ./global-secrets.env
rm -f global-secrets.env`;

export const serviceUpdateCommand = `docker service update --force nombre_servicio

# O redeploy controlado:
docker stack deploy -c stack.yml nombre_stack`;

export const vaultObjective: KeyValue[] = [
  { label: 'Categoria', value: 'Secrets Management + Identity + Security Automation' },
  { label: 'Enfoque', value: 'Gobierno enterprise, control granular y automatizacion de seguridad' },
  { label: 'Target POC', value: 'Docker Swarm, Spring Boot 2.6, Java 11 y MySQL' },
  { label: 'Diferencia clave', value: 'Vault es plataforma de seguridad; Infisical prioriza Developer Experience' },
];

export const vaultImplementation: KeyValue[] = [
  { label: 'Sistema operativo', value: 'Ubuntu Server' },
  { label: 'Distribucion', value: 'Vault OSS' },
  { label: 'Storage', value: 'Integrated Raft Storage' },
  { label: 'Publicacion', value: 'HAProxy reverse proxy con TLS' },
  { label: 'Secrets engine', value: 'KV v2' },
  { label: 'Auth', value: 'AppRole por servicio' },
  { label: 'Runtime', value: 'Wrapper de arranque dentro del contenedor' },
  { label: 'Aplicacion', value: 'Spring Boot 2.6, Java 11 y MySQL' },
];

export const vaultComponents: TableRow[] = [
  { left: 'HAProxy', right: 'Termina TLS en 443 y publica Vault hacia redes internas o VPN.' },
  { left: 'Vault Cluster', right: 'Expone API REST, UI en /ui y servicios internos sobre HTTP controlado.' },
  { left: 'Raft Storage', right: 'Storage integrado para persistencia y coordinacion del cluster Vault.' },
  { left: 'KV v2', right: 'Motor de secretos versionado usado para paths por ambiente y servicio.' },
  { left: 'Policies', right: 'Definen lectura minima por path, ambiente y aplicacion.' },
  { left: 'AppRole', right: 'Autenticacion machine-to-machine para servicios Docker Swarm.' },
  { left: 'Docker Swarm', right: 'Mantiene solo bootstrap Vault como Docker Secret externo.' },
  { left: 'Spring Boot', right: 'Recibe variables exportadas en memoria antes de iniciar la JVM.' },
];

export const vaultSwarmBootstrap: KeyValue[] = [
  { label: 'VAULT_ADDR', value: 'URL publicada por HAProxy' },
  { label: 'VAULT_ROLE_ID', value: 'Identificador publico del AppRole' },
  { label: 'VAULT_SECRET_ID', value: 'Credencial privada de bootstrap' },
  { label: 'VAULT_SECRET_PATH', value: 'Path KV v2 por ambiente/servicio' },
];

export const vaultAppRoleRows: TableRow[] = [
  { left: 'Policy', right: 'Define permisos minimos de lectura sobre paths especificos.' },
  { left: 'AppRole', right: 'Representa la identidad tecnica de una aplicacion o servicio.' },
  { left: 'Role ID', right: 'Identificador publico asociado al AppRole.' },
  { left: 'Secret ID', right: 'Credencial privada que permite solicitar un token temporal.' },
  { left: 'Token', right: 'Acceso temporal emitido por Vault despues del login AppRole.' },
];

export const vaultSecurity: KeyValue[] = [
  { label: 'Tokens', value: 'Temporales y revocables' },
  { label: 'Policies', value: 'Granulares por path' },
  { label: 'Auditoria', value: 'Avanzada y centralizable' },
  { label: 'Revocacion', value: 'Inmediata por token/lease' },
  { label: 'Ambientes', value: 'Separacion por prefijos' },
  { label: 'Servicios', value: 'Identidad dedicada' },
  { label: 'Dynamic secrets', value: 'Fortaleza nativa de Vault' },
  { label: 'Modelo', value: 'Enterprise-ready' },
];

export const vaultComplexityRows: TableRow[] = [
  { left: 'AppRole', right: 'Requiere entender Role ID, Secret ID, token TTL, renovacion y revocacion.' },
  { left: 'Policies', right: 'El modelo es poderoso, pero exige diseno fino de permisos y paths.' },
  { left: 'KV v2', right: 'La API agrega /data y /metadata; es comun equivocarse en paths durante la integracion.' },
  { left: 'TLS + HAProxy', right: 'La publicacion segura depende de configurar proxy, certificados y health checks.' },
  { left: 'Runtime injection', right: 'Vault no posee integracion nativa simple con Docker Swarm equivalente a infisical run.' },
  { left: 'Operacion', right: 'Raft, unseal, backups, upgrades y auditoria elevan la responsabilidad operacional.' },
];

export const vaultFindings: TableRow[] = [
  { left: 'Escaping shell', right: 'Los valores con espacios, saltos o caracteres especiales pueden romper export dinamico si se usa parsing fragil.' },
  { left: 'eval/export', right: 'Usar eval para transformar JSON en variables aumenta riesgo de inyeccion y errores silenciosos.' },
  { left: 'JDBC URLs', right: 'Caracteres como &, ?, = y ; requieren quoting estricto para no truncar parametros de conexion.' },
  { left: 'Parsing seguro', right: 'La POC necesita jq/base64 o un parser controlado; concatenar strings no es aceptable para produccion.' },
  { left: 'Variables runtime', right: 'El wrapper debe fallar rapido si faltan claves criticas y evitar imprimir secretos en logs.' },
];

export const vaultAdvantages: TableRow[] = [
  { left: 'Control enterprise', right: 'Policies, auth methods, auditoria y revocacion ofrecen un modelo de seguridad muy robusto.' },
  { left: 'Dynamic secrets', right: 'Vault destaca cuando se requieren credenciales efimeras para bases de datos, cloud o PKI.' },
  { left: 'Multi-plataforma', right: 'El mismo backend puede servir Swarm, Kubernetes, VMs, CI/CD y servicios legacy.' },
  { left: 'Identidad avanzada', right: 'AppRole, Kubernetes Auth, LDAP/OIDC, certificados y tokens permiten disenos maduros.' },
];

export const vaultLimitations: TableRow[] = [
  { left: 'Time to value', right: 'La primera integracion tarda mas que Infisical por conceptos, policies y wrapper custom.' },
  { left: 'Swarm', right: 'No hay una experiencia simple y directa equivalente a infisical run para Docker Swarm.' },
  { left: 'Operacion', right: 'Raft, unseal, backups, TLS, auditoria y upgrades requieren ownership claro.' },
  { left: 'DX', right: 'La UI es correcta, pero el flujo se siente mas orientado a plataforma que a equipos de desarrollo.' },
];

export const vaultBootstrapSecret = `VAULT_ADDR=https://vault.interno.local
VAULT_ROLE_ID=xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx
VAULT_SECRET_ID=yyyyyyyy-yyyy-yyyy-yyyy-yyyyyyyyyyyy
VAULT_SECRET_PATH=kv/data/dev/vimeoinversiones`;

export const vaultRuntimeScript = `#!/bin/sh
set -eu

. ./set_env_secrets.sh

VAULT_TOKEN="$(curl -sS --request POST \\
  --data "{\\"role_id\\":\\"$VAULT_ROLE_ID\\",\\"secret_id\\":\\"$VAULT_SECRET_ID\\"}" \\
  "$VAULT_ADDR/v1/auth/approle/login" | jq -r '.auth.client_token')"

curl -sS \\
  --header "X-Vault-Token: $VAULT_TOKEN" \\
  "$VAULT_ADDR/v1/$VAULT_SECRET_PATH" \\
  | jq -r '.data.data | to_entries[] | @sh "export \\(.key)=\\(.value)"' > /tmp/runtime-secrets.sh

. /tmp/runtime-secrets.sh
rm -f /tmp/runtime-secrets.sh

exec java $JAVA_OPTS -Djava.security.egd=file:/dev/./urandom -jar /tipocambioapi.jar`;

export const comparisonRows: TableRow[] = [
  { left: 'Facilidad inicial', right: 'Infisical: Muy alta', note: 'Vault: Media/Alta' },
  { left: 'UI amigable', right: 'Infisical: Excelente', note: 'Vault: Buena' },
  { left: 'Integracion Swarm', right: 'Infisical: Muy simple', note: 'Vault: Manual/custom' },
  { left: 'Runtime injection', right: 'Infisical: Nativa CLI', note: 'Vault: Requiere wrapper' },
  { left: 'Policies avanzadas', right: 'Infisical: Limitadas', note: 'Vault: Muy avanzadas' },
  { left: 'Dynamic secrets', right: 'Infisical: Limitado', note: 'Vault: Excelente' },
  { left: 'AppRole/Auth methods', right: 'Infisical: Basico', note: 'Vault: Muy robusto' },
  { left: 'Enterprise Security', right: 'Infisical: Media', note: 'Vault: Muy alta' },
  { left: 'Curva aprendizaje', right: 'Infisical: Baja', note: 'Vault: Alta' },
  { left: 'Kubernetes', right: 'Infisical: Bueno', note: 'Vault: Excelente' },
  { left: 'Gobierno enterprise', right: 'Infisical: Medio', note: 'Vault: Excelente' },
  { left: 'Time to value', right: 'Infisical: Muy rapido', note: 'Vault: Medio' },
  { left: 'Flexibilidad', right: 'Infisical: Media', note: 'Vault: Muy alta' },
];

export const decisionRows: TableRow[] = [
  {
    left: 'Conviene Infisical',
    right: 'Cuando el objetivo principal es onboarding rapido, buena DX, UI clara y uso practico con Docker Swarm sin construir wrappers complejos.',
  },
  {
    left: 'Conviene Vault',
    right: 'Cuando la prioridad es gobierno enterprise, autenticacion avanzada, dynamic secrets, auditoria fuerte y soporte multi-plataforma.',
  },
  {
    left: 'Tradeoff real',
    right: 'Infisical reduce friccion operativa; Vault eleva control y cobertura de seguridad, pero exige mayor madurez operacional.',
  },
];
