<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Test Case Generator</title>
  <script src="https://cdn.jsdelivr.net/npm/xlsx/dist/xlsx.full.min.js"></script>
  <style>
    body {
      font-family: Arial;
      padding: 20px;
      background: #f5f5f5;
    }
    input, textarea, select, button {
      margin: 5px;
      padding: 8px;
    }
    table {
      border-collapse: collapse;
      width: 100%;
      margin-top: 20px;
      background: white;
    }
    th, td {
      border: 1px solid #ccc;
      padding: 10px;
      text-align: left;
    }
    th {
      background: #eee;
    }
  </style>
</head>
<body>

<h2>🧪 Test Case Generator</h2>

<div>
  <input id="id" placeholder="Test Case ID">
  <input id="title" placeholder="Title">
  <textarea id="steps" placeholder="Steps"></textarea>
  <input id="expected" placeholder="Expected Result">
  <select id="status">
    <option>Pass</option>
    <option>Fail</option>
    <option>Blocked</option>
  </select>
  <button onclick="addTestCase()">Add Test Case</button>
  <button onclick="exportToExcel()">Export to Excel</button>
</div>

<table id="testTable">
  <thead>
    <tr>
      <th>ID</th>
      <th>Title</th>
      <th>Steps</th>
      <th>Expected</th>
      <th>Status</th>
    </tr>
  </thead>
  <tbody></tbody>
</table>

<script>
  let testCases = [];

  function addTestCase() {
    const id = document.getElementById('id').value;
    const title = document.getElementById('title').value;
    const steps = document.getElementById('steps').value;
    const expected = document.getElementById('expected').value;
    const status = document.getElementById('status').value;

    if (!id || !title) {
      alert("Please fill required fields!");
      return;
    }

    const testCase = { id, title, steps, expected, status };
    testCases.push(testCase);
    renderTable();
    clearForm();
  }

  function renderTable() {
    const tbody = document.querySelector("#testTable tbody");
    tbody.innerHTML = "";

    testCases.forEach(tc => {
      const row = `<tr>
        <td>${tc.id}</td>
        <td>${tc.title}</td>
        <td>${tc.steps}</td>
        <td>${tc.expected}</td>
        <td>${tc.status}</td>
      </tr>`;
      tbody.innerHTML += row;
    });
  }

  function clearForm() {
    document.getElementById('id').value = "";
    document.getElementById('title').value = "";
    document.getElementById('steps').value = "";
    document.getElementById('expected').value = "";
  }

  function exportToExcel() {
    const worksheet = XLSX.utils.json_to_sheet(testCases);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "TestCases");

    XLSX.writeFile(workbook, "TestCases.xlsx");
  }
</script>

</body>
</html>