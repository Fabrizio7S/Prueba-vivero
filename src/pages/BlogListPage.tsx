import { useMemo } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowRightIcon, CartIcon, DropIcon, LeafIcon, WhatsAppIcon } from "../components/ui/icons";
import { whatsappUrl } from "../config/vivero";
import { blogCategories, blogPosts, findBlogCategory, type BlogPost } from "../data/blog";
import { usePageSeo } from "../hooks/usePageSeo";
import { analytics } from "../lib/analytics";
import { blogCategorySeo, blogListSeo, notFoundSeo } from "../lib/seo";
import NotFoundPage from "./NotFoundPage";

function PostCard({ post }: { post: BlogPost }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-3xl border border-green-900/10 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <Link to={post.path} className="relative aspect-[16/10] overflow-hidden bg-estudio">
        <img
          src={post.coverImage}
          alt={post.coverAlt}
          width={1200}
          height={750}
          loading="lazy"
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        <span className="absolute left-4 top-4 rounded-full bg-white/92 px-3 py-1 text-xs font-semibold text-bosque shadow-xs backdrop-blur-xs">
          {post.category}
        </span>
      </Link>

      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <p className="text-xs font-medium text-gray-500">
          {post.publishedLabel} · {post.readTime}
        </p>

        <h3 className="font-display mt-2 text-2xl font-medium leading-snug text-bosque">
          <Link
            to={post.path}
            className="transition-colors hover:text-hoja focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-green-800"
          >
            {post.title}
          </Link>
        </h3>

        <p className="mt-3 line-clamp-2 flex-1 text-[15px] leading-7 text-gray-600">{post.excerpt}</p>

        <div className="mt-6 flex items-center justify-between gap-4 border-t border-green-900/10 pt-4">
          <Link
            to={post.path}
            className="inline-flex min-h-11 items-center gap-3 text-sm font-semibold text-bosque transition hover:text-hoja"
          >
            Leer guía
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-bosque text-crema transition duration-300 group-hover:translate-x-1 group-hover:bg-hoja">
              <ArrowRightIcon className="h-4 w-4" />
            </span>
          </Link>
          <span className="text-xs font-medium text-hoja">
            {post.productSlugs.length} plantas recomendadas
          </span>
        </div>
      </div>
    </article>
  );
}

// Ícono propio de cada categoría, en el verde de la marca.
const TAB_STYLES: Record<string, { Icon: typeof LeafIcon; color: string }> = {
  "/blog": { Icon: LeafIcon, color: "bg-[#e8ece2] text-bosque" },
  "/blog/categoria/cuidados-de-plantas": { Icon: DropIcon, color: "bg-[#e8ece2] text-bosque" },
  "/blog/categoria/guias-de-compra": { Icon: CartIcon, color: "bg-[#e8ece2] text-bosque" },
};

// Índice del blog: /blog (todo, agrupado) y /blog/categoria/<slug> (una categoría).
function BlogListPage() {
  const { categoria } = useParams<{ categoria: string }>();
  const current = findBlogCategory(categoria);
  const notFound = categoria !== undefined && !current;

  const seo = useMemo(
    () => (current ? blogCategorySeo(current) : notFound ? notFoundSeo() : blogListSeo()),
    [current, notFound],
  );
  usePageSeo(seo);

  if (notFound) return <NotFoundPage />;

  const groups = current ? [current] : blogCategories;
  const tabs = [{ name: "Todos", path: "/blog" }, ...blogCategories];

  return (
    <div className="px-4 py-10 sm:px-6 sm:py-14">
      <div className="mx-auto max-w-6xl space-y-12">
        <div>
          <nav aria-label="Migas de pan" className="text-sm text-gray-600">
            <Link
              to="/"
              className="font-medium text-bosque underline-offset-4 transition-colors hover:text-hoja hover:underline"
            >
              Inicio
            </Link>
            <span className="mx-2 text-gray-400" aria-hidden="true">
              /
            </span>
            {current ? (
              <>
                <Link
                  to="/blog"
                  className="font-medium text-bosque underline-offset-4 transition-colors hover:text-hoja hover:underline"
                >
                  Blog de cuidados
                </Link>
                <span className="mx-2 text-gray-400" aria-hidden="true">
                  /
                </span>
                <span>{current.name}</span>
              </>
            ) : (
              <span>Blog de cuidados</span>
            )}
          </nav>

          <h1 className="font-display mt-4 text-2xl font-medium tracking-tight text-bosque sm:text-3xl">
            {current ? current.name : "Blog de cuidados de plantas"}
          </h1>
        </div>

        {/* Categorías como círculos tipo historias */}
        <nav aria-label="Categorías del blog" className="!mt-5 flex justify-center gap-5 sm:justify-start sm:gap-8">
          {tabs.map((tab) => {
            const active = tab.path === (current?.path ?? "/blog");
            const { Icon, color } = TAB_STYLES[tab.path];
            return (
              <Link
                key={tab.path}
                to={tab.path}
                aria-current={active ? "page" : undefined}
                className="group/tab flex w-24 flex-col items-center gap-2 text-center sm:w-28"
              >
                <span
                  className={`h-20 w-20 rounded-full border-[3px] p-1 transition duration-300 group-hover/tab:-translate-y-1 group-hover/tab:border-hoja sm:h-24 sm:w-24 ${
                    active ? "border-hoja" : "border-green-900/15"
                  }`}
                >
                  <span className={`flex h-full w-full items-center justify-center rounded-full ${active ? "bg-bosque text-crema" : color}`}>
                    <Icon className="h-8 w-8 transition duration-300 group-hover/tab:scale-125 sm:h-10 sm:w-10" />
                  </span>
                </span>
                <span
                  className={`text-xs leading-tight sm:text-sm ${
                    active ? "font-bold text-bosque" : "font-medium text-gray-600"
                  }`}
                >
                  {tab.name}
                </span>
              </Link>
            );
          })}
        </nav>

        {groups.map((group) => (
          <section key={group.slug} aria-label={group.name}>
            <h2
              className={
                current ? "sr-only" : "font-display mb-5 text-2xl font-medium text-bosque sm:text-3xl"
              }
            >
              {group.name}
            </h2>
            <div className="grid gap-6 md:grid-cols-2">
              {blogPosts
                .filter((post) => post.category === group.name)
                .map((post) => (
                  <PostCard key={post.slug} post={post} />
                ))}
            </div>
          </section>
        ))}

        <section className="flex flex-col items-start justify-between gap-4 rounded-3xl border border-green-900/10 bg-lino p-6 sm:flex-row sm:items-center sm:p-8">
          <div>
            <h2 className="font-display text-2xl font-medium text-bosque">
              ¿Tienes una duda puntual sobre tus plantas?
            </h2>
            <p className="mt-1.5 text-[15px] text-gray-600">
              Escríbenos por WhatsApp o pregúntale ahora mismo a nuestro asistente Nativa Assistant.
            </p>
          </div>
          <a
            href={whatsappUrl("Hola, Vivero Nativa. Estuve leyendo el blog de cuidados y quisiera hacer una consulta.")}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => analytics.whatsappClick("blog_list_cta")}
            className="inline-flex min-h-12 shrink-0 items-center gap-2.5 rounded-full bg-bosque px-6 font-semibold text-crema transition hover:-translate-y-0.5 hover:bg-hoja"
          >
            <WhatsAppIcon className="h-5 w-5" />
            Consultar por WhatsApp
          </a>
        </section>
      </div>
    </div>
  );
}

export default BlogListPage;
