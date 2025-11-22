import React from "react";
import TaxesPage from "./pages/TaxesPage";

export default function App(){
  return (
    <div className="min-h-screen bg-gray-800">
      <div className="container mx-auto p-4">
        <TaxesPage />
      </div>
    </div>
  );
}