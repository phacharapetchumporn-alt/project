

    document.addEventListener('DOMContentLoaded', () => {
    
    const api_url = 'http://localhost/0/account/connect.php';
    const nameEl = document.getElementById('kpi-name-value');
    const emailEl = document.getElementById('kpi-email-value');
    const passEl = document.getElementById('kpi-password-value');

    fetch("connect2.php")
        .then(res => res.json())
        .then(data => {
            if (data.error) {
                nameEl.textContent = "ไม่มีข้อมูล";
                emailEl.textContent = "-";
                passEl.textContent = "-";
                return;
            }

            nameEl.textContent = data.name;
            emailEl.textContent = data.email;
            passEl.textContent = data.password;
        })
        .catch(err => {
            nameEl.textContent = "Error";
            emailEl.textContent = "Error";
            passEl.textContent = "Error";
        });
});


// -------------------------------
// Sidebar submenu toggle
// -------------------------------
document.querySelectorAll('.nav-item.has-submenu').forEach(item => {
    const link = item.querySelector('a');

    if (!link) return;

    link.addEventListener('click', function (e) {
        e.preventDefault();
        const parentItem = this.closest('.nav-item');
        parentItem.classList.toggle('open');

        const submenu = parentItem.querySelector('.submenu');
        if (submenu) {
            if (submenu.style.maxHeight) {
                submenu.style.maxHeight = null;
            } else {
                submenu.style.maxHeight = submenu.scrollHeight + "px";
            }
        }
    });
});




// -------------------------------
// Toggle Sidebar (มือถือ)
// -------------------------------
const toggleButton = document.querySelector('.toggle-sidebar');
const sidebar = document.querySelector('.sidebar');
const mainContent = document.querySelector('.main-content');

if (toggleButton && sidebar && mainContent) {
    toggleButton.addEventListener('click', () => {
        // สามารถแก้เป็น toggle class ได้ตามต้องการ
        // sidebar.classList.toggle('hidden-mobile');
        // mainContent.classList.toggle('full-width-mobile');

        console.log('Sidebar toggle clicked (add CSS for actual hide/show)');
    });
}
