document.addEventListener("DOMContentLoaded", function () {
  const menuItems = document.querySelectorAll(".menu a");
  const tabs = document.querySelectorAll(".tabs .tab");

  // Активная вкладка по умолчанию
  menuItems[0].classList.add("active");
  tabs[0].classList.add("active");

  menuItems.forEach((item, index) => {
    item.addEventListener("click", function (e) {
      e.preventDefault();

      // Убрать класс active у всех вкладок меню
      menuItems.forEach((item) => item.classList.remove("active"));

      // Убрать класс active у всех вкладок
      tabs.forEach((tab) => tab.classList.remove("active"));

      // Добавить класс active текущей вкладке меню
      this.classList.add("active");
      tabs[index].classList.add("active");
    });
  });
});
