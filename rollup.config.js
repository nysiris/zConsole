import typescript from '@rollup/plugin-typescript';
import { dts } from 'rollup-plugin-dts';

const external = [];

const baseConfig = {
    input: 'zconsole.ts',
    external,
};

export default [
    // ESM build
    {
        ...baseConfig,
        output: {
            file: 'dist/zconsole.esm.js',
            format: 'esm',
            sourcemap: true,
        },
        plugins: [
            typescript({
                tsconfig: './tsconfig.json',
                declaration: false,
            }),
        ],
    },
    // CommonJS build
    {
        ...baseConfig,
        output: {
            file: 'dist/zconsole.js',
            format: 'cjs',
            sourcemap: true,
            exports: 'auto',
        },
        plugins: [
            typescript({
                tsconfig: './tsconfig.json',
                declaration: false,
            }),
        ],
    },
    // UMD build for browser
    {
        ...baseConfig,
        output: {
            file: 'dist/zconsole.umd.js',
            format: 'umd',
            name: 'zConsole',
            sourcemap: true,
        },
        plugins: [
            typescript({
                tsconfig: './tsconfig.json',
                declaration: false,
            }),
        ],
    },
    // Type definitions
    {
        input: 'zconsole.ts',
        output: {
            file: 'dist/zconsole.d.ts',
            format: 'es',
        },
        plugins: [dts()],
    },
];
