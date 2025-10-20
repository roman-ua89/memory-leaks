import './App.css'
import {Routes, Route} from "react-router";
import {Leak1} from "./pages/Leak1.tsx";
import {Leak2} from "./pages/Leak2.tsx";
import {Home} from "./pages/Home.tsx";
import {Header} from "./components/Header.tsx";
import {Leak3} from "./pages/Leak3.tsx";
import {Leak4} from "./pages/Leak4.tsx";
import {Leak5} from "./pages/Leak5.tsx";

function App() {

  return (
      <>
        <div className="mx-auto max-w-5xl px-4">
            <Header />
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/leak1" element={<Leak1 />} />
                <Route path="/leak2" element={<Leak2 />} />
                <Route path="/leak3" element={<Leak3 />} />
                <Route path="/leak4" element={<Leak4 />} />
                <Route path="/leak5" element={<Leak5 />} />
            </Routes>
        </div>
          {/*<a type="button"*/}
          {/*        className="btn-blue">Default*/}
          {/*</a>*/}
          {/*<a type="button"*/}
          {/*        className="btn-black">Dark*/}
          {/*</a>*/}
          {/*<a type="button"*/}
          {/*        className="btn-green">Green*/}
          {/*</a>*/}
          {/*<a type="button"*/}
          {/*        className="btn-red">Red*/}
          {/*</a>*/}
          {/*<a type="button"*/}
          {/*        className="btn-yellow">Yellow*/}
          {/*</a>*/}
          {/*<a type="button"*/}
          {/*        className="btn-purple">Purple*/}
          {/*</a>*/}

      </>
  )
}

export default App
