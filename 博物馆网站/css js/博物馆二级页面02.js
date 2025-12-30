document.addEventListener('DOMContentLoaded', function() {
            // 1. 获取轮播相关元素
            const carouselWrapper = document.querySelector('.carousel-wrapper');
            const carouselItems = document.querySelectorAll('.carousel-img-item');
            const dots = document.querySelectorAll('.product-nav .dot');
            const prevBtn = document.querySelector('.prev-btn');
            const nextBtn = document.querySelector('.next-btn');
            const itemCount = carouselItems.length;
            let currentIndex = 0;
            let autoPlayTimer;

            // 2. 轮播更新函数
            function updateCarousel() {
                // 切换图片
                carouselWrapper.style.transform = `translateX(-${currentIndex * 100}%)`;
                // 更新小圆点激活状态
                dots.forEach((dot, index) => {
                    dot.classList.toggle('active', index === currentIndex);
                });
            }

            // 3. 小圆点点击事件（保留原有逻辑并优化）
            dots.forEach(dot => {
                dot.addEventListener('click', () => {
                    currentIndex = parseInt(dot.dataset.index);
                    updateCarousel();
                    resetAutoPlay(); // 点击后重置自动轮播
                });
            });

            // 4. 左右按钮点击事件
            prevBtn.addEventListener('click', () => {
                currentIndex = (currentIndex - 1 + itemCount) % itemCount;
                updateCarousel();
                resetAutoPlay();
            });

            nextBtn.addEventListener('click', () => {
                currentIndex = (currentIndex + 1) % itemCount;
                updateCarousel();
                resetAutoPlay();
            });

            // 5. 自动轮播功能
            function startAutoPlay() {
                autoPlayTimer = setInterval(() => {
                    currentIndex = (currentIndex + 1) % itemCount;
                    updateCarousel();
                }, 3000); // 每3秒切换一次
            }

            // 6. 重置自动轮播（用户操作后重新计时）
            function resetAutoPlay() {
                clearInterval(autoPlayTimer);
                startAutoPlay();
            }

            // 7. 启动自动轮播
            startAutoPlay();

            // 8. 鼠标悬停轮播区时暂停自动轮播
            const productCarousel = document.querySelector('.product-carousel');
            productCarousel.addEventListener('mouseenter', () => {
                clearInterval(autoPlayTimer);
            });
            productCarousel.addEventListener('mouseleave', () => {
                startAutoPlay();
            });
        });