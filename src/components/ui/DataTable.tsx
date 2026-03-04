import React from 'react';

interface DataTableProps {
  headers: string[];
  data: any[];
  columns: string[];
  highlightCol?: number;
}

export const DataTable: React.FC<DataTableProps> = ({ headers, data, columns, highlightCol }) => (
  <div className="overflow-x-auto border border-gray-200 rounded-lg mb-10 shadow-sm">
    <table className="w-full text-left text-sm">
      <thead className="bg-gray-50 border-b border-gray-200 text-gray-500 uppercase text-xs tracking-wider">
        <tr>
          {headers.map((header, idx) => (
            <th key={idx} className={`px-6 py-4 font-semibold ${highlightCol === idx ? 'text-[#3f4f3e]' : ''}`}>
              {header}
            </th>
          ))}
        </tr>
      </thead>
      <tbody className="divide-y divide-gray-200 bg-white">
        {data.map((row, idx) => (
          <tr key={idx} className="hover:bg-gray-50 transition-colors">
            {columns.map((col, colIdx) => (
              <td key={colIdx} className={`px-6 py-4 ${colIdx === 0 ? 'font-medium text-gray-900' : 'text-gray-600'} ${highlightCol === colIdx ? 'font-medium text-[#3f4f3e]' : ''}`}>
                {row[col]}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);