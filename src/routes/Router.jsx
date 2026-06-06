import { lazy, Suspense } from "react";
import { createHashRouter } from "react-router-dom"; 
import Loading from "../components/common/loading/Loading";

const Home = lazy(() => import("../pages/Home"));
const Main = lazy(() => import("../layouts/Main"));
// Importação da nova página
const PostDetails = lazy(() => import("../pages/PostDetails")); 
const Success = lazy(() => import("../pages/Success")); // 1. Importação

export const router = createHashRouter([
  {
    path: "/",
    element: (
      <Suspense fallback={<Loading />}>
        <Main />
      </Suspense>
    ),
    children: [
      {
        path: "/",
        element: <Home />,
      },
      // Nova Rota de Artigos
      {
        path: "/posts/:slug",
        element: <PostDetails />,
      },
      {
        path: "/success",
        element: <Success />,
      }


    ],
  },
]);