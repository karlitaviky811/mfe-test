const { withNativeFederation, shareAll } = require('@angular-architects/native-federation/config');

module.exports = withNativeFederation({
  name: 'mf-host',
  shared: {
    ...shareAll({ singleton: true, strictVersion: true, requiredVersion: 'auto' }),
    '@angular/common/http': { singleton: true, requiredVersion: 'auto' },
    '@angular/core': { singleton: true, strictVersion: false, requiredVersion: 'auto' },
    '@angular/material/core': { singleton: true, requiredVersion: 'auto' },
    '@angular/material/button': { singleton: true, requiredVersion: 'auto' },
    '@angular/material/icon': { singleton: true, requiredVersion: 'auto' },
    '@angular/material/table': { singleton: true, requiredVersion: 'auto' },
    '@angular/material/paginator': { singleton: true, requiredVersion: 'auto' },
    '@angular/material/ripple': { singleton: true, requiredVersion: 'auto' },
    '@angular/cdk/a11y': { singleton: true, requiredVersion: 'auto' },
    '@angular/cdk/table': { singleton: true, requiredVersion: 'auto' },
    '@shared/state': { singleton: true, requiredVersion: 'auto' },
    '@shared/ui': { singleton: true, requiredVersion: 'auto' },
    '@angular/material/input': { singleton: true, requiredVersion: 'auto' },
    '@angular/material/form-field': { singleton: true, requiredVersion: 'auto' },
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
