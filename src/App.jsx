import { Routes, Route, BrowserRouter } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import CollegeDetail from './pages/CollegeDetail';
import Compare from './pages/Compare';
import CareerPaths from './pages/CareerPaths';
import Exams from './pages/Exams';
import SignIn from './pages/SignIn';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="college/:id" element={<CollegeDetail />} />
          <Route path="compare" element={<Compare />} />
          <Route path="career-paths" element={<CareerPaths />} />
          <Route path="exams" element={<Exams />} />
          <Route path="signin" element={<SignIn />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
