import { FaUserPlus } from "react-icons/fa6";
import { useState } from "react";

function QueueForm({ setCustomerData }) {
  const [name, setName] = useState("");
  const [serviceType, setServiceType] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !serviceType) {
      alert("Please fill in all fields");
      return;
    }
    setCustomerData((previousCustomers) => [
      ...previousCustomers,
      { id: Date.now(), status: "waiting", name, serviceType },
    ]);

    setName("");
    setServiceType("");
    e.target.reset();
};

  return (
    <div className="flex flex-col items-center justify-center bg-gray-800 p-8 rounded-lg shadow-md min-h-[300px]">
      <h2 className="text-2xl font-bold text-violet-600">Add to Queue</h2>
      <form className="mt-4 w-full max-w-sm" onSubmit={handleSubmit}>
        <div className="mb-4">
          <label
            className="block text-gray-400 text-sm font-bold mb-2"
            htmlFor="customerName"
          >
            Customer Name
          </label>
          <input
            className="shadow appearance-none border rounded w-full py-2 px-3 text-white leading-tight focus:outline-none focus:shadow-outline"
            id="customerName"
            type="text"
            placeholder="Enter customer name"
            onChange={(e) => setName(e.target.value)}
          />
        </div>
        <div className="mb-4">
          <label
            className="block text-gray-400 text-sm font-bold mb-2"
            htmlFor="serviceType"
          >
            Service Type
          </label>
          <select
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline text-white"
            id="serviceType"
            onChange={(e) => setServiceType(e.target.value)}
          >
            <option value="">Select a service type</option>
            <option value="consultation">Consultation</option>
            <option value="repair">Repair</option>
            <option value="installation">Installation</option>
          </select>
        </div>
        <button
          className="bg-violet-600 hover:bg-violet-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline cursor-pointer w-full"
          type="submit"
        >
          <FaUserPlus className="mr-2 inline" /> Add to Queue
        </button>
      </form>
    </div>
  );
}

export default QueueForm;
