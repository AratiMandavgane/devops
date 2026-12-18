
import { createTemplateAction } from '@backstage/plugin-scaffolder-node';
import sodium from 'libsodium-wrappers';

export const configureGithubSecretsAction = () =>
  createTemplateAction({
    id: 'idp:github:configure-repository-secrets',
    description:
      'Configures GHCR and GitOps credentials as encrypted GitHub Actions repository secrets.',

    schema: {
      input: {
        repoUrl: (z) =>
          z.string().url({
            message: 'A valid GitHub repository URL is required',
          }),
      },
    },

    async handler(ctx) {
      const { repoUrl } = ctx.input;

      // Read credentials from the protected Backstage environment.
      const githubToken = process.env.GITHUB_TOKEN;
      const secrets = {
        GHCR_READ_TOKEN: process.env.GHCR_READ_TOKEN,
        GITOPS_TOKEN: process.env.GITOPS_TOKEN,
      };

      if (!githubToken) {
        throw new Error('GITHUB_TOKEN environment variable is missing.');
      }

      for (const [name, value] of Object.entries(secrets)) {
        if (!value) {
          throw new Error(`${name} environment variable is missing.`);
        }
      }

      // Validate and parse the GitHub repository URL.
      const url = new URL(repoUrl);

      if (url.hostname !== 'github.com') {
        throw new Error('Only github.com repositories are supported.');
      }

      const segments = url.pathname.split('/').filter(Boolean);

      if (
        segments.length !== 2 ||
        !/^[A-Za-z0-9-]+$/.test(segments[0]) ||
        !/^[A-Za-z0-9_.-]+$/.test(segments[1].replace(/\.git$/, ''))
      ) {
        throw new Error('Invalid GitHub repository URL.');
      }

      const owner = segments[0];
      const repo = segments[1].replace(/\.git$/, '');

      const apiUrl = `https://api.github.com/repos/${encodeURIComponent(
        owner,
      )}/${encodeURIComponent(repo)}`;

      const headers = {
        Authorization: `Bearer ${githubToken}`,
        Accept: 'application/vnd.github+json',
        'X-GitHub-Api-Version': '2022-11-28',
      };

      // Retrieve the repository's public encryption key.
      const keyResponse = await fetch(`${apiUrl}/actions/secrets/public-key`, {
        headers,
      });

      if (!keyResponse.ok) {
        throw new Error(
          `Unable to retrieve GitHub repository public key. HTTP ${keyResponse.status}.`,
        );
      }

      const publicKey = (await keyResponse.json()) as {
        key: string;
        key_id: string;
      };

      // Initialize libsodium before using its encryption functions.
      await sodium.ready;

      const encryptionKey = sodium.from_base64(
        publicKey.key,
        sodium.base64_variants.ORIGINAL,
      );

      // Encrypt and upload each repository secret.
      for (const [secretName, secretValue] of Object.entries(secrets)) {
        const encrypted = sodium.crypto_box_seal(
          sodium.from_string(secretValue!),
          encryptionKey,
        );

        const encryptedValue = sodium.to_base64(
          encrypted,
          sodium.base64_variants.ORIGINAL,
        );

        const response = await fetch(
          `${apiUrl}/actions/secrets/${secretName}`,
          {
            method: 'PUT',
            headers: {
              ...headers,
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              encrypted_value: encryptedValue,
              key_id: publicKey.key_id,
            }),
          },
        );

        if (!response.ok) {
          throw new Error(
            `Failed to configure ${secretName}. HTTP ${response.status}.`,
          );
        }

        ctx.logger.info(
          `Configured GitHub Actions secret ${secretName} for ${owner}/${repo}.`,
        );
      }

      ctx.logger.info(
        `Successfully configured repository secrets for ${owner}/${repo}.`,
      );
    },
  });
