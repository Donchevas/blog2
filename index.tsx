import React, { useState, useEffect } from 'react';
import { createRoot } from 'react-dom/client';

// --- DATA SOURCE (Simulating lib/getPosts.js) ---
// In a real Next.js app, this would be in `lib/posts.ts` or similar.
const postsData = [
    {
        title: 'Creando un Blog con Next.js y TailwindCSS',
        slug: 'creating-a-blog-with-nextjs-and-tailwindcss',
        excerpt: 'Una guía paso a paso para construir un blog moderno, rápido y estilizado. Aprende los fundamentos de Next.js y cómo TailwindCSS puede acelerar tu desarrollo.',
        content: `
            <p>Construir un blog es un excelente proyecto para aprender nuevas tecnologías. En esta guía, exploraremos cómo usar Next.js, un framework de React, para crear un sitio estático increíblemente rápido.</p>
            <h2>¿Por qué Next.js?</h2>
            <p>Next.js ofrece renderizado del lado del servidor (SSR) y generación de sitios estáticos (SSG) de forma nativa, lo que resulta en un rendimiento excepcional y un SEO óptimo. Su sistema de enrutamiento basado en archivos simplifica la creación de nuevas páginas.</p>
            <h2>Integrando TailwindCSS</h2>
            <p>TailwindCSS es un framework de CSS "utility-first" que nos permite construir diseños complejos directamente en nuestro HTML (o JSX). Esto evita escribir CSS personalizado y mantiene la consistencia visual. La configuración en Next.js es muy sencilla.</p>
        `,
        date: '2024-07-29',
        image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=1200&auto=format&fit=crop'
    },
    {
        title: 'Entendiendo los React Hooks',
        slug: 'understanding-react-hooks',
        excerpt: 'Una inmersión profunda en `useState`, `useEffect` y otros hooks esenciales de React para construir componentes funcionales y potentes.',
        content: `
            <p>Los Hooks de React revolucionaron la forma en que escribimos componentes. Nos permiten usar estado y otras características de React sin escribir una clase.</p>
            <h2>useState: Estado en componentes funcionales</h2>
            <p>El hook <code>useState</code> es el más básico y fundamental. Nos permite añadir estado a nuestros componentes funcionales. Por ejemplo: <code>const [count, setCount] = useState(0);</code>.</p>
            <h2>useEffect: Manejo de efectos secundarios</h2>
            <p>El hook <code>useEffect</code> nos permite realizar efectos secundarios en componentes funcionales. Estos efectos pueden ser la obtención de datos, suscripciones, o la manipulación manual del DOM. Se ejecuta después de cada renderizado, a menos que especifiquemos dependencias.</p>
        `,
        date: '2024-07-25',
        image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?q=80&w=1200&auto=format&fit=crop'
    },
    {
        title: 'El Futuro del Desarrollo Web: ¿JAMstack o SSR?',
        slug: 'future-of-web-dev-jamstack-vs-ssr',
        excerpt: 'Analizamos las arquitecturas JAMstack y de Renderizado en Servidor (SSR). ¿Cuál es la mejor opción para tu próximo proyecto? Ventajas y desventajas de cada una.',
        content: `
            <p>La elección de la arquitectura correcta es crucial para el éxito de un proyecto web. Dos de los enfoques más populares hoy en día son JAMstack (JavaScript, APIs, y Markup) y el tradicional Renderizado en Servidor (SSR).</p>
            <h2>JAMstack</h2>
            <p>Se enfoca en pre-renderizar las páginas en el momento del despliegue (build time). Esto resulta en sitios estáticos que se sirven desde una CDN, ofreciendo máxima velocidad, seguridad y escalabilidad.</p>
            <h2>SSR</h2>
            <p>Genera el HTML en el servidor para cada petición. Es ideal para sitios con contenido altamente dinámico y personalizado, donde el contenido cambia constantemente.</p>
        `,
        date: '2024-07-20',
        image: 'https://images.unsplash.com/photo-1542831371-29b0f74f9713?q=80&w=1200&auto=format&fit=crop'
    }
];

const getPosts = () => {
    return postsData.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
};

const getPostBySlug = (slug: string) => {
    return postsData.find(post => post.slug === slug);
};

// --- FIX: Define a type for the post object for better type safety.
interface Post {
    title: string;
    slug: string;
    excerpt: string;
    content: string;
    date: string;
    image: string;
}

// --- UI COMPONENTS ---

