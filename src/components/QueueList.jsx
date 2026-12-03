function QueueList({ customerData, setCustomerData }) {
    const changeStatus = (id, newStatus) => {
        const updatedCustomers = customerData.map((customer) => {
            if (customer.id === id) {
                if (customer.status === "waiting" && newStatus === "in-service") {
                    return { ...customer, status: "in-service" };
                } else if (customer.status === "in-service" && newStatus === "completed") {
                    return { ...customer, status: "completed" };
                }
                return { ...customer, status: newStatus };
            }
            return customer;
        });
        setCustomerData(updatedCustomers);
    }
  return (
    <div className="flex flex-col items-center justify-center bg-gray-800 p-8 rounded-lg shadow-md min-h-[315px]">
        <h2 className="text-2xl font-bold text-violet-600">Current Queue</h2>
        <ul className="mt-4 w-full max-w-sm">
            {customerData.length === 0 ? (
                <li className="bg-gray-700 text-white p-4 rounded mb-2">No customers in the queue</li>
            ) : (
                customerData.map((customer) => (
                    <li key={customer.id} className="bg-gray-700 text-white p-4 rounded mb-2">
                        {customer.name} - {customer.serviceType}
                        <button 
                            className="ml-2 text-xs bg-violet-600 text-white px-2 py-1 rounded cursor-pointer hover:bg-violet-700"
                            onClick={() => changeStatus(customer.id, customer.status === "waiting" ? "in-service" : customer.status === "in-service" ? "completed" : "completed")}
                        >
                            {customer.status === "waiting" ? "Waiting" : customer.status === "in-service" ? "In Service" : "Completed"}
                        </button>
                        <button
                            className="ml-2 text-xs bg-red-600 text-white px-2 py-1 rounded cursor-pointer hover:bg-red-700"
                            onClick={() => setCustomerData(customerData.filter(c => c.id !== customer.id))}
                        >
                            Remove
                        </button>
                        <button
                            className="ml-2 text-xs bg-yellow-600 text-white px-2 py-1 rounded cursor-pointer hover:bg-yellow-700"
                            onClick={() => changeStatus(customer.id, customer.status === "waiting" ? "in-service" : customer.status === "in-service" ? "completed" : "completed")}
                        >
                            {customer.status === "waiting" ? "Start Service" : customer.status === "in-service" ? "Complete Service" : "Completed"}
                        </button>
                    </li>
                ))
            )}
        </ul>
    </div>
  )
}

export default QueueList