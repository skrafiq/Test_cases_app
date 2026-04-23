import React, { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function TestCaseApp() {
  const [rows, setRows] = useState([]);

  const addRow = () => {
    setRows([
      ...rows,
      {
        step: "",
        input: "",
        expected: "",
        actual: "",
        status: "To Be Verify",
        comments: "",
      },
    ]);
  };

  const updateRow = (index, field, value) => {
    const updated = [...rows];
    updated[index][field] = value;
    setRows(updated);
  };

  const deleteRow = (index) => {
    setRows(rows.filter((_, i) => i !== index));
  };

  return (
    <div className="p-6 grid gap-6">
      <h1 className="text-2xl font-bold">Test Case Management</h1>

      {/* Module Info */}
      <Card className="shadow-lg rounded-2xl">
        <CardContent className="grid grid-cols-2 gap-4 p-4">
          <input placeholder="Module Name" className="p-2 border" />
          <input placeholder="Test Case ID" className="p-2 border" />
          <input placeholder="Tester Name" className="p-2 border" />
          <input placeholder="Browser" className="p-2 border" />
          <textarea placeholder="Test Description" className="p-2 border col-span-2" />
          <textarea placeholder="Prerequisites" className="p-2 border col-span-2" />
          <textarea placeholder="Environment Info" className="p-2 border col-span-2" />
        </CardContent>
      </Card>

      {/* Test Scenario */}
      <Card className="shadow-lg rounded-2xl">
        <CardContent className="p-4">
          <textarea
            placeholder="Test Scenario"
            className="p-2 border w-full"
          />
        </CardContent>
      </Card>

      {/* Table */}
      <Card className="shadow-lg rounded-2xl">
        <CardContent className="p-4 overflow-auto">
          <table className="w-full border">
            <thead className="bg-gray-100">
              <tr>
                <th className="border p-2">Step</th>
                <th className="border p-2">Input</th>
                <th className="border p-2">Expected</th>
                <th className="border p-2">Actual</th>
                <th className="border p-2">Status</th>
                <th className="border p-2">Comments</th>
                <th className="border p-2">Action</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row, i) => (
                <tr key={i}>
                  <td className="border">
                    <input
                      value={row.step}
                      onChange={(e) => updateRow(i, "step", e.target.value)}
                      className="w-full p-1"
                    />
                  </td>
                  <td className="border">
                    <input
                      value={row.input}
                      onChange={(e) => updateRow(i, "input", e.target.value)}
                      className="w-full p-1"
                    />
                  </td>
                  <td className="border">
                    <input
                      value={row.expected}
                      onChange={(e) => updateRow(i, "expected", e.target.value)}
                      className="w-full p-1"
                    />
                  </td>
                  <td className="border">
                    <input
                      value={row.actual}
                      onChange={(e) => updateRow(i, "actual", e.target.value)}
                      className="w-full p-1"
                    />
                  </td>
                  <td className="border">
                    <select
                      value={row.status}
                      onChange={(e) => updateRow(i, "status", e.target.value)}
                      className="w-full"
                    >
                      <option>To Be Verify</option>
                      <option>Pass</option>
                      <option>Fail</option>
                    </select>
                  </td>
                  <td className="border">
                    <input
                      value={row.comments}
                      onChange={(e) => updateRow(i, "comments", e.target.value)}
                      className="w-full p-1"
                    />
                  </td>
                  <td className="border text-center">
                    <Button onClick={() => deleteRow(i)}>Delete</Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="flex gap-2 mt-4">
            <Button onClick={addRow}>Add Step</Button>
            <Button variant="destructive" onClick={() => setRows([])}>
              Clear All
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
