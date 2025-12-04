#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const sass = require('sass');

const SRC_DIR = path.join(__dirname, 'src');
const DIST_DIR = path.join(__dirname, 'dist');
const JS_SRC = path.join(SRC_DIR, 'media-capture.js');
const SCSS_SRC = path.join(SRC_DIR, 'media-capture.scss');
const JS_DIST = path.join(DIST_DIR, 'media-capture.js');
const JS_MIN_DIST = path.join(DIST_DIR, 'media-capture.min.js');
const CSS_DIST = path.join(DIST_DIR, 'media-capture.css');
const CSS_MIN_DIST = path.join(DIST_DIR, 'media-capture.min.css');

// Ensure dist directory exists
if (!fs.existsSync(DIST_DIR)) {
	fs.mkdirSync(DIST_DIR, { recursive: true });
}

/**
 * Build JavaScript file (simple copy)
 */
function build_js() {
	try {
		const js_content = fs.readFileSync(JS_SRC, 'utf8');
		fs.writeFileSync(JS_DIST, js_content);
		console.log(`✓ Built ${JS_DIST}`);
		
		// Create minified version
		const minified = js_content
			.replace(/\/\*[\s\S]*?\*\//g, '') // Remove block comments
			.replace(/\/\/.*/g, '') // Remove line comments
			.replace(/\s+/g, ' ') // Collapse whitespace
			.replace(/\s*([{}();,:])\s*/g, '$1') // Remove spaces around punctuation
			.trim();
		
		fs.writeFileSync(JS_MIN_DIST, minified);
		console.log(`✓ Built ${JS_MIN_DIST}`);
		return true;
	} catch (error) {
		console.error(`✗ Error building JS: ${error.message}`);
		return false;
	}
}

/**
 * Build CSS file from SCSS
 */
function build_css() {
	try {
		const result = sass.compile(SCSS_SRC, {
			style: 'expanded',
			sourceMap: false
		});
		
		const css_content = result.css;
		fs.writeFileSync(CSS_DIST, css_content);
		console.log(`✓ Built ${CSS_DIST}`);
		
		// Create minified version
		const minified = css_content
			.replace(/\/\*[\s\S]*?\*\//g, '') // Remove comments
			.replace(/\s+/g, ' ') // Collapse whitespace
			.replace(/\s*([{}:;,])\s*/g, '$1') // Remove spaces around punctuation
			.replace(/;\s*}/g, '}') // Remove trailing semicolons before closing braces
			.trim();
		
		fs.writeFileSync(CSS_MIN_DIST, minified);
		console.log(`✓ Built ${CSS_MIN_DIST}`);
		return true;
	} catch (error) {
		console.error(`✗ Error building CSS: ${error.message}`);
		return false;
	}
}

/**
 * Run full build
 */
function build_all() {
	console.log('Building...');
	const js_ok = build_js();
	const css_ok = build_css();
	
	if (js_ok && css_ok) {
		console.log('✓ Build complete\n');
	} else {
		console.log('✗ Build failed\n');
	}
}

/**
 * Watch for changes
 */
function watch_files() {
	console.log('Watching for changes...\n');
	
	fs.watch(JS_SRC, (event, filename) => {
		if (event === 'change') {
			console.log(`\n${filename} changed`);
			build_js();
		}
	});
	
	fs.watch(SCSS_SRC, (event, filename) => {
		if (event === 'change') {
			console.log(`\n${filename} changed`);
			build_css();
		}
	});
}

// Parse command line arguments
const args = process.argv.slice(2);
const watch_mode = args.includes('--watch') || args.includes('-w');

// Run initial build
build_all();

// Start watching if requested
if (watch_mode) {
	watch_files();
}