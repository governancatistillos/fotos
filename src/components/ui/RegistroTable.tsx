
'use client';

import { ImagePreview } from './ImagePreview';

interface RegistroTableProps {
  data: any[];
}

export function RegistroTable({ data }: RegistroTableProps) {
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">CODCONTRATO</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">NOME</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">FOTO</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">CURSO</th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {data.map((row, index) => (
            <tr key={index}>
              <td className="px-6 py-4 whitespace-nowrap">{row.CODCONTRATO}</td>
              <td className="px-6 py-4 whitespace-nowrap">{row.NOME}</td>
              <td className="px-6 py-4 whitespace-nowrap">
                <ImagePreview url={row.FOTO} />
              </td>
              <td className="px-6 py-4 whitespace-nowrap">{row.CURSO}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
