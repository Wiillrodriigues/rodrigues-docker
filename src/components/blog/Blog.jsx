import { useState, useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import { client } from "../../sanity/client"; 
import MonoBlog from "./MonoBlog";

import "swiper/css";
import "swiper/css/pagination";
import "./blog.css";

// Adicionámos o breakpoint "0" para forçar o mobile a mostrar 1 cartão!
const custom_breakpoints = {
  0: { slidesPerView: 1, spaceBetween: 15 },
  640: { slidesPerView: 2, spaceBetween: 15 },
  768: { slidesPerView: 3, spaceBetween: 15 },
  1220: { slidesPerView: 4, spaceBetween: 24 },
};

const Blog = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const query = `*[_type == "post"] | order(_createdAt desc)`;
        const sanityPosts = await client.fetch(query);
        setPosts(sanityPosts);
      } catch (error) {
        console.error("Erro de ligação ao Sanity:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  return (
    <div className="content py-25 px-2 relative" id="blog">
      <div className="max-w-135 text-center mx-auto pb-17.5">
        <p className="section-title pb-6">Artigos & Publicações</p>
        <p className="text-xs xs:text-[16px] md:text-lg text-gray-400">
          Acompanhe os meus artigos recentes sobre o desenvolvimento do backend, automações DevOps, 
          infraestrutura de redes e segurança defensiva.
        </p>
      </div>
      
      {loading ? (
        <div className="text-center text-gray-400 py-10">A carregar artigos do servidor...</div>
      ) : posts.length === 0 ? (
        <div className="text-center text-purple-500 py-10 font-medium">Nenhum artigo encontrado.</div>
      ) : (
        <Swiper
          grabCursor={true}
          // As configurações base agora garantem que o mobile não falha
          slidesPerView={1} 
          spaceBetween={15}
          breakpoints={custom_breakpoints}
          pagination={{ clickable: true }}
          modules={[Pagination]}
          className="pb-12" // Espaço extra para as bolinhas de paginação não colarem no cartão
        >
          {posts.map((post) => (
            <SwiperSlide
              key={post._id}
              className="mb-10 !h-auto" // !h-auto força todos os cartões a esticarem por igual
              style={{ backgroundColor: "rgba(0,0,0,0)" }}
            >
              <MonoBlog data={post} />
            </SwiperSlide>
          ))}
        </Swiper>
      )}
    </div>
  );
};

export default Blog;