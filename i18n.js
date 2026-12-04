/* Minimal i18n: auto-detects the visitor's language, remembers manual choices. */

const SUPPORTED_LANGS = ['en', 'es'];
const DEFAULT_LANG = 'en';
const STORAGE_KEY = 'preferred-lang';

const translations = {
	en: {
		'nav.blog': 'Blogs',
		'nav.home': 'Home',

		'hero.greeting': 'Hello!',
		'hero.h1context': 'Sara San Martín, Gameplay and Tools Programmer',
		'hero.intro': 'I\'m <i>Sara San Martín</i>, a <span class="highlight">gameplay</span> and <span class="highlight">tools programmer</span>.',
		'hero.specialty': 'I build games and the tools behind them, in Unity/C# and C++, with 6 years of experience in Unity. I\'m credited as a graphics programmer on <i>The Eightfold Path</i> (PC and consoles), and I\'m now making <i>Spline It</i>, a rhythm game with its own level editor and online level sharing.',

		'category.projects': 'PROJECTS',
		'category.games': 'GAMES',
		'category.talks': 'TALKS',
		'talk.one': 'Introduction to Shaders',
		'talk.two': 'Data-Oriented Programming',
		'talk.three': 'Social Skills',
		'talk.four': 'Audio synchronization',
		'talk.five': 'Game engines',

		'project.splineit': 'Spline It',
		'project.splineit.sub': 'My rhythm game in Unity/C#, with online levels',
		'project.splineiteditor': 'Spline It: Chart Editor',
		'project.splineiteditor.sub': 'The level editor that ships with the game',
		'project.watercolor': 'Watercolor Processor',
		'project.watercolor.sub': 'Watercolor-style image filter',
		'project.kuwahara': 'Kuwahara Filter',
		'project.kuwahara.sub': 'Painterly post-process filter',
		'project.engine': 'Custom Game Engine',
		'project.engine.sub': 'C++ and OpenGL: scene view, render graph, material inspector',
		'project.assets': 'Co-Authored Assets',
		'project.assets.sub': 'Dithering shaders for a Unity Asset Store pack',
		'project.eightfold': 'The Eightfold Path',
		'project.eightfold.sub': 'Credited as graphics programmer (PC and consoles)',
		'project.animation': 'SimpleMotions',
		'project.animation.sub': 'Complete animation software, built in Unity/C#',
		'project.shaders': 'Minecraft Shaders with GLSL',
		'project.shaders.sub': 'Real-time lighting and shadows',
		'project.vulkan': 'C++ 3D Vulkan Renderer',
		'project.vulkan.sub': 'Renderer on top of my own ECS',
		'project.blogfur': 'Blog: Rendering Fur in games',
		'project.blogfur.sub': 'Shell texturing, step by step',
		'project.ecs': 'C++ ECS API',
		'project.ecs.sub': 'Entity Component System library, data-oriented design',
		'project.pong': '<i>Pong</i> made in C and OpenGL',
		'project.pong.sub': 'No engine: game loop, input and rendering by hand',

		'game.whatwouldyoudo': 'What would you do?',
		'game.whatwouldyoudo.sub': 'Short narrative choice game, Godot',
		'game.onemoresong': 'Just One More Song',
		'game.onemoresong.sub': 'Short film-like game',
		'game.platformer': 'Short platformer experience',
		'game.platformer.sub': 'Short 2D platformer',

		'category.contact': 'CONTACT ME',
		'contact.intro': 'Hiring for gameplay or tools programming, or have a project in mind? Write me.',
		'contact.name': 'Your name',
		'contact.nameplaceholder': 'Ada Lovelace',
		'contact.email': 'Your email',
		'contact.emailplaceholder': 'ada@example.com',
		'contact.subject': 'Subject',
		'contact.subjectplaceholder': 'Job opportunity',
		'contact.message': 'Message',
		'contact.messageplaceholder': 'Tell me what you have in mind...',
		'contact.send': 'Send message',
		'contact.direct': 'Or email me directly',

		'footer.madeby': 'Made with ♥ by Sara San Martín, 2026',

		'blog.title': 'Blogs',
		'blog.description': 'Technical articles about engine and game development, graphics programming and other things I find interesting.',
		'blog.readpost': 'Click to read',
		'blog.tag.rendering': 'Rendering',
		'blog.shell.excerpt': 'A step-by-step breakdown of the technique behind fur and grass in games, built from scratch in Unity.',
		'blog.shell.date': 'July 12, 2024',

		'post.shell.title': 'Shell Texturing',
		'post.shell.readingtime': '8 min read',
		'post.sourcecode': 'Source Code: ',
		'post.backtoblog': 'Back to blog',

		'meta.description': 'Sara San Martín is a gameplay and tools programmer (Unity/C#, C++) in Santiago, Chile, making the rhythm game Spline It. Explore her games, tools, engine work and talks.',
		'meta.ogdescription': 'Gameplay and tools programmer in Unity/C# and C++. Games, tools, engine work and talks, including the rhythm game Spline It.',
		'meta.blogdescription': 'Technical articles by Sara San Martín about engine and game development, graphics programming and shaders.',
		'meta.postdescription': 'A step-by-step breakdown of the Shell Texturing technique for rendering fur and grass in games, implemented in Unity with GLSL shaders.',

		'lang.toggle': 'ES',
		'lang.togglelabel': 'Ver esta página en español',
	},
	es: {
		'nav.blog': 'Blogs',
		'nav.home': 'Inicio',

		'hero.greeting': '¡Hola!',
		'hero.h1context': 'Sara San Martín, programadora de gameplay y herramientas',
		'hero.intro': 'Soy <i>Sara San Martín</i>, <span class="highlight">programadora de gameplay</span> y <span class="highlight">herramientas</span>.',
		'hero.specialty': 'Hago juegos y las herramientas para crearlos, en Unity/C# y C++, con 6 años de experiencia en Unity. Estoy acreditada como programadora gráfica en <i>The Eightfold Path</i> (PC y consolas), y ahora estoy haciendo <i>Spline It</i>, un juego de ritmo con su propio editor de niveles y niveles online.',

		'category.projects': 'PROYECTOS',
		'category.games': 'JUEGOS',
		'category.talks': 'CHARLAS',
		'talk.one': 'Intro a los Shaders',
		'talk.two': 'Programación Orientada a Datos',
		'talk.three': 'Habilidades Sociales',
		'talk.four': 'Sincronización de audio',
		'talk.five': 'Motores de videojuegos',

		'project.splineit': 'Spline It',
		'project.splineit.sub': 'Mi juego de ritmo en Unity/C#, con niveles online',
		'project.splineiteditor': 'Spline It: editor de charts',
		'project.splineiteditor.sub': 'El editor de niveles que trae el juego',
		'project.watercolor': 'Procesador acuarela',
		'project.watercolor.sub': 'Filtro de imagen estilo acuarela',
		'project.kuwahara': 'Filtro de Kuwahara',
		'project.kuwahara.sub': 'Filtro de post-proceso pictórico',
		'project.engine': 'Motor propio',
		'project.engine.sub': 'C++ y OpenGL: vista de escena, render graph, inspector de materiales',
		'project.assets': 'Assets co-creados',
		'project.assets.sub': 'Shaders de dithering para un pack del Asset Store de Unity',
		'project.eightfold': 'The Eightfold Path',
		'project.eightfold.sub': 'Acreditada como programadora gráfica (PC y consolas)',
		'project.animation': 'SimpleMotions',
		'project.animation.sub': 'Software de animación completo, hecho en Unity/C#',
		'project.shaders': 'Shaders de Minecraft con GLSL',
		'project.shaders.sub': 'Iluminación y sombras en tiempo real',
		'project.vulkan': 'Renderizador 3D en C++ con Vulkan',
		'project.vulkan.sub': 'Renderizador sobre mi propio ECS',
		'project.blogfur': 'Blog: Renderizado de pelaje en videojuegos',
		'project.blogfur.sub': 'Shell texturing, paso a paso',
		'project.ecs': 'API de ECS en C++',
		'project.ecs.sub': 'Librería Entity Component System, diseño orientado a datos',
		'project.pong': '<i>Pong</i> hecho en C y OpenGL',
		'project.pong.sub': 'Sin motor: game loop, input y render a mano',

		'game.whatwouldyoudo': '¿Qué harías tú?',
		'game.whatwouldyoudo.sub': 'Juego narrativo corto de decisiones, Godot',
		'game.onemoresong': 'Just One More Song',
		'game.onemoresong.sub': 'Juego corto tipo cortometraje',
		'game.platformer': 'Plataformas 2D',
		'game.platformer.sub': 'Plataformas 2D corto',

		'category.contact': 'CONTÁCTAME',
		'contact.intro': '¿Buscas a alguien para programación de gameplay o herramientas, o tienes un proyecto en mente? Escríbeme.',
		'contact.name': 'Tu nombre',
		'contact.nameplaceholder': 'Ada Lovelace',
		'contact.email': 'Tu correo',
		'contact.emailplaceholder': 'ada@ejemplo.com',
		'contact.subject': 'Asunto',
		'contact.subjectplaceholder': 'Oportunidad laboral',
		'contact.message': 'Mensaje',
		'contact.messageplaceholder': 'Cuéntame qué tienes en mente...',
		'contact.send': 'Enviar mensaje',
		'contact.direct': 'O escríbeme directamente',

		'footer.madeby': 'Hecho con ♥ por Sara San Martín, 2026',

		'blog.title': 'Blogs',
		'blog.description': 'Artículos técnicos sobre desarrollo de motores y videojuegos, programación gráfica y otras cosas que me parecen interesantes.',
		'blog.readpost': 'Clic para leer',
		'blog.tag.rendering': 'Renderizado',
		'blog.shell.excerpt': 'Análisis paso a paso de la técnica detrás del pelaje y el césped en videojuegos, implementada desde cero en Unity.',
		'blog.shell.date': '12 de julio de 2024',

		'post.shell.title': 'Shell Texturing',
		'post.shell.readingtime': '8 min de lectura',
		'post.sourcecode': 'Código fuente: ',
		'post.backtoblog': 'Volver al blog',

		'meta.description': 'Sara San Martín es programadora de gameplay y herramientas (Unity/C#, C++) en Santiago de Chile, y está haciendo el juego de ritmo Spline It. Explora sus juegos, herramientas, motores y charlas.',
		'meta.ogdescription': 'Programadora de gameplay y herramientas en Unity/C# y C++. Juegos, herramientas, motores y charlas, incluido el juego de ritmo Spline It.',
		'meta.blogdescription': 'Artículos técnicos de Sara San Martín sobre desarrollo de motores y videojuegos, programación gráfica y shaders.',
		'meta.postdescription': 'Análisis paso a paso de la técnica de Shell Texturing para renderizar pelaje y césped en videojuegos, implementada en Unity con shaders GLSL.',

		'lang.toggle': 'EN',
		'lang.togglelabel': 'View this page in English',
	},
};

