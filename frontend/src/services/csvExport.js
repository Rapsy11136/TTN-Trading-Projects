function safeCsvValue(value) {
  let text = String(value ?? '')

  // Prevent spreadsheet formula execution.
  if (/^[\s]*[=+\-@]/.test(text)) {
    text = `'${text}`
  }

  return `"${text.replace(/"/g, '""')}"`
}

export function exportToCsv(filename, columns, records) {
  if (!records.length) {
    throw new Error('There are no records to export.')
  }

  const rows = [
    columns.map((column) => safeCsvValue(column.label)).join(','),
    ...records.map((record) =>
      columns.map((column) => safeCsvValue(record[column.key])).join(',')
    ),
  ]

  const csv = '\uFEFF' + rows.join('\r\n')
  const blob = new Blob([csv], {
    type: 'text/csv;charset=utf-8;',
  })

  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')

  link.href = url
  link.download = filename
  document.body.appendChild(link)
  link.click()
  link.remove()

  setTimeout(() => URL.revokeObjectURL(url), 1000)
}