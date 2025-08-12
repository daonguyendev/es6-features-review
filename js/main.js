import Student from "./student.js";

function main() {
  let students = initData();

  let choose = -1;
  do {
    choose = Number(
      prompt(
        "--- Quản lý sinh viên ---\n" +
          "1. Hiển thị danh sách sinh viên\n" +
          "2. Thêm mới sinh viên\n" +
          "3. Chỉnh sửa thông tin sinh viên\n" +
          "4. Xóa sinh viên theo mã sinh viên\n" +
          "5. Tìm kiếm sinh viên theo tên\n" +
          "-----------------------\n" +
          "=> Mời bạn chọn chức năng muốn sử dụng:\n" +
          "Hoặc bấm phím 0 để thoát chương trình!"
      )
    );

    switch (choose) {
      case 0:
        break;
      case 1:
        displayList(students);
        break;
      case 2:
        alert("Chức năng 2 đang cập nhật...");
        break;
      case 3:
        alert("Chức năng 3 đang cập nhật...");
        break;
      case 4:
        alert("Chức năng 4 đang cập nhật...");
        break;
      case 5:
        alert("Chức năng 5 đang cập nhật...");
        break;
      default:
        alert("Chức năng không hợp lệ!");
        break;
    }
  } while (choose != 0);
}

main();

function initData() {
  let studentA = new Student(1, "Tý", 18, 7.5);
  let studentB = new Student(2, "Tèo", 17, 9.5);
  let studentC = new Student(3, "Tồ", 19, 8.5);

  let studentList = new Array();
  studentList.push(studentA);
  studentList.push(studentB);
  studentList.push(studentC);

  return studentList;
}

function displayList(studentArray) {
  let result = "Danh sách sinh viên hiện tại là:\n";
  for (let i = 0; i < studentArray.length; i++) {
    console.log(studentArray[i]);
    result += `Id: ${studentArray[i].id}, Name: ${studentArray[i].name}, Age: ${studentArray[i].age}, AvgScore: ${studentArray[i].avgScore}\n`;
  }
  alert(result);
}
