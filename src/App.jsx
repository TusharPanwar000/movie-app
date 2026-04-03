import { BrowserRouter , Routes, Route} from 'react-router-dom';

import Home from "./components/Home"; 

import MovieCard from "./components/MovieCard";

import MovieDetail from './components/MovieDetail';

function App() {
  return (
 <BrowserRouter>
   <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/movie/:id" element={<MovieDetail />} />

   </Routes>
 </BrowserRouter>
  )
}

export default App;