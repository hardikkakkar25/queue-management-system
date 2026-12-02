import './App.css'
import QueueForm from './components/QueueForm'
import QueueList from './components/QueueList'
import { useState } from 'react'
function App() {
  const [customerData, setCustomerData] = useState([]);

  return (
    <>
      <div className="flex flex-col items-center justify-center min-h-screen bg-gray-900" >
          <h1 className="text-4xl font-bold text-violet-600">Queue Management System</h1>
          <p className="text-lg text-gray-400">Manage your customers efficiently</p>

          <div className="mt-8 flex items-center space-x-8">
            <QueueForm setCustomerData={setCustomerData} />
            <QueueList customerData={customerData} setCustomerData={setCustomerData}  />
          </div>

      </div>
    </>
  )
}

export default App
