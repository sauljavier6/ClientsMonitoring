import { Routes,Route } from 'react-router-dom';
import { Login,Admin,PublicCampaigns,Register } from '../pages/CampaignPortal';
export default function AppRoutes(){return <Routes><Route path="/" element={<PublicCampaigns/>}/><Route path="/promociones/:id" element={<PublicCampaigns/>}/><Route path="/registro" element={<Register/>}/><Route path="/login" element={<Login/>}/><Route path="/admin/*" element={<Admin/>}/><Route path="*" element={<PublicCampaigns/>}/></Routes>;}