/* Pages with one URL per language (the landing: / and /es/) list them as
   <link rel="alternate" hreflang>. Their language is fixed by the URL, and the
   switch moves to the other URL. Pages without them (the blog) swap text in place. */
function languageUrls() {
	const urls = {};

	document.querySelectorAll('link[rel="alternate"][hreflang]').forEach((link) => {
		if (SUPPORTED_LANGS.includes(link.hreflang)) {
			urls[link.hreflang] = link.href;
		}
	});

	return urls;
}

/* Reads the stored choice first, then falls back to the browser's preferences. */
function detectLang() {
	let stored = null;

	try {
		stored = localStorage.getItem(STORAGE_KEY);
	} catch (error) {
		/* Private mode or blocked storage, detection still works. */
	}

	if (SUPPORTED_LANGS.includes(stored)) {
		return stored;
	}

	const preferences = navigator.languages || [navigator.language];

	for (const preference of preferences) {
		if (!preference) {
			continue;
		}

		const lang = preference.toLowerCase().split('-')[0];

		if (SUPPORTED_LANGS.includes(lang)) {
			return lang;
		}
	}

	return DEFAULT_LANG;
}

function translate(key, lang) {
	const dictionary = translations[lang] || translations[DEFAULT_LANG];

	return dictionary[key] !== undefined ? dictionary[key] : translations[DEFAULT_LANG][key];
}

