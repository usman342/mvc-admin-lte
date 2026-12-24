function getUri() { 
  var parser = document.createElement('a');
  parser.href = window.location.toString();

  var uri = parser.pathname.split('/');
  return uri.filter(e => e);
}

function dataTable() {
  $("#example1").DataTable({
    "responsive": true, "autoWidth": false,
    "pageLength": 100,
    "order": [[0, "desc"]],
    "layout": {
      "topStart": ["pageLength", { "buttons": ["copy", "csv", "excel", "pdf", "print", "colvis"] }]
    }
  });
}
dataTable();