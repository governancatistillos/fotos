
'use client';

import { useState } from 'react';
import { ImportDropzone } from '../components/ui/ImportDropzone';
import { RegistroTable } from '../components/ui/RegistroTable';

export default function Home() {
  const [data, setData] = useState<any[]>([]);

  const handleFileProcessed = (processedData: any[]) => {
    setData(processedData);
  };

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Admin Dashboard</h1>
      <div className="mb-4">
        <ImportDropzone onFileProcessed={handleFileProcessed} />
      </div>
      {data.length > 0 && <RegistroTable data={data} />}
    </div>
  );
}
