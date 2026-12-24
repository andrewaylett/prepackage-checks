import { defineConfig, globalIgnores } from 'eslint/config';
import andrewaylett from 'eslint-config-andrewaylett';

export default defineConfig([
    globalIgnores(['**/dist', '**/build', 'test/successful', 'test/failing']),
    { files: ['**/*.ts', '**/*.mjs'] },
    {
        languageOptions: {
            parserOptions: {
                projectService: {
                    allowDefaultProject: ['*.mjs', 'jest.config.ts'],
                },
            },
        },
    },
    andrewaylett.configs.recommendedWithTypes,
]);
