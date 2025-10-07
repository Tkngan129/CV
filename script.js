// File: script.js

function showSection(sectionId, element) {
  // 1. Xóa class 'active' khỏi tất cả các liên kết trong sidebar
  var links = document.querySelectorAll('.sidebar a');
  links.forEach(function(link) {
    link.classList.remove('active');
  });

  // 2. Thêm class 'active' vào liên kết vừa được nhấn (element)
  element.classList.add('active');

  // 3. Cuộn trang đến phần nội dung tương ứng (nếu ID tồn tại)
  var targetElement = document.getElementById(sectionId);
  if (targetElement) {
    // Cuộn mượt mà đến vị trí của header đó
    targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}
