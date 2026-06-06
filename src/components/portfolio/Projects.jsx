import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

const Projects = ({ data }) => {
  return (
    // Adicionado 'group', 'flex flex-col' e 'h-full' para alinhar todos os cartões perfeitamente
    <div className="group flex flex-col h-full rounded-xl overflow-hidden bg-white border border-gray-200 hover:border-purple-300 hover:shadow-xl transition-all duration-300">
      
      {/* 1. Imagem com efeito de Zoom suave */}
      <div className="relative h-52 w-full overflow-hidden border-b border-gray-100">
        <img 
          src={data?.image} 
          alt={`${data?.title} cover`} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      {/* 2. Corpo do Cartão */}
      <div className="p-6 flex flex-col flex-1">
        
        {/* Categoria */}
        <p className="text-[11px] font-bold text-purple-600 mb-3 uppercase tracking-widest">
          {data?.category}
        </p>
        
        {/* Título */}
        <h3 className="text-[18px] font-bold text-gray-900 leading-snug mb-3">
          {data?.title}
        </h3>
        
        {/* Descrição: flex-1 empurra o botão para o fundo do cartão */}
        <p className="text-[14px] text-gray-500 line-clamp-3 mb-6 flex-1 leading-relaxed">
          {data?.description}
        </p>
        
        {/* Botão de Link Animado */}
        <a
          href={data?.link}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-auto flex items-center text-purple-600 font-semibold text-[13px] uppercase tracking-wide group-hover:text-purple-800 transition-colors"
        >
          Ver Repositório
          <span className="ml-2 transform transition-transform group-hover:translate-x-1">
            <FontAwesomeIcon icon={faArrowRight} size="sm" />
          </span>
        </a>
      </div>
      
    </div>
  );
};

export default Projects;