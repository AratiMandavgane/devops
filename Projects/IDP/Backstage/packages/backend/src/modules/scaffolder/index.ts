
import { createBackendModule } from '@backstage/backend-plugin-api';
import { scaffolderActionsExtensionPoint } from '@backstage/plugin-scaffolder-node';
import { configureGithubSecretsAction } from './actions/configureGithubSecrets';

export default createBackendModule({
  pluginId: 'scaffolder',
  moduleId: 'idp-github-secrets',

  register(env) {
    env.registerInit({
      deps: {
        scaffolder: scaffolderActionsExtensionPoint,
      },

      async init({ scaffolder }) {
        scaffolder.addActions(configureGithubSecretsAction());
      },
    });
  },
});
