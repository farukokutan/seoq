import * as migration_20261227_181723_initial from './20261227_181723_initial';

export const migrations = [
  {
    up: migration_20261227_181723_initial.up,
    down: migration_20261227_181723_initial.down,
    name: '20261227_181723_initial'
  },
];
