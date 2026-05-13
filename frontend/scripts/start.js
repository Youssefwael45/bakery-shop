const emptyEnvVars = ['HOST', 'WDS_SOCKET_HOST', 'PUBLIC_URL', 'DANGEROUSLY_DISABLE_HOST_CHECK'];

for (const name of emptyEnvVars) {
  if (process.env[name] === '') {
    delete process.env[name];
  }
}

if (!process.env.HOST) {
  process.env.HOST = 'localhost';
}

require('react-scripts/scripts/start');