function applyLang(lang) {
	document.documentElement.lang = lang;

	document.querySelectorAll('[data-i18n]').forEach((element) => {
		const text = translate(element.dataset.i18n, lang);

		if (text !== undefined) {
			element.innerHTML = text;
		}
	});

	/* Attributes such as alt, title, content and aria-label. */
	document.querySelectorAll('[data-i18n-attr]').forEach((element) => {
		element.dataset.i18nAttr.split(',').forEach((pair) => {
			const [attribute, key] = pair.split(':').map((part) => part.trim());
			const text = translate(key, lang);

			if (attribute && text !== undefined) {
				element.setAttribute(attribute, text);
			}
		});
	});

	document.dispatchEvent(new CustomEvent('langchange', { detail: { lang } }));
}

function setLang(lang) {
	if (!SUPPORTED_LANGS.includes(lang)) {
		return;
	}

	try {
		localStorage.setItem(STORAGE_KEY, lang);
	} catch (error) {
		/* Choice just won't persist between visits. */
	}

	applyLang(lang);
}

function currentLang() {
	return SUPPORTED_LANGS.includes(document.documentElement.lang)
		? document.documentElement.lang
		: DEFAULT_LANG;
}

const LANGUAGE_URLS = languageUrls();
const HAS_LANGUAGE_URLS = Object.keys(LANGUAGE_URLS).length > 0;

if (HAS_LANGUAGE_URLS) {
	/* The page already holds its language's text. Only the default (English)
	   page sends a visitor who prefers Spanish to /es/; /es/ never redirects,
	   so its URL always shows Spanish to people and to search engines. */
	const pageLang = currentLang();
	const wanted = detectLang();

	if (pageLang === DEFAULT_LANG && wanted !== pageLang && LANGUAGE_URLS[wanted]) {
		location.replace(LANGUAGE_URLS[wanted] + location.hash);
	}
} else {
	/* Set the language before first paint to avoid a flash of the wrong text. */
	applyLang(detectLang());
}

document.addEventListener('DOMContentLoaded', () => {
	if (!HAS_LANGUAGE_URLS) {
		applyLang(currentLang());
	}

	document.querySelectorAll('.lang-toggle').forEach((toggle) => {
		toggle.addEventListener('click', (event) => {
			event.preventDefault();
			const next = currentLang() === 'es' ? 'en' : 'es';

			if (HAS_LANGUAGE_URLS && LANGUAGE_URLS[next]) {
				try {
					localStorage.setItem(STORAGE_KEY, next);
				} catch (error) {
					/* The link still works, the choice just won't be remembered. */
				}
				location.href = LANGUAGE_URLS[next] + location.hash;
				return;
			}

			setLang(next);
		});
	});
});
