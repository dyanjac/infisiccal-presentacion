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
  { id: 'solucion', label: 'Solucion' },
  { id: 'arquitectura', label: 'Arquitectura' },
  { id: 'implementacion', label: 'Implementacion' },
  { id: 'operacion', label: 'Operacion' },
  { id: 'roadmap', label: 'Roadmap' },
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
