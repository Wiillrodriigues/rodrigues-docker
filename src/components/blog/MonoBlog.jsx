import { urlFor } from "../../sanity/client";
import { Link } from "react-router-dom";

const MonoBlog = ({ data }) => {
  // Função para extrair automaticamente um resumo (description) do corpo do post do Sanity
  const getExcerpt = (body) => {
    if (!body || !Array.isArray(body)) return "Acesse o artigo completo para ler a documentação técnica e ver os detalhes da implementação.";
    const textBlock = body.find(block => block._type === 'block' && block.children);
    if (textBlock) {
      return textBlock.children.map(child => child.text).join('');
    }
    return "Acesse o artigo completo para ler a documentação técnica e ver os detalhes da implementação.";
  };

  return (
    <div className="group overflow-hidden rounded-xl border border-gray-200 hover:shadow-xl hover:border-purple-300 bg-white transition-all duration-300 flex flex-col h-full relative">
      <Link to={data?.slug?.current ? `/posts/${data.slug.current}` : "#"} className="flex flex-col h-full w-full">
        
        {/* 1. IMAGEM (Idêntica à estrutura dos seus projetos) */}
        <div className="relative overflow-hidden h-52 w-full border-b border-gray-100">
          {data?.mainImage ? (
            <img
              src={urlFor(data.mainImage).width(600).height(400).url()}
              alt={data?.title}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="w-full h-full bg-gray-50 flex items-center justify-center">
              <span className="text-gray-400 text-sm">Sem imagem de capa</span>
            </div>
          )}
        </div>

        {/* CONTEÚDO DO CARTÃO */}
        <div className="p-6 flex flex-col flex-1">
          
          {/* 2. CATEGORIA / DATA (Em destaque, texto pequeno e espaçado) */}
          <p className="text-[11px] font-bold text-purple-600 mb-3 uppercase tracking-widest">
            {data?._createdAt ? new Date(data._createdAt).toLocaleDateString("pt-BR") : "Artigo"} • DOCS
          </p>
          
          {/* 3. TÍTULO */}
          <h3 className="text-[18px] font-bold text-gray-900 leading-snug mb-3 line-clamp-2">
            {data?.title}
          </h3>

          {/* 4. DESCRIÇÃO (Puxada dinamicamente do Sanity com limite de 3 linhas) */}
          <p className="text-[14px] text-gray-500 line-clamp-3 mb-6 flex-1 leading-relaxed">
            {getExcerpt(data?.body)}
          </p>

          {/* 5. LINK / BOTÃO DE ACESSO */}
          <div className="mt-auto flex items-center text-purple-600 font-semibold text-[13px] uppercase tracking-wide group-hover:text-purple-800 transition-colors">
            Ler Publicação
            <svg className="w-4 h-4 ml-2 transform transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
            </svg>
          </div>

        </div>
      </Link>
    </div>
  );
};

export default MonoBlog;