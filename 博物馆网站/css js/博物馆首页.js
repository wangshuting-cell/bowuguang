// 1. 先定义馆藏数据（必须在使用前定义！）
const relics = [
    {
        img: "img/馆藏.PNG",
        title: "青花黄釉葫芦瓶",
        desc: "清康熙青花黄釉葫芦瓶，瓶高18.5厘米，口径2.2厘米，腹围26厘米，足径4.4厘米，双葫芦形：敞口，细长颈部，下部瓶形方；下腹似扁圆形，口部外划为双节口；口沿涂，钴兰三角形锦地开光；之下依次是蕉叶纹、覆莲瓣、锦地梅花三开光，菱格锦地折枝花卉开光边饰。葫芦瓶是中国古代陶瓷器传统器型，因其谐音“福禄”，故广受欢迎。"
    },
    {
        img: "img/relic2.PNG",
        title: "青铜方鼎",
        desc: "西周时期青铜礼器，高35厘米，口径28厘米，器身饰兽面纹，双耳高耸，四柱足粗壮，造型庄重威严，是商周青铜文化的典型代表，具有极高的历史与艺术价值。"
    },
    {
        img: "img/relic3.PNG",
        title: "粉彩花鸟纹盘",
        desc: "清乾隆年间粉彩瓷器，口径22厘米，底径14厘米，盘心绘花鸟图，色彩艳丽，笔触细腻，胎质洁白细腻，是清代粉彩瓷中的精品，体现了当时高超的制瓷工艺。"
    },
    {
        img: "img/relic4.PNG",
        title: "宋代影青釉瓷枕",
        desc: "宋代影青瓷枕，长28厘米，宽16厘米，高10厘米，胎质轻薄，釉色莹润如青白玉，枕面饰缠枝莲纹，造型简洁雅致，是宋代文人生活器具的代表之一。"
    }
];

// 2. 所有轮播逻辑合并到一个DOMContentLoaded（避免冲突）
document.addEventListener('DOMContentLoaded', function() {
    // ====================== 虚拟展览轮播 ======================
    const virtualCarousel = document.querySelector('.virtual-carousel');
    const virtualList = document.querySelector('.virtual-list');
    const virtualItems = document.querySelectorAll('.virtual-item');
    const virtualIndicators = document.querySelector('.virtual-indicators');
    const virtualItemCount = virtualItems.length;
    let virtualCurrentIndex = 0;
    const autoPlayInterval = 3000;
    let autoPlayTimer = null;

    // 生成虚拟展览小圆点
    for (let i = 0; i < virtualItemCount; i++) {
        const dot = document.createElement('span');
        dot.className = i === 0 ? 'virtual-dot active' : 'virtual-dot';
        dot.dataset.index = i;
        virtualIndicators.appendChild(dot);
    }
    const virtualDots = document.querySelectorAll('.virtual-dot');

    // 创建虚拟展览左右箭头
    const virtualLeftArrow = document.createElement('button');
    virtualLeftArrow.className = 'virtual-arrow left';
    virtualLeftArrow.textContent = '<';
    virtualCarousel.appendChild(virtualLeftArrow);

    const virtualRightArrow = document.createElement('button');
    virtualRightArrow.className = 'virtual-arrow right';
    virtualRightArrow.textContent = '>';
    virtualCarousel.appendChild(virtualRightArrow);

    // 虚拟展览轮播更新函数（补全之前缺失的逻辑）
    function updateVirtualCarousel() {
        const offset = -virtualCurrentIndex * 100;
        virtualList.style.transform = `translateX(${offset}%)`;
        // 更新小圆点激活状态
        virtualDots.forEach((dot, index) => {
            dot.classList.toggle('active', index === virtualCurrentIndex);
        });
    }

    // 虚拟展览左箭头点击
    virtualLeftArrow.addEventListener('click', function() {
        virtualCurrentIndex = (virtualCurrentIndex - 1 + virtualItemCount) % virtualItemCount;
        updateVirtualCarousel();
        restartAutoPlay();
    });

    // 虚拟展览右箭头点击
    virtualRightArrow.addEventListener('click', function() {
        virtualCurrentIndex = (virtualCurrentIndex + 1) % virtualItemCount;
        updateVirtualCarousel();
        restartAutoPlay();
    });

    // 虚拟展览小圆点点击
    virtualDots.forEach(dot => {
        dot.addEventListener('click', function() {
            virtualCurrentIndex = parseInt(this.dataset.index);
            updateVirtualCarousel();
            restartAutoPlay();
        });
    });

    // 虚拟展览自动播放
    function startAutoPlay() {
        autoPlayTimer = setInterval(function() {
            virtualCurrentIndex = (virtualCurrentIndex + 1) % virtualItemCount;
            updateVirtualCarousel();
        }, autoPlayInterval);
    }

    // 停止自动播放
    function stopAutoPlay() {
        clearInterval(autoPlayTimer);
    }

    // 重启自动播放
    function restartAutoPlay() {
        stopAutoPlay();
        startAutoPlay();
    }

    // 虚拟展览鼠标悬停暂停/恢复
    virtualCarousel.addEventListener('mouseenter', stopAutoPlay);
    virtualCarousel.addEventListener('mouseleave', startAutoPlay);

    // 启动虚拟展览自动播放
    startAutoPlay();

    // ====================== 馆藏轮播 ======================
    // 获取馆藏轮播元素
    const carouselImage = document.querySelector('.carousel-image img');
    const collectionTitle = document.querySelector('.collection-title');
    const collectionDesc = document.querySelector('.collection-description');
    const relicLeftArrow = document.querySelector('.carousel-arrow.left');
    const relicRightArrow = document.querySelector('.carousel-arrow.right');
    const relicDots = document.querySelectorAll('.carousel-dots .dot');
    let relicCurrentIndex = 1; // 对应HTML中第二个圆点active

    // 馆藏轮播更新函数
    function updateRelicCarousel(index) {
        // 防止索引越界
        if (!relics[index]) return;
        // 更新图片、标题、描述
        carouselImage.src = relics[index].img;
        carouselImage.alt = relics[index].title;
        collectionTitle.textContent = relics[index].title;
        collectionDesc.textContent = relics[index].desc;
        // 更新小圆点
        relicDots.forEach((dot, i) => {
            dot.classList.toggle('active', i === index);
        });
    }

    // 馆藏左箭头点击
    relicLeftArrow.addEventListener('click', function() {
        relicCurrentIndex = (relicCurrentIndex - 1 + relics.length) % relics.length;
        updateRelicCarousel(relicCurrentIndex);
    });

    // 馆藏右箭头点击
    relicRightArrow.addEventListener('click', function() {
        relicCurrentIndex = (relicCurrentIndex + 1) % relics.length;
        updateRelicCarousel(relicCurrentIndex);
    });

    // 馆藏小圆点点击
    relicDots.forEach((dot, index) => {
        dot.addEventListener('click', function() {
            relicCurrentIndex = index;
            updateRelicCarousel(relicCurrentIndex);
        });
    });

    // 馆藏自动轮播
    setInterval(() => {
        relicCurrentIndex = (relicCurrentIndex + 1) % relics.length;
        updateRelicCarousel(relicCurrentIndex);
    }, 3000);

    // 初始化馆藏轮播
    updateRelicCarousel(relicCurrentIndex);
});

  