import { Routes, Route, Navigate } from 'react-router-dom';
import FormPage from '../pages/Customer/VisitPage/FormPage';
import FormLayout from '../Layouts/CustomerLayout/FormLayout';
import FormImagenPage from '../pages/Admin/FlyerPage/FormImagenPage';

export default function AppRoutes (){

  return (
    <Routes>
      <Route path="/" element={<FormLayout />}>
        <Route index element={<FormPage />} /> 
        <Route path="cargaimagen" element={<FormImagenPage />} />
      </Route>

      {/* Redirección */}
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
};
