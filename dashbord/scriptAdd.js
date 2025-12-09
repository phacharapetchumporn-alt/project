// -------------------------------
// โหลดข้อมูลจาก PHP
// -------------------------------
document.addEventListener('DOMContentLoaded', function () {

    const api_url = 'http://localhost/0/account/connect.php';

    const nameValueElement = document.getElementById('kpi-name-value');
    const emailValueElement = document.getElementById('kpi-email-value');
    const passwordValueElement = document.getElementById('kpi-password-value');

    if (!nameValueElement || !emailValueElement || !passwordValueElement) {
        console.error("Could not find KPI elements in the DOM.");
        return;
    }

    fetch(api_url)
        .then(response => {
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            return response.json();
        })
        .then(data => {

            if (!data) {
                throw new Error("Data is empty or null");
            }

            if (data.error) {
                console.error('Database Error:', data.error);
                nameValueElement.textContent = `Error: ${data.error}`;
                emailValueElement.textContent = `Error: ${data.error}`;
                passwordValueElement.textContent = `Error: ${data.error}`;
                return;
            }

            // ใส่ข้อมูลให้ UI
            nameValueElement.textContent = data.name || 'ชื่อไม่ระบุ';
            emailValueElement.textContent = data.email || 'อีเมลไม่ระบุ';

            // ❗ แก้บั๊ก: เดิมใส่ email ลง password
            passwordValueElement.textContent = data.password || 'รหัสไม่ระบุ';
        })
        .catch(error => {
            console.error('Fetch Error:', error);
            nameValueElement.textContent = 'ดึงข้อมูลล้มเหลว';
            emailValueElement.textContent = 'ดึงข้อมูลล้มเหลว';
            passwordValueElement.textContent = 'ดึงข้อมูลล้มเหลว';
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
