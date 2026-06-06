import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { client, urlFor } from "../sanity/client";
import { PortableText } from "@portabletext/react";

const PostDetails = () => {
  const { slug } = useParams(); 
  const [post, setPost] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    const fetchPost = async () => {
      const query = `*[_type == "post" && slug.current == $slug][0]`;
      const fetchedPost = await client.fetch(query, { slug });
      setPost(fetchedPost);
    };

    fetchPost();
  }, [slug]);

  if (!post) {
    return (
      <div className="pt-40 text-center min-h-screen">
        <span className="text-xl text-purple-600 font-medium">A carregar a documentação...</span>
      </div>
    );
  }

  return (
    // Alterado: Fundo padrão, texto base cinza muito escuro
    <div className="pt-32 pb-20 px-5 max-w-3xl mx-auto min-h-screen text-gray-900">
      
      {/* BOTÃO DE VOLTAR */}
      <Link 
        to="/" 
        className="inline-flex items-center text-purple-600 hover:text-purple-800 font-bold mb-10 transition-colors"
      >
        <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path>
        </svg>
        Voltar para a página inicial
      </Link>

      {/* Título do Artigo */}
      {/* Alterado: text-gray-900 para contraste forte no fundo branco */}
      <h1 className="text-3xl md:text-5xl font-extrabold mb-6 text-gray-900 leading-tight">
        {post.title}
      </h1>

      {/* Data de Publicação */}
      {/* Alterado: text-gray-500 */}
      <p className="text-gray-500 font-medium mb-8">
        Publicado em: {new Date(post._createdAt).toLocaleDateString("pt-BR")}
      </p>

      {/* Imagem de Capa */}
      {post.mainImage && (
        <img
          src={urlFor(post.mainImage).width(800).height(450).url()}
          alt={post.title}
          className="w-full h-auto rounded-xl shadow-md mb-10 object-cover"
        />
      )}

      {/* Corpo do Texto Renderizado */}
      {/* Alterado: Removido o "prose-invert" e forçado o texto do corpo para text-gray-700 */}
      <div className="prose prose-lg prose-purple max-w-none text-gray-700 leading-relaxed">
        {post.body ? (
          <PortableText value={post.body} />
        ) : (
          <p>Este artigo ainda não possui conteúdo no corpo do texto.</p>
        )}
      </div>
    </div>
  );
};

export default PostDetails;