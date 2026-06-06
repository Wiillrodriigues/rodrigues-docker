import { Link } from "react-router-dom";

const Success = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center">
      <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 max-w-md w-full">
        {/* Ícone de Sucesso */}
        <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path>
          </svg>
        </div>

        <h2 className="text-2xl font-bold text-gray-900 mb-3">Mensagem Enviada!</h2>
        <p className="text-gray-600 mb-8">
          Agradeço o seu contacto. Recebi a sua mensagem e entrarei em contacto o mais brevemente possível.
        </p>

        <Link 
          to="/" 
          className="block w-full py-3 bg-purple-600 text-white font-semibold rounded-lg hover:bg-purple-700 transition-colors"
        >
          Voltar ao Portfólio
        </Link>
      </div>
    </div>
  );
};

export default Success;