const Header = () => (
    <header className="bg-white dark:bg-gray-800 shadow-md sticky top-0 z-10">
        <div className="container mx-auto px-6 py-4">
            <a href="#" className="text-2xl font-bold text-gray-800 dark:text-white lg:text-3xl hover:text-gray-700 dark:hover:text-gray-300 transition-colors">
                Mi Blog Moderno
            </a>
        </div>
    </header>
);

const Footer = () => (
    <footer className="bg-white dark:bg-gray-800 mt-12 py-6 border-t dark:border-gray-700">
        <div className="container mx-auto px-6 text-center text-gray-600 dark:text-gray-400">
            <p>&copy; {new Date().getFullYear()} Mi Blog. Todos los derechos reservados.</p>
            <div className="flex justify-center space-x-4 mt-4">
                <a href="#" className="hover:text-blue-500 transition-colors">Twitter</a>
                <a href="#" className="hover:text-gray-500 transition-colors">GitHub</a>
                <a href="#" className="hover:text-blue-700 transition-colors">LinkedIn</a>
            </div>
        </div>
    </footer>
);

// --- FIX: Explicitly typing the `children` prop solves the error where TypeScript incorrectly infers that `children` is required but not provided.
const Layout = ({ children }: { children: React.ReactNode }) => (
    <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-grow container mx-auto px-6 py-8">
            {children}
        </main>
        <Footer />
    </div>
);

// --- FIX: Explicitly typing the `post` prop fixes the error where TypeScript complains about the `key` prop being passed.
const PostCard = ({ post }: { post: Post }) => (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden transform hover:-translate-y-1 transition-transform duration-300">
        <a href={`#/post/${post.slug}`}>
            <img className="w-full h-56 object-cover object-center" src={post.image} alt={post.title} />
        </a>
        <div className="p-6">
            <p className="text-sm text-gray-500 dark:text-gray-400">{new Date(post.date).toLocaleDateString('es-ES', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
            <h2 className="text-2xl font-bold mt-2">
                <a href={`#/post/${post.slug}`} className="hover:text-blue-500 dark:hover:text-blue-400 transition-colors">{post.title}</a>
            </h2>
            <p className="mt-4 text-gray-600 dark:text-gray-300">{post.excerpt}</p>
            <a href={`#/post/${post.slug}`} className="inline-block mt-6 text-blue-500 hover:text-blue-700 font-semibold">Leer más &rarr;</a>
        </div>
    </div>
);


const HomePage = () => {
    const allPosts = getPosts();
    return (
        <div>
            <h1 className="text-4xl font-bold text-center mb-12">Artículos Recientes</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {allPosts.map(post => <PostCard key={post.slug} post={post} />)}
            </div>
        </div>
    );
};

const PostPage = ({ slug }: { slug: string }) => {
    const post = getPostBySlug(slug);

    if (!post) {
        return (
            <div className="text-center py-12">
                <h1 className="text-4xl font-bold">404 - Post no encontrado</h1>
                <p className="mt-4 text-lg">Lo sentimos, no pudimos encontrar el artículo que buscas.</p>
                <a href="#" className="inline-block mt-6 text-blue-500 hover:text-blue-700 font-semibold text-lg">&larr; Volver al inicio</a>
            </div>
        );
    }

    return (
        <article>
            <header className="mb-8">
                 <h1 className="text-4xl md:text-5xl font-extrabold leading-tight mb-4 text-center">{post.title}</h1>
                 <p className="text-gray-500 dark:text-gray-400 text-center">{new Date(post.date).toLocaleDateString('es-ES', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
            </header>
            <img className="w-full h-64 md:h-96 object-cover rounded-lg shadow-lg mb-8" src={post.image} alt={post.title} />
            <div className="prose dark:prose-invert max-w-none" dangerouslySetInnerHTML={{ __html: post.content }} />
             <a href="#" className="inline-block mt-12 text-blue-500 hover:text-blue-700 font-semibold">&larr; Volver a todos los artículos</a>
        </article>
    );
};


// --- ROUTER & APP ---

const App = () => {
    const [route, setRoute] = useState(window.location.hash);

    useEffect(() => {
        const handleHashChange = () => {
            setRoute(window.location.hash);
            window.scrollTo(0, 0);
        };
        handleHashChange(); // Set initial route
        window.addEventListener('hashchange', handleHashChange);
        return () => window.removeEventListener('hashchange', handleHashChange);
    }, []);

    let page;
    if (route.startsWith('#/post/')) {
        const slug = route.substring('#/post/'.length);
        page = <PostPage slug={slug} />;
    } else {
        page = <HomePage />;
    }

    return <Layout>{page}</Layout>;
};

const container = document.getElementById('root');
const root = createRoot(container!);
root.render(<App />);
