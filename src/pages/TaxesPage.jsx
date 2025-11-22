import React, { useState } from "react";
import { useTaxes } from "../hooks/useTaxes";
import Table from "../components/Table";
import EditModal from "../components/EditModal";

export default function TaxesPage(){
  const { data, loading, updateTax } = useTaxes();
  const [editing, setEditing] = useState(null);

  return (
    <div className="w-full">
      <h1 className="text-2xl font-semibold mb-4 text-white">Taxes</h1>
      <div className="bg-white shadow rounded p-4 w-full">
        <Table data={data} loading={loading} onEdit={(row) => setEditing(row)} />
      </div>

      {editing && (
        <EditModal
          initial={editing}
          onClose={() => setEditing(null)}
          onSave={async (id, payload) => {
            await updateTax(id, payload);
            setEditing(null);
          }}
        />
      )}
    </div>
  );
}