import * as XLSX from "xlsx";
import { saveAs } from "file-saver";

function ExcelDownload({ students }) {

  const downloadExcel = () => {

    const worksheet = XLSX.utils.json_to_sheet(students);

    const workbook = {
      Sheets: { data: worksheet },
      SheetNames: ["data"]
    };

    const excelBuffer = XLSX.write(workbook, {
      bookType: "xlsx",
      type: "array"
    });

    const fileData = new Blob([excelBuffer], {
      type:
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
    });

    saveAs(fileData, "students.xlsx");
  };

  return (
    <button className="btn btn-success mb-3" onClick={downloadExcel}>
      Download Excel
    </button>
  );
}

export default ExcelDownload;