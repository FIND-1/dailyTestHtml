// accordion-script.js
document.addEventListener('DOMContentLoaded', function() {
  const accordionButtons = document.querySelectorAll('.accordion-button');

  accordionButtons.forEach(button => {
    button.addEventListener('click', function() {
      this.classList.toggle('active');
      const content = this.nextElementSibling;

      if (content.style.maxHeight) {
        // 如果内容已展开，则关闭它
        content.style.maxHeight = null;
      } else {
        // 否则，计算并设置内容的高度以展开它
        content.style.maxHeight = content.scrollHeight + 'px';
      }
    });
  });
});