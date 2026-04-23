// 页面加载完成后执行
document.addEventListener('DOMContentLoaded', function() {
    // 返回顶部按钮
    const backToTopButton = document.getElementById('backToTop');

    // 显示/隐藏返回顶部按钮
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            backToTopButton.style.display = 'block';
        } else {
            backToTopButton.style.display = 'none';
        }
    });

    // 返回顶部功能
    backToTopButton.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // 平滑滚动到锚点
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');

            // 如果是#home，滚动到顶部
            if (targetId === '#home') {
                window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                });
                e.preventDefault();
                return;
            }

            // 如果是其他锚点
            if (targetId !== '#') {
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    e.preventDefault();
                    targetElement.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });

    // 搜索框功能（示例）
    const searchBox = document.querySelector('.search-box input');
    const searchButton = document.querySelector('.search-box button');

    searchButton.addEventListener('click', function() {
        performSearch();
    });

    searchBox.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            performSearch();
        }
    });

    function performSearch() {
        const query = searchBox.value.trim();
        if (query) {
            alert(`搜索: ${query}\n\n此功能为示例，实际应用中会连接到招聘网站搜索。`);
            // 在实际应用中，这里可以跳转到招聘网站的搜索页面
            // window.open(`https://www.gzrc.com.cn/search?keyword=${encodeURIComponent(query)}`, '_blank');
        } else {
            alert('请输入搜索关键词');
        }
    }

    // 订阅功能
    const subscribeInput = document.querySelector('.subscribe input');
    const subscribeButton = document.querySelector('.subscribe button');

    subscribeButton.addEventListener('click', function() {
        const email = subscribeInput.value.trim();
        if (validateEmail(email)) {
            alert(`感谢订阅！我们将向 ${email} 发送最新招聘信息。`);
            subscribeInput.value = '';
        } else {
            alert('请输入有效的邮箱地址');
        }
    });

    function validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }

    // 网站卡片点击统计（示例）
    document.querySelectorAll('.visit-btn').forEach(button => {
        button.addEventListener('click', function(e) {
            const websiteName = this.closest('.website-card').querySelector('h3').textContent;
            console.log(`用户点击了访问: ${websiteName}`);
            // 在实际应用中，这里可以发送统计信息到服务器
        });
    });

    // 初始化页面
    console.log('贵州省上岸招聘网站已加载完成');

    // 显示欢迎消息
    setTimeout(() => {
        console.log('欢迎使用贵州省招聘门户！祝您求职顺利！');
    }, 1000);
});

// 添加一些交互效果
document.addEventListener('DOMContentLoaded', function() {
    // 为网站卡片添加点击效果
    const cards = document.querySelectorAll('.website-card, .category-card, .tip-card');

    cards.forEach(card => {
        card.addEventListener('mousedown', function() {
            this.style.transform = 'scale(0.98)';
        });

        card.addEventListener('mouseup', function() {
            this.style.transform = '';
        });

        card.addEventListener('mouseleave', function() {
            this.style.transform = '';
        });
    });

    // 当前年份更新
    const yearSpan = document.querySelector('#currentYear');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }
});