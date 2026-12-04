/* Writes the landing page's text into the HTML, once per language:
 *   index.html     English (rewritten in place)
 *   es/index.html  Spanish
 * so search engines and link previews read real text in each language
 * instead of what i18n.js would swap in. Run it after changing index.html
 * or any landing string in i18n.js:
 *
 *   node build-pages.js
 *
 * Edit index.html, never es/index.html: that one is generated.
 */

'use strict';

const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = __dirname;
const SITE = 'https://sara01-s.github.io/portfolio/';

const PAGES = {
	en: {
		file: 'index.html',
		url: SITE,
		prefix: '',
		title: 'Sara San Martín | Gameplay &amp; Tools Programmer',
		locale: 'en_US',
		altLocale: 'es_ES',
	},
	es: {
		file: 'es/index.html',
		url: SITE + 'es/',
		prefix: '../',
		title: 'Sara San Martín | Programadora de gameplay y herramientas',
		locale: 'es_ES',
		altLocale: 'en_US',
	},
};

/* Only the `translations` object is needed; the rest of i18n.js touches the DOM. */
function loadTranslations() {
	const source = fs.readFileSync(path.join(ROOT, 'i18n.js'), 'utf8');
	const objectOnly = source.slice(0, source.indexOf('/* Pages with one URL per language'));
	const sandbox = {};
	vm.runInNewContext(objectOnly + '\nthis.translations = translations;', sandbox);
	return sandbox.translations;
}

function escapeAttribute(text) {
	return text.replace(/&(?![a-z]+;|#\d+;)/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
}

/* Finds the element whose opening tag holds `index`, and the end of its content. */
function elementAround(html, index) {
	const tagStart = html.lastIndexOf('<', index);
	const tagEnd = html.indexOf('>', index) + 1;
	const name = /^<([a-zA-Z0-9]+)/.exec(html.slice(tagStart))[1].toLowerCase();

	const pattern = new RegExp(`<(/?)${name}(?=[\\s>/])`, 'gi');
	pattern.lastIndex = tagEnd;
	let depth = 1;
	let match;

	while ((match = pattern.exec(html))) {
		depth += match[1] ? -1 : 1;

		if (depth === 0) {
			return { tagStart, tagEnd, contentEnd: match.index };
		}
	}

	throw new Error(`No closing </${name}> for the element at ${index}`);
}

function bakeText(html, dictionary) {
	const pattern = /data-i18n="([^"]+)"/g;
	let match;

	while ((match = pattern.exec(html))) {
		const text = dictionary[match[1]];

		if (text === undefined) {
			throw new Error(`Missing translation: ${match[1]}`);
		}

		const { tagEnd, contentEnd } = elementAround(html, match.index);
		html = html.slice(0, tagEnd) + text + html.slice(contentEnd);
		pattern.lastIndex = tagEnd + text.length;
	}

	return html;
}

function bakeAttributes(html, dictionary) {
	return html.replace(/<[a-zA-Z][^>]*data-i18n-attr="([^"]+)"[^>]*>/g, (tag, pairs) => {
		for (const pair of pairs.split(',')) {
			const [attribute, key] = pair.split(':').map((part) => part.trim());
			const text = dictionary[key];

			if (text === undefined) {
				throw new Error(`Missing translation: ${key}`);
			}

			const value = `${attribute}="${escapeAttribute(text.replace(/<[^>]+>/g, ''))}"`;
			const existing = new RegExp(`(\\s)${attribute}="[^"]*"`);

			tag = existing.test(tag)
				? tag.replace(existing, (all, space) => space + value)
				: tag.replace(/\s*(\/?)>$/, ` ${value}$1>`);
		}

		return tag;
	});
}

/* es/index.html sits one folder down, so its relative links need ../ */
function prefixRelativeUrls(html, prefix) {
	if (!prefix) {
		return html;
	}

	return html.replace(/(\s)(src|href|poster|srcset)="(?![a-z]+:|#|\/|\.\.\/)([^"]+)"/gi,
		(all, space, attribute, url) => `${space}${attribute}="${prefix}${url}"`);
}

function setHead(html, page) {
	const replace = (pattern, value) => {
		if (!pattern.test(html)) {
			throw new Error(`Not found in <head>: ${pattern}`);
		}
		html = html.replace(pattern, value);
	};

	replace(/<html lang="[^"]*">/, `<html lang="${page.lang}">`);
	replace(/<title>[^<]*<\/title>/, `<title>${page.title}</title>`);
	replace(/<meta property="og:title" content="[^"]*">/, `<meta property="og:title" content="${page.title}">`);
	replace(/<link rel="canonical" href="[^"]*">/, `<link rel="canonical" href="${page.url}">`);
	replace(/<meta property="og:url" content="[^"]*">/, `<meta property="og:url" content="${page.url}">`);
	replace(/<meta property="og:locale" content="[^"]*">/, `<meta property="og:locale" content="${page.locale}">`);
	replace(/<meta property="og:locale:alternate" content="[^"]*">/,
		`<meta property="og:locale:alternate" content="${page.altLocale}">`);

	return html;
}

function main() {
	const translations = loadTranslations();
	const source = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');

	for (const [lang, page] of Object.entries(PAGES)) {
		let html = source;
		html = bakeText(html, translations[lang]);
		html = bakeAttributes(html, translations[lang]);
		html = setHead(html, { ...page, lang });
		html = prefixRelativeUrls(html, page.prefix);

		if (lang !== 'en') {
			html = html.replace('<head>', '<head>\n\t<!-- Generated by build-pages.js from index.html. Do not edit. -->');
		}

		const out = path.join(ROOT, page.file);
		fs.mkdirSync(path.dirname(out), { recursive: true });
		fs.writeFileSync(out, html);
		console.log('wrote', page.file);
	}
}

main();
