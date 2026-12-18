
function Table({
  columns = [],
  data = [],
  emptyMessage = "No records found.",
}) {
  return (
    <div className="w-full overflow-x-auto rounded-lg border border-gray-200">
      <table className="w-full border-collapse text-left">
        <thead className="bg-navy text-white">
          <tr>
            {columns.map((column) => (
              <th key={column.key} className="px-5 py-3 font-semibold">
                {column.label}
              </th>
            ))}
          </tr>
        </thead>

        <tbody>
          {data.length > 0 ? (
            data.map((row, index) => (
              <tr
                key={row.id || index}
                className="border-b border-gray-200 hover:bg-cream"
              >
                {columns.map((column) => (
                  <td key={column.key} className="px-5 py-3 text-gray-700">
                    {column.render
                      ? column.render(row[column.key], row)
                      : row[column.key]}
                  </td>
                ))}
              </tr>
            ))
          ) : (
            <tr>
              <td
                colSpan={Math.max(columns.length, 1)}
                className="px-5 py-8 text-center text-gray-500"
              >
                {emptyMessage}
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default Table;
