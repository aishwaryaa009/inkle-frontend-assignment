import React, { useMemo, useState, useEffect, useRef } from "react";
import {
  useReactTable,
  getCoreRowModel,
  flexRender,
} from "@tanstack/react-table";

const toTitleCase = (str) => {
  if (!str) return "";
  return str.toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase());
};

const GenderBadge = ({ gender }) => {
  const normalizedGender = toTitleCase(gender);
  const cls =
    normalizedGender === "Male"
      ? "bg-red-100 text-red-700"
      : "bg-blue-100 text-blue-700";

  return (
    <span className={`px-3 py-1 rounded-full text-xs font-medium ${cls}`}>
      {normalizedGender}
    </span>
  );
};

const EditIcon = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="#6b7280"
    strokeWidth="1.7"
  >
    <path d="M12 20h9" />
    <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4 12.5-12.5z" />
  </svg>
);

const FilterIcon = () => (
  <svg
    width="18"
    height="18"
    fill="none"
    stroke="#6D28D9"
    strokeWidth="1.8"
    viewBox="0 0 24 24"
  >
    <path d="M3 4h18l-7 8v6l-4 2v-8L3 4z" />
  </svg>
);

const formatDate = (dateStr) => {
  if (!dateStr) return "-";
  const date = new Date(dateStr);
  if (isNaN(date.getTime())) return dateStr;
  
  return new Intl.DateTimeFormat("en-US", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(date);
};

const CountryHeader = ({ table }) => {
  const { countryFilters, updateCountryFilters, allData } = table.options.meta;
  const [isOpen, setIsOpen] = useState(false);
  const btnRef = useRef(null);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClick = (e) => {
      if (
        btnRef.current?.contains(e.target) ||
        dropdownRef.current?.contains(e.target)
      ) {
        return;
      }
      setIsOpen(false);
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClick);
    }

    return () => {
      document.removeEventListener("mousedown", handleClick);
    };
  }, [isOpen]);

  const uniqueCountries = useMemo(() => {
    const countries = [...new Set(allData.map((d) => d.country))];
    return countries.sort((a, b) => a.localeCompare(b)).slice(0, 10);
  }, [allData]);

  return (
    <div className="flex items-center gap-2 text-left relative">
      <span className="text-sm font-semibold text-gray-500">Country</span>

      <div className="relative">
        <button
          ref={btnRef}
          className="p-1 rounded hover:bg-gray-100"
          onClick={(e) => {
            e.stopPropagation();
            setIsOpen((prev) => !prev);
          }}
        >
          <FilterIcon />
        </button>

        {isOpen && (
          <div
            ref={dropdownRef}
            className="country-filter-dropdown absolute bg-white shadow-xl rounded-lg p-3 z-[9999]"
            style={{
              position: "absolute",
              top: "100%",
              left: "0",
              width: "200px",
              marginTop: "6px",
            }}
          >
            {uniqueCountries.map((c) => (
              <label
                key={c}
                className="flex items-center gap-2 cursor-pointer py-2 text-sm text-gray-700"
              >
                <input
                  type="checkbox"
                  className="w-4 h-4"
                  checked={countryFilters.includes(c)}
                  onChange={(e) => {
                    e.stopPropagation();
                    updateCountryFilters(c);
                  }}
                />
                <span className="truncate">{c}</span>
              </label>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default function Table({ data = [], loading = false, onEdit }) {
  // --- FILTER STATE ---
  const [countryFilters, setCountryFilters] = useState([]);
  const toggleCountry = (country) => {
    setCountryFilters((prev) =>
      prev.includes(country)
        ? prev.filter((c) => c !== country)
        : [...prev, country]
    );
  };

  // --- FILTERED DATA ---
  const filteredData = useMemo(
    () =>
      countryFilters.length === 0
        ? data
        : data.filter((row) => countryFilters.includes(row.country)),
    [data, countryFilters]
  );

  const columns = useMemo(
    () => [
      {
        accessorKey: "name",
        width: "30%", // Fixed width
        header: () => (
          <div className="text-sm font-semibold text-gray-500 text-left">
            Entity
          </div>
        ),
        cell: (info) => (
          <a className="text-indigo-600 font-medium hover:underline">
            {info.getValue()}
          </a>
        ),
      },
      {
        accessorKey: "gender",
        width: "15%", // Fixed width
        header: () => (
          <div className="text-sm font-semibold text-gray-500 text-left">
            Gender
          </div>
        ),
        cell: (info) => <GenderBadge gender={info.getValue()} />,
      },

      {
        accessorKey: "requestDate",
        width: "20%", // Fixed width
        header: () => (
          <div className="text-sm font-semibold text-gray-500 text-left">
            Request date
          </div>
        ),
        cell: (info) => (
          <div className="text-sm text-gray-600">{formatDate(info.getValue())}</div>
        ),
      },

      // ⭐ COUNTRY COLUMN WITH FILTER BUTTON
      {
        accessorKey: "country",
        width: "25%", // Fixed width
        header: ({ table }) => <CountryHeader table={table} />,
        cell: (info) => (
          <div className="text-sm text-gray-700">{info.getValue()}</div>
        ),
      },

      {
        id: "actions",
        width: "10%", // Fixed width
        header: "",
        cell: ({ row, table }) => (
          <button
            onClick={() => table.options.meta.onEdit(row.original)}
            className="p-2 hover:bg-gray-50 rounded"
          >
            <EditIcon />
          </button>
        ),
      },
    ],
    []
  );

  const table = useReactTable({
    data: filteredData,
    columns,
    getCoreRowModel: getCoreRowModel(),
    meta: {
      countryFilters,
      updateCountryFilters: toggleCountry,
      onEdit,
      allData: data,
    },
  });

  return (
    <div className="relative min-h-[600px]">
      {loading && (
        <div className="absolute inset-0 bg-white/80 z-10 flex items-center justify-center">
          <div className="text-indigo-600 font-semibold">Loading...</div>
        </div>
      )}
      
      <table className="min-w-full table-fixed">
        <thead className="bg-white text-xs">
          {table.getHeaderGroups().map((g) => (
            <tr key={g.id}>
              {g.headers.map((h) => (
                <th 
                  key={h.id} 
                  className="table-header text-gray-500 text-left"
                  style={{ width: h.column.columnDef.width }}
                >
                  {flexRender(h.column.columnDef.header, h.getContext())}
                </th>
              ))}
            </tr>
          ))}
        </thead>

        <tbody className="bg-white">
          {table.getRowModel().rows.length > 0 ? (
            table.getRowModel().rows.map((row) => (
              <tr key={row.id} className="border-t last:border-b">
                {row.getVisibleCells().map((cell) => (
                  <td key={cell.id} className="table-cell">
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </td>
                ))}
              </tr>
            ))
          ) : (
            !loading && (
              <tr>
                <td colSpan={columns.length} className="p-8 text-center text-gray-500">
                  No results found
                </td>
              </tr>
            )
          )}
        </tbody>
      </table>
    </div>
  );
}
