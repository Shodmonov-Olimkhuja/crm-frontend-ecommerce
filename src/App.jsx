import { BrowserRouter } from "react-router-dom"
import { Suspense } from "react"
import { Routes, Route } from "react-router-dom"
import { AccountBalanceWallet, Dashboard, Groups, Login, People, Pointer, Settings, Warehouse } from "./routes/routes"
import Loader from "./routes/Loader/loader"
import Layout from "./layout/Layout"

function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<Loader />}>
        <Routes>
          <Route path="login" element={<Login/>} />

          <Route element={<Layout />}>
            <Route path="/" element={<Dashboard />} />
            <Route path="pointer" element={<Pointer />} />
            <Route path="warehouse" element={<Warehouse />} />
            <Route path="people" element={<People />} />
            <Route path="groups" element={<Groups />} />
            <Route path="accountBalanceWallet" element={<AccountBalanceWallet />} />
            <Route
              path="settings"
              element={
                <Suspense fallback={<Loader />}>
                  <Settings />
                </Suspense>
              }
            />
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  )
}


export default App