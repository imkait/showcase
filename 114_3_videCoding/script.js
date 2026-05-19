// 學生作品資料 (自 Google Sheet 萃取整理為陣列)
// 使用 const 固定資料參考
const projectData = [
    {
        id: "1120105",
        name: "301 林彥翔",
        projectTitle: "急速下降",
        url: "https://ff666hh.github.io/20260317/",
        desktop: true,
        mobile: false
    },
    {
        id: "1120113",
        name: "301 陳奇煌",
        projectTitle: "拔螺絲",
        url: "https://chenchihuang.github.io/screw-master/",
        desktop: true,
        mobile: true
    },
    {
        id: "1120127",
        name: "301 陳聆恩",
        projectTitle: "3D射擊",
        url: "https://linenn0215-cpu.github.io/3DDD/",
        desktop: true,
        mobile: false
    },
    {
        id: "1120128",
        name: "301 鄭伃晴",
        projectTitle: "數獨逼獨八",
        url: "https://970728.github.io/asdfghjkl/",
        desktop: true,
        mobile: false
    },
    {
        id: "1120129",
        name: "301 盧宥靜",
        projectTitle: "重啟世界",
        url: "https://youjing977.github.io/super-mario/",
        desktop: true,
        mobile: true
    },
    {
        id: "1120512",
        name: "301 吳瑄",
        projectTitle: "史內特",
        url: "https://wuxiaoxuan802-oss.github.io/snake/",
        desktop: true,
        mobile: true
    },
    {
        id: "1120121",
        name: "301 李宸薰",
        projectTitle: "足球",
        url: "https://haun79.github.io/0317/",
        desktop: true,
        mobile: false
    },
    {
        id: "1120123",
        name: "301 施韋安",
        projectTitle: "Angel小野貓",
        url: "https://weianshih970224.github.io/Angel-/",
        desktop: true,
        mobile: false
    }
];

/**
 * 主題切換初始化 (盡早執行避免頁面閃爍)
 */
const currentTheme = localStorage.getItem('theme') || 'light';
if (currentTheme === 'light') {
    document.documentElement.setAttribute('data-theme', 'light');
}

/**
 * 網頁載入後，動態渲染作品卡片至 DOM
 */
document.addEventListener("DOMContentLoaded", () => {
    // 綁定深淺色切換按鈕事件
    const themeToggle = document.getElementById('theme-toggle');
    const themeIcon = document.getElementById('theme-icon');

    // 初始化 Icon 狀態
    if (currentTheme === 'light') {
        themeIcon.classList.replace('bi-sun-fill', 'bi-moon-stars-fill');
    }

    // 點擊事件處理
    themeToggle.addEventListener('click', () => {
        let theme = document.documentElement.getAttribute('data-theme');
        if (theme === 'light') {
            document.documentElement.removeAttribute('data-theme');
            localStorage.setItem('theme', 'dark');
            themeIcon.classList.replace('bi-moon-stars-fill', 'bi-sun-fill');
        } else {
            document.documentElement.setAttribute('data-theme', 'light');
            localStorage.setItem('theme', 'light');
            themeIcon.classList.replace('bi-sun-fill', 'bi-moon-stars-fill');
        }
    });

    // 取得放置卡片的網格容器
    const gridContainer = document.getElementById("project-grid");

    // 遍歷每位學生的資料，並利用 JS 動態生成 HTML 組合
    projectData.forEach(project => {
        // 判斷設備支援狀態對應的 CSS class
        const desktopClass = project.desktop ? "active" : "inactive";
        const mobileClass = project.mobile ? "active" : "inactive";

        // 建立卡片外部 div 元素
        const card = document.createElement("div");
        card.className = "project-card";

        // 組合卡片內文 (使用 Template Literals 提供高可讀性)
        card.innerHTML = `
            <div class="card-image">
                <img src="images/${project.id}.png" alt="${project.projectTitle} 作品截圖" loading="lazy" onerror="this.src='https://placehold.co/600x400/161b22/8b949e?text=Image+Not+Found'">
            </div>
            <div>
                <div class="card-header">
                    <span class="student-tag"><i class="bi bi-person-fill"></i> ${project.name}</span>
                    <span class="project-id">${project.id}</span>
                </div>
                <h2 class="project-title">${project.projectTitle}</h2>
                <div class="device-support">
                    <!-- 電腦支援圖示 -->
                    <div class="device-icon ${desktopClass}" title="支援電腦/平板">
                        <i class="bi bi-laptop"></i> ${project.desktop ? '支援電腦' : ''}
                    </div>
                    <!-- 手機支援圖示 -->
                    <div class="device-icon ${mobileClass}" title="支援手機">
                        <i class="bi bi-phone"></i> ${project.mobile ? '支援手機' : ''}
                    </div>
                </div>
            </div>
            <!-- 作品外連按鈕 -->
            <a href="${project.url}" target="_blank" rel="noopener noreferrer" class="btn-visit">
                前往作品 <i class="bi bi-arrow-right-short"></i>
            </a>
        `;

        // 將組裝好的卡片插入至網頁版面中
        gridContainer.appendChild(card);
    });
});
