export default function BrokersList() {
    
  const brokers = [
    {
      name: "John",
      email: "john@gmail.com",
      contact: "+91 45 6789 87",
      property: "Sydney Villa",
    },
    {
      name: "John",
      email: "john@gmail.com",
      contact: "+91 45 6789 87",
      property: "Sydney Villa",
    },
    {
      name: "John",
      email: "john@gmail.com",
      contact: "+91 45 6789 87",
      property: "Sydney Villa",
    },
  ];

  return (
    <div className="flex justify-center items-center w-full  ">
      <div className="w-full max-w-6xl bg-[#191919] p-6 rounded-xl shadow-xl overflow-x-auto">
        <h1 className="text-xl mb-6 font-medium text-white">Brokers List</h1>

        <table className="w-full text-left text-gray-300 border-collapse"style={{fontSize:"14px"}}>
          {/* Table Header */}
          <thead>
            <tr className="bg-[#1c1c1c]">
              <th className="p-4">Name</th>
              <th className="p-4">Email</th>
              <th className="p-4">Contact</th>
              <th className="p-4">Assigned Property</th>
              <th className="p-4 text-center">Actions</th>
            </tr>
          </thead>

          {/* Table Body */}
          <tbody>
            {brokers.map((b, i) => (
              <tr
                key={i}
                className="border-b border-gray-800 hover:bg-[#151515]"
              >
                <td className="p-4">{b.name}</td>
                <td className="p-4">{b.email}</td>
                <td className="p-4">{b.contact}</td>
                <td className="p-4">{b.property}</td>

                <td className="p-4 flex gap-3 justify-center">
                  <button
                    className="px-4 py-2 border border-[#C7A762] text-white rounded-md hover:bg-[#C7A762] hover:text-black transition"
                    style={{ fontSize: "14px" }}
                  >
                    Edit Details
                  </button>

                  <button
                    className="px-4 py-2 border border-[#AA2B2B] textdelet rounded-md hover:bg-[#AA2B2B] hover:text-white transition"
                    style={{ fontSize: "14px" }}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
