function QueueList({ customerData }) {
    console.log("QueueList component rendered", customerData);
  return (
    <div className="flex flex-col items-center justify-center bg-gray-800 p-8 rounded-lg shadow-md min-h-[315px]">
        <h2 className="text-2xl font-bold text-violet-600">Current Queue</h2>
        <ul className="mt-4 w-full max-w-sm">
            {customerData.length === 0 ? (
                <li className="bg-gray-700 text-white p-4 rounded mb-2">No customers in the queue</li>
            ) : (
                customerData.map((customer, index) => (
                    <li key={index} className="bg-gray-700 text-white p-4 rounded mb-2">
                        {customer.name} - {customer.serviceType}
                    </li>
                ))
            )}
        </ul>
    </div>
  )
}

export default QueueList