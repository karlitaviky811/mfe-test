const { withNativeFederation, shareAll } = require('@angular-architects/native-federation/config');

module.exports = withNativeFederation({
  name: 'mfe1',

  exposes: {
    './Component': './projects/mfe1/src/app/app.ts',
    './HelloComponent': './projects/mfe1/src/app/hello/hello.ts',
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
