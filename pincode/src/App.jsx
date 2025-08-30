import React, { useState } from "react";
import "./App.css";

function App() {
  const [pincode, setPincode] = useState("");
  const [data, setData] = useState(null);
  const [filter, setFilter] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchData = async () => {
    if (pincode.length !== 6 || isNaN(pincode)) {
      setError("Please enter a valid 6-digit pincode.");
      setData(null);
      return;
    }

    setLoading(true);
    setError("");
    setData(null);

    try {
      const response = await fetch(
        `https://api.postalpincode.in/pincode/${pincode}`
      );
      const result = await response.json();

      if (result[0].Status === "Error") {
        setError("No data found for this pincode.");
        setData(null);
      } else {
        setData(result[0]);
      }
    } catch (err) {
      setError("Something went wrong. Please try again later.");
      setData(null);
    } finally {
      setLoading(false);
    }
  };

  const filteredPostOffices =
    data?.PostOffice?.filter((po) =>
      po.Name.toLowerCase().includes(filter.toLowerCase())
    ) || [];

  return (
    <div className="font1">
      <div className="font2">
        {!data ? (
          // First page UI
          <div className="font3">
            <label >
              Enter Pincode:
            </label><br></br>
            <input
              type="text"
              placeholder="Pincode"
              value={pincode}
              onChange={(e) => setPincode(e.target.value)}
            />
            <button onClick={fetchData}>
              Lookup
            </button>

            {error && <div className="text-red-500 mt-3">{error}</div>}
          </div>
        ) : (
          // After lookup UI
          <div>
            <h2 className="font-bold text-lg mb-2">
              Pincode: {data.PostOffice[0].Pincode}
            </h2>
            <p className="mb-4 text-sm text-gray-600">
              Message: {data.Message}
            </p>

            {/* Filter input */}
            <input
              type="text"
              placeholder="Filter"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="border p-2 w-full mb-4 rounded"
            />

            {/* Loader */}
            {loading && (
              <div className="text-center text-blue-500 font-semibold">
                Loading...
              </div>
            )}

            {/* Error */}
            {error && <div className="text-red-500">{error}</div>}

            {/* Post offices */}
            {filteredPostOffices.length === 0 ? (
              <p className="text-gray-500">
                Couldn’t find the postal data you’re looking for…
              </p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {filteredPostOffices.map((po, index) => (
                  <div
                    key={index}
                    className="border rounded-xl p-4 shadow hover:shadow-lg"
                  >
                    <p><strong>Name:</strong> {po.Name}</p>
                    <p><strong>Branch Type:</strong> {po.BranchType}</p>
                    <p><strong>Delivery Status:</strong> {po.DeliveryStatus}</p>
                    <p><strong>District:</strong> {po.District}</p>
                    <p><strong>State:</strong> {po.State}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
