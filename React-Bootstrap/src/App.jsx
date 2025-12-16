import { BrowserRouter, Route, Routes } from "react-router-dom"
import RBBadge from "./pages/RBBadge"
import RBButton from "./pages/RBButton"
import Home from "./pages/Home"
import RootLayout from "./layouts/RootLayout"
import Breadcrumbs from "./pages/Breadcrumbs"
import ButtonGroups from "./pages/ButtonGroups"
import CardBasicExample from "./pages/CardBasicExample"
import Images from "./pages/Images"
import ListGroups from "./pages/ListGroup"
import FigureExample from "./pages/FigureExample"
import RBPagination from "./pages/RBPagination"
import ProgressBars from "./pages/ProgressBars"
import Spinners from "./pages/Spinners"
import Tables from "./pages/Tables"
import CloseButtons from "./pages/CloseButtons"
import Practice from "./pages/practice"


function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route element={<RootLayout />} >
          <Route path="/" element={<Home />} />
          <Route path="/badge" element={<RBBadge />} />
          <Route path="/breadcrumbs" element={<Breadcrumbs />} />
          <Route path="/button" element={<RBButton />} />
          <Route path="/button-groups" element={<ButtonGroups />} />
          <Route path="/card" element={<CardBasicExample />} />
          <Route path="/images" element={<Images />} />
          <Route path="/list-group" element={<ListGroups />} />
          <Route path="/figures-example" element={<FigureExample />} />
          <Route path="/rb-pagination" element={<RBPagination />} />
          <Route path="/rb-progressbars" element={<ProgressBars />} />
          <Route path="/rb-spinners" element={<Spinners />} />
          <Route path="/rb-tables" element={<Tables />} />
          <Route path="rb-practice" element={<Practice/>}/>
          <Route path="/rb-closebutton" element={<CloseButtons />} />
          
        </Route>

         {/* <Route element={<AdminLayout />}>
          <Route path="/admin-home" element={<AdminHome />} />
          <Route path="/admin1" element={<Admin1 />} />
          <Route path="/admin2" element={<Admin2 />} />
        </Route> */}
      </Routes>
    </BrowserRouter>
  )




}

export default App
