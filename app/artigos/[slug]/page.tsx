import { getArtigoPorSlug, getArtigos } from "@/lib/artigos";
import { notFound } from "next/navigation";

type Props = {
  params: Promise<{
    slug: string;
  }>;
};

export async function generateStaticParams() {
  const artigos = await getArtigos();

  return artigos.map((artigo) => ({
    slug: artigo.slug,
  }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;

  const artigo = await getArtigoPorSlug(slug);

  return {
    title: artigo?.titulo,
    description: artigo?.descricao,
  };
}

export const dynamic = "force-static";

export default async function ArtigoPage({ params }: Props) {
  const { slug } = await params;

  const artigo = await getArtigoPorSlug(slug);

  if (!artigo) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-3xl mx-auto bg-white p-8 rounded-xl shadow">
        <h1 className="text-4xl font-bold mb-4">
          {artigo.titulo}
        </h1>

        <p className="text-gray-600 mb-2">
          Autor: {artigo.autor}
        </p>

        <p className="text-gray-500 mb-6">
          Publicado em: {artigo.data}
        </p>

        <p className="text-lg leading-8">
          {artigo.conteudo}
        </p>
      </div>
    </main>
  );
}