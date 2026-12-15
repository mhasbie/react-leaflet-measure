import esbuild from 'rollup-plugin-esbuild';
import terser from '@rollup/plugin-terser';
import { readFileSync } from 'node:fs';

const pkg = JSON.parse(readFileSync(new URL('./package.json', import.meta.url), 'utf8'));

const input = 'src/index.js';
const external = [
	'react',
	'react-dom',
	'react/jsx-runtime',
	'leaflet',
	'react-leaflet',
];

const globals = {
	react: 'React',
	'react-dom': 'ReactDOM',
	leaflet: 'L',
	'react-leaflet': 'ReactLeaflet',
};

const banner = `/*! ${pkg.name} v${pkg.version} | ${pkg.license} */`;

// Inject CSS at runtime so importing the package applies the control styles
// (mirrors the previous webpack style-loader behavior).
function injectCss() {
	return {
		name: 'inject-css',
		transform(code, id) {
			if (!id.endsWith('.css')) return null;
			const css = JSON.stringify(code);
			return {
				code:
					`const css = ${css};\n` +
					`if (typeof document !== 'undefined') {\n` +
					`  const style = document.createElement('style');\n` +
					`  style.setAttribute('data-react-leaflet-measure', '');\n` +
					`  style.textContent = css;\n` +
					`  document.head.appendChild(style);\n` +
					`}\n` +
					`export default css;\n`,
				map: { mappings: '' },
			};
		},
	};
}

const esbuildPlugin = esbuild({
	include: /\.[jt]sx?$/,
	exclude: /node_modules/,
	sourceMap: true,
	minify: false,
	jsx: 'transform',
	jsxFactory: 'React.createElement',
	jsxFragment: 'React.Fragment',
	target: 'es2018',
});

export default [
	{
		input,
		external,
		plugins: [injectCss(), esbuildPlugin],
		output: [
			{
				file: 'dist/index.js',
				format: 'es',
				sourcemap: true,
				banner,
			},
			{
				file: 'dist/index.cjs',
				format: 'cjs',
				sourcemap: true,
				banner,
				exports: 'default',
			},
		],
	},
	{
		input,
		external,
		plugins: [injectCss(), esbuildPlugin],
		output: [
			{
				file: 'dist/react-leaflet-measure.js',
				format: 'umd',
				name: 'ReactLeafletMeasure',
				globals,
				sourcemap: true,
				banner,
				exports: 'default',
			},
			{
				file: 'dist/react-leaflet-measure.min.js',
				format: 'umd',
				name: 'ReactLeafletMeasure',
				globals,
				sourcemap: true,
				banner,
				exports: 'default',
				plugins: [terser()],
			},
		],
	},
];
