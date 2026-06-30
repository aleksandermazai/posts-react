import React, { useContext } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { privateRoutes, publicRoutes } from '../rourer/routes'; // Оставил вашу папку rourer
import { AuthContext } from './context';
import Loader from './UI/loader/Loader';

const AppRouter = () => {

  const {isAuth, isLoading} = useContext(AuthContext);

  if (isLoading) {
    return <Loader />
  }

  return (
    <Routes>
      {/* Убрали лишние фигурные скобки вокруг map */}
      {isAuth
        ? privateRoutes.map(route => (
            <Route 
              key={route.path}
              path={route.path}
              element={route.element}
            />
          ))
        : publicRoutes.map(route => (
            <Route 
              key={route.path}
              path={route.path}
              element={route.element}
            />
          ))
      }
      
      {/* Автоматический редирект, если маршрут не найден */}
      {/* Для неавторизованного пользователя здесь лучше сделать редирект на /login */}
      <Route path="*" element={<Navigate to={isAuth ? "/posts" : "/login"} replace />} />
    </Routes>
  );
};

export default AppRouter;
