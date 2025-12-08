import { initFederation } from '@angular-architects/native-federation';

(async () => {
  await initFederation({
    'mfe1': 'http://localhost:4201/remoteEntry.json',
    'mfe-user': 'http://localhost:4202/remoteEntry.json',
  });
  await import('./bootstrap');
})().catch(err => console.error(err));