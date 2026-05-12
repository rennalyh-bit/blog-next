import Link from "next/link";
import { getArtigos } from "@/lib/artigos";

export const dynamic = "force-static";

export default async function Home() {
  const artigos = await getArtigos();

  return (
    <main className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-4xl font-bold text-center mb-10">
        Blog Next.js
      </h1>

      <div className="grid gap-6 max-w-4xl mx-auto">
        {artigos.map((artigo) => (
          <div
            key={artigo.id}
            className="bg-white p-6 rounded-xl shadow"
          >
            <h2 className="text-2xl font-bold mb-2">
              {artigo.titulo}
            </h2>

            <p className="text-gray-600 mb-2">
              Autor: {artigo.autor}
            </p>

            <p className="text-gray-500 mb-4">
              Publicado em: {artigo.data}
            </p>

            <p className="mb-4">
              {artigo.descricao}
            </p>

            <Link
              href={`/artigos/${artigo.slug}`}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg"
            >
              Ler artigo
            </Link>
          </div>
        ))}
      </div>
    </main>
  );
}