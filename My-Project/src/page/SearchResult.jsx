
import React, { useState } from "react";
import SearchResult from "../component/searchresult/SearchResult";
import AddProperty from "../component/searchresult/AddProperty";

function SearchResults() {
  const [showAddProperty, setShowAddProperty] = useState(false);

  return (
    <div>
      {showAddProperty ? (
        <AddProperty
          onCancel={() => setShowAddProperty(false)}
        />
      ) : (
        <>
          <SearchResult />

          <div className="flex justify-center my-6">
            <button
              onClick={() => setShowAddProperty(true)}
              className="rounded-lg bg-green-800 px-6 py-3 font-bold text-white hover:bg-green-950"
            >
              + Add New Property
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default SearchResults;
