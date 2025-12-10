const { withNativeFederation, shareAll } = require('@angular-architects/native-federation/config');

module.exports = withNativeFederation({
  name: 'mfe-user',

  exposes: {
    './Component': './projects/mfe-user/src/app/app.ts',
    './UserAdministrationComponent': './projects/mfe-user/src/app/presentation/features/user-administration/user-administration.ts',
  },

   shared: {
    ...shareAll({ singleton: true, strictVersion: true, requiredVersion: 'auto' }),
    '@angular/common/http': { singleton: true, requiredVersion: 'auto' },
    '@angular/core': { singleton: true, strictVersion: false, requiredVersion: 'auto' },
    '@angular/material/core': { singleton: true, requiredVersion: 'auto' },
    '@angular/cdk/a11y': { singleton: true, requiredVersion: 'auto' },
    '@angular/cdk/table': { singleton: true, requiredVersion: 'auto' },
    '@shared/state': { singleton: true, requiredVersion: 'auto' },
    '@shared/ui': { singleton: true, requiredVersion: 'auto' },
  },
  skip: [
    'rxjs/ajax',
    'rxjs/fetch',
    'rxjs/testing',
    'rxjs/webSocket',
  ],


  features: {
    ignoreUnusedDeps: true
  }
});
