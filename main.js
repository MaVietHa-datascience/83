let isBalloonsStarted = false;
// ---- HÀM LẤY THAM SỐ TỪ URL ----
function getUrlParameter(name) {
  const urlParams = new URLSearchParams(window.location.search);

  // Kiểm tra nếu có tham số c (compressed content với pako)
  const compressedContent = urlParams.get("c");
  if (compressedContent) {
    const content = decodeData(compressedContent);
    if (content) {
      // Kiểm tra và trả về giá trị tương ứng
      if (name === "title" && content.title) return content.title;
      if (name === "subtitle" && content.subtitle) return content.subtitle;
      if (name === "instructionText" && content.instructionText) return content.instructionText;
      if (name === "modalTitle" && content.modalTitle) return content.modalTitle;
      if (name === "modalContent" && content.modalContent) return content.modalContent;
      if (name === "image" && content.image) return content.image;
      if (name === "music" && content.music) return content.music;
    }
  }

  // Kiểm tra tham số thông thường trong URL (không mã hóa)
  const regularParam = urlParams.get(name);
  if (regularParam) {
    return regularParam;
  }

  // Không có giá trị mặc định - tất cả phải từ URL
  return null;
}

onload = () => {
    document.body.classList.remove("container");

    // Initialize content from URL params
    initializeContent();

    // Create starry night background
    createStarryNight();

    // Setup music button immediately
    const musicButton = getMusicToggle();
    if (musicButton) {
        console.log('Setting up music button on load');
        musicButton.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            console.log('🎵 Music button clicked!');
            toggleMusic();
        });
    }

    // Add sparkle effect when card appears
    setTimeout(() => {
        createSparkles();
    }, 6000);

    // Show instruction after flowers animation
    setTimeout(() => {
        const instruction = document.querySelector('.instruction');
        if (instruction) {
            instruction.style.opacity = '0';
            instruction.style.display = 'block';
            // Fade in
            setTimeout(() => {
                instruction.style.transition = 'opacity 1s ease-in';
                instruction.style.opacity = '1';
            }, 100);
        }
    }, 5000); // Show after 5 seconds

    // Wait a bit for music to be initialized before trying to play
    setTimeout(() => {
        playMusic();
    }, 300);
};

// Create starry night background
function createStarryNight() {
    const night = document.querySelector('.night');
    if (!night) {
        console.error('Night element not found');
        return;
    }

    // Create regular stars
    const starCount = 200; // Number of stars
    for (let i = 0; i < starCount; i++) {
        const star = document.createElement('div');
        star.className = 'star';

        // Random size
        const size = Math.random();
        if (size < 0.5) {
            star.classList.add('small');
        } else if (size < 0.8) {
            star.classList.add('medium');
        } else {
            star.classList.add('large');
        }

        // Random position
        star.style.left = Math.random() * 100 + '%';
        star.style.top = Math.random() * 100 + '%';

        // Random animation duration and delay
        star.style.animationDuration = (2 + Math.random() * 3) + 's';
        star.style.animationDelay = Math.random() * 3 + 's';

        night.appendChild(star);
    }

}

// Initialize content from URL parameters
function initializeContent() {
    console.log('🎨 Initializing content from URL params...');

    // Default values
    const defaults = {
        title: 'CHÚC MỪNG NGÀY QUỐC TẾ PHỤ NỮ',
        subtitle: '8 THÁNG 3',
        instructionText: 'Chạm vào hoa để xem lời nhắn',
        modalTitle: 'Chúc Mừng Ngày 8/3',
        modalContent: 'Nhân ngày 8/3, chúc Ánh luôn vui vẻ, xinh đẹp, hạnh phúc, gặp nhìu may mắn.<br> Cảm ơn Ánh rất nhiều.',
        music: 'nhac.mp3'
    };

    // Update teacher's day text (header)
    const teachersDayTitle = document.querySelector('.teachers-day-title');
    const teachersDayDate = document.querySelector('.teachers-day-date');

    const title = getUrlParameter('title') || defaults.title;
    const subtitle = getUrlParameter('subtitle') || defaults.subtitle;

    if (teachersDayTitle) {
        teachersDayTitle.textContent = title;
        teachersDayTitle.style.display = title ? 'block' : 'none';
    }

    if (teachersDayDate) {
        teachersDayDate.textContent = subtitle;
        teachersDayDate.style.display = subtitle ? 'block' : 'none';
    }

    // Update instruction text
    const instructionTextElement = document.querySelector('.instruction-text');
    const instructionText = getUrlParameter('instructionText') || defaults.instructionText;

    if (instructionTextElement) {
        instructionTextElement.innerHTML = instructionText + ' <span class="instruction-icon">👆</span>';
    }

    // Update modal content
    const modalTitleElement = document.querySelector('.popup-title');
    const modalMessageElement = document.querySelector('.popup-message');

    const modalTitle = getUrlParameter('modalTitle') || defaults.modalTitle;
    const modalContent = getUrlParameter('modalContent') || defaults.modalContent;

    if (modalTitleElement) {
        modalTitleElement.innerHTML = modalTitle;
    }

    if (modalMessageElement) {
        // Convert \n to <br> for line breaks
        modalMessageElement.innerHTML = modalContent.replace(/\n/g, '<br>');
    }

    // Update image if provided
    const imageUrl = getUrlParameter('image');
    const popupImageContainer = document.querySelector('.popup-image');

    if (imageUrl) {
        const popupImage = document.querySelector('.popup-image img');
        if (popupImage) {
            popupImage.src = imageUrl;
            if (popupImageContainer) popupImageContainer.style.display = 'block';
        }
    } else {
        // Hide image if not provided
        if (popupImageContainer) popupImageContainer.style.display = 'none';
    }

    // Update music source
    const musicUrl = getUrlParameter('music') || defaults.music;
    const bgMusicElement = document.getElementById('bgMusic');

    console.log('🎵 Initializing music...');
    console.log('Music URL:', musicUrl);
    console.log('bgMusic element:', bgMusicElement);

    if (bgMusicElement && musicUrl) {
        bgMusicElement.src = musicUrl;
        bgMusicElement.volume = 0.5;
        bgMusicElement.loop = true;
        console.log('✅ Music source set to:', musicUrl);
        bgMusicElement.load();
        bgMusicElement.preload = 'auto';

        console.log('Music element after setup:', {
            src: bgMusicElement.src,
            volume: bgMusicElement.volume,
            loop: bgMusicElement.loop,
            preload: bgMusicElement.preload
        });
    } else {
        console.error('❌ bgMusic element not found!');
    }

    console.log('✅ Content initialization complete');
}

// Music control
let isPlaying = false;
let musicInitialized = false;
let userInteractionListener = null;

function getBgMusic() {
    return document.getElementById('bgMusic');
}

function getMusicToggle() {
    return document.getElementById('musicToggle');
}

function getMusicIcon() {
    return document.getElementById('musicIcon');
}

function playMusic() {
    const bgMusic = getBgMusic();

    if (!bgMusic) {
        console.error('bgMusic element not found in playMusic()');
        return;
    }

    console.log('playMusic() called, readyState:', bgMusic.readyState, 'src:', bgMusic.src);

    // If no src is set, set default
    if (!bgMusic.src) {
        console.log('No music src found, setting default');
        bgMusic.src = 'nhac.mp3';
        bgMusic.load();
    }

    // Wait for audio to load before playing
    if (bgMusic.readyState >= 2) {
        // Audio is loaded enough to play
        console.log('Audio already loaded, trying to play');
        tryPlayMusic();
    } else {
        // Wait for audio to load
        console.log('Waiting for audio to load...');
        bgMusic.addEventListener('canplay', function() {
            console.log('Audio can play now');
            tryPlayMusic();
        }, { once: true });

        // Add error handler
        bgMusic.addEventListener('error', function(e) {
            console.error('Audio loading error:', e, bgMusic.error);
        }, { once: true });
    }
}

function tryPlayMusic() {
    const bgMusic = getBgMusic();
    const musicToggle = getMusicToggle();
    const musicIcon = getMusicIcon();

    if (!bgMusic || !bgMusic.src) {
        console.error('Music element or source not found');
        return;
    }

    console.log('Attempting to play music:', bgMusic.src);

    // Set volume to reasonable level
    bgMusic.volume = 0.5;

    const playPromise = bgMusic.play();

    if (playPromise !== undefined) {
        playPromise.then(() => {
            console.log('Music playing successfully');
            isPlaying = true;
            musicInitialized = true;
            if (musicToggle) musicToggle.classList.add('playing');
            if (musicIcon) {
                musicIcon.classList.add('playing');
                musicIcon.classList.remove('muted');
            }
        }).catch((error) => {
            // Autoplay was prevented, need user interaction
            console.log('Autoplay prevented, waiting for user interaction:', error);
            isPlaying = false;
            if (musicToggle) musicToggle.classList.remove('playing');
            if (musicIcon) {
                musicIcon.classList.remove('playing');
                musicIcon.classList.add('muted');
            }

            // Remove old listener if exists
            if (userInteractionListener) {
                document.removeEventListener('click', userInteractionListener);
            }

            // Play on first user interaction
            userInteractionListener = function playOnce() {
                console.log('User clicked, trying to play music');
                const bgMusicNow = getBgMusic();
                if (bgMusicNow) {
                    bgMusicNow.play().then(() => {
                        console.log('Music started after user interaction');
                        isPlaying = true;
                        musicInitialized = true;
                        const toggle = getMusicToggle();
                        const icon = getMusicIcon();
                        if (toggle) toggle.classList.add('playing');
                        if (icon) {
                            icon.classList.add('playing');
                            icon.classList.remove('muted');
                        }
                    }).catch(err => {
                        console.error('Failed to play music after user interaction:', err);
                    });
                }
                userInteractionListener = null;
            };

            document.addEventListener('click', userInteractionListener, { once: true });
        });
    }
}

function toggleMusic() {
    const bgMusic = getBgMusic();
    const musicToggle = getMusicToggle();
    const musicIcon = getMusicIcon();

    if (!bgMusic) {
        console.error('Music element not found');
        return;
    }

    console.log('Toggle music - isPlaying:', isPlaying);
    console.log('Audio src:', bgMusic.src);
    console.log('Audio readyState:', bgMusic.readyState);
    console.log('Audio paused:', bgMusic.paused);
    console.log('Audio currentTime:', bgMusic.currentTime);
    console.log('Audio networkState:', bgMusic.networkState);
    console.log('Audio error:', bgMusic.error);

    if (isPlaying) {
        console.log('Pausing music');
        bgMusic.pause();
        isPlaying = false;
        if (musicToggle) musicToggle.classList.remove('playing');
        if (musicIcon) {
            musicIcon.classList.remove('playing');
            musicIcon.classList.add('muted');
        }
    } else {
        console.log('Starting music, attempting play...');

        // If no src, set it now
        if (!bgMusic.src) {
            console.log('No src found, setting default music');
            bgMusic.src = 'nhac.mp3';
            bgMusic.volume = 0.5;
            bgMusic.loop = true;
            bgMusic.load();

            // Wait for load before playing
            setTimeout(() => {
                console.log('Trying to play after load delay');
                attemptPlay();
            }, 500);
        } else {
            attemptPlay();
        }

        function attemptPlay() {
            console.log('attemptPlay called - readyState:', bgMusic.readyState);

            // Check if audio can play
            if (bgMusic.readyState < 2) {
                console.log('Audio not ready yet, waiting for canplay event...');
                bgMusic.addEventListener('canplay', function onCanPlay() {
                    console.log('canplay event fired, now trying to play');
                    actuallyPlay();
                }, { once: true });
                return;
            }

            actuallyPlay();
        }

        function actuallyPlay() {
            console.log('actuallyPlay called');
            const playPromise = bgMusic.play();

            if (playPromise !== undefined) {
                playPromise.then(() => {
                    console.log('✅ Music started successfully!');
                    isPlaying = true;
                    musicInitialized = true;
                    if (musicToggle) musicToggle.classList.add('playing');
                    if (musicIcon) {
                        musicIcon.classList.add('playing');
                        musicIcon.classList.remove('muted');
                    }
                }).catch(err => {
                    console.error('❌ Failed to play music:', err);
                    console.error('Error name:', err.name);
                    console.error('Error message:', err.message);
                    console.error('Error stack:', err.stack);
                    isPlaying = false;
                    if (musicToggle) musicToggle.classList.remove('playing');
                    if (musicIcon) {
                        musicIcon.classList.remove('playing');
                        musicIcon.classList.add('muted');
                    }
                });
            } else {
                console.error('Play promise is undefined');
            }
        }
    }
}

// Create sparkle particles around the card
function createSparkles() {
    const sparkleCount = 20;
    const container = document.querySelector('.valentine-container');

    for (let i = 0; i < sparkleCount; i++) {
        setTimeout(() => {
            const sparkle = document.createElement('div');
            sparkle.className = 'sparkle';
            sparkle.style.cssText = `
                position: absolute;
                width: 4px;
                height: 4px;
                background: #ffd700;
                border-radius: 50%;
                box-shadow: 0 0 10px #ffd700;
                pointer-events: none;
                left: 50%;
                top: 50%;
                animation: sparkle-burst 1s ease-out forwards;
                --angle: ${(360 / sparkleCount) * i}deg;
            `;
            container.appendChild(sparkle);

            setTimeout(() => sparkle.remove(), 1000);
        }, i * 30);
    }
}

// Modal functions
function openModal() {
    const modal = document.getElementById('wishModal');
    modal.classList.add('show');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    const modal = document.getElementById('wishModal');
    modal.classList.remove('show');
    document.body.style.overflow = 'auto';
}

// Close modal when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById('wishModal');
    if (event.target === modal) {
        closeModal();
    }
}

// Add sparkle animation to CSS dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes sparkle-burst {
        0% {
            transform: translate(-50%, -50%) rotate(var(--angle)) translateX(0) scale(1);
            opacity: 1;
        }
        100% {
            transform: translate(-50%, -50%) rotate(var(--angle)) translateX(150px) scale(0);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Store typing timeout to clear it when needed
let typingTimeout = null;
let typingIntervals = [];

// Popup functions for flower click
function openPopup() {
    const popup = document.getElementById('flowerPopup');
    const messageElement = document.querySelector('.popup-message');
    const titleElement = document.querySelector('.popup-title');

    // 1. Kích hoạt ảnh bay ngay khi mở popup lần đầu
    if (!isBalloonsStarted) {
        createBalloons(); 
        isBalloonsStarted = true;
    }

    // Ẩn hướng dẫn
    const instruction = document.querySelector('.instruction');
    if (instruction) {
        instruction.style.display = 'none';
    }

    // 2. Xử lý nhạc (giữ nguyên logic của bạn)
    if (!musicInitialized || !isPlaying) {
        const bgMusic = getBgMusic();
        if (bgMusic && bgMusic.src) {
            bgMusic.play().then(() => {
                isPlaying = true;
                musicInitialized = true;
                const toggle = getMusicToggle();
                const icon = getMusicIcon();
                if (toggle) toggle.classList.add('playing');
                if (icon) {
                    icon.classList.add('playing');
                    icon.classList.remove('muted');
                }
            }).catch(err => console.log('Music play blocked:', err));
        }
    }

    popup.classList.add('active');
    document.body.style.overflow = 'hidden';

    // 3. Hiệu ứng đánh chữ xử lý được thẻ <br> để xuống dòng
    if (messageElement) {
        // Lấy nội dung gốc (đã chứa <br> từ hàm initializeContent)
        const fullHTML = messageElement.getAttribute('data-full-text') || messageElement.innerHTML;
        
        // Reset trạng thái
        if (typingTimeout) clearTimeout(typingTimeout);
        typingIntervals.forEach(timeout => clearTimeout(timeout));
        typingIntervals = [];

        messageElement.innerHTML = '';
        messageElement.style.opacity = '0';
        messageElement.classList.remove('typing-done');

        // Reset tiêu đề
        if (titleElement) {
            titleElement.style.animation = 'none';
            void titleElement.offsetWidth;
            titleElement.style.animation = '';
        }

        setTimeout(() => {
            messageElement.style.opacity = '1';
            let i = 0;
            let currentHTML = "";

            function type() {
                if (i < fullHTML.length) {
                    // Kiểm tra nếu gặp thẻ <br> thì chèn cả cụm để xuống dòng ngay
                    if (fullHTML.substring(i, i + 4) === "<br>") {
                        currentHTML += "<br>";
                        i += 4;
                    } else {
                        currentHTML += fullHTML[i];
                        i++;
                    }
                    messageElement.innerHTML = currentHTML;
                    const timeout = setTimeout(type, 35);
                    typingIntervals.push(timeout);
                } else {
                    messageElement.classList.add('typing-done');
                }
            }
            typingTimeout = setTimeout(type, 800);
        }, 50);
    }
}

function closePopup() {
    const popup = document.getElementById('flowerPopup');
    const messageElement = document.querySelector('.popup-message');

    // Clear any running typing animation
    if (typingTimeout) {
        clearTimeout(typingTimeout);
        typingTimeout = null;
    }
    typingIntervals.forEach(timeout => clearTimeout(timeout));
    typingIntervals = [];

    // Reset message element state
    if (messageElement) {
        messageElement.classList.remove('typing-done');
        // Reset to original text for next open
        const originalText = messageElement.getAttribute('data-original-text');
        if (originalText) {
            messageElement.textContent = originalText;
        }
        messageElement.style.opacity = '0';
    }

    popup.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Add click event to all flowers after animation completes
setTimeout(() => {
    const flowers = document.querySelectorAll('.flower');
    const flowerWrappers = document.querySelectorAll('.flower-wrapper');

    // Add click event to individual flowers
    flowers.forEach(flower => {
        flower.style.cursor = 'pointer';
        flower.addEventListener('click', openPopup);
    });

    // Add click event to flower wrappers (bouquets)
    flowerWrappers.forEach(wrapper => {
        wrapper.style.cursor = 'pointer';
        wrapper.addEventListener('click', openPopup);
    });
}, 4500); // Wait for flowers animation to complete

// Close popup when clicking outside the modal
window.addEventListener('click', function(event) {
    const popup = document.getElementById('flowerPopup');
    if (event.target === popup) {
        closePopup();
    }
});

// Thêm logic này vào đầu file main.js
document.addEventListener('DOMContentLoaded', () => {
    const intro = document.getElementById('intro-screen');
    
    // 1. CLICK INTRO ĐỂ HIỆN HOA
    intro.addEventListener('click', () => {
        
        intro.style.opacity = '0';
        setTimeout(() => {
            intro.style.display = 'none';
            // Gọi hàm bắt đầu animation hoa của bạn ở đây nếu cần
            // Thông thường CSS animation hoa sẽ tự chạy khi load
        }, 800);
    });
});

// 2. SỬA HÀM closePopup ĐỂ GỌI HIỆU ỨNG ẢNH BAY
// Tìm hàm closePopup hiện tại trong file của bạn và thêm gọi hàm createBalloons()
function closePopup() {
    const popup = document.getElementById('flowerPopup');
    if (!popup.classList.contains('active')) return;
    
    popup.classList.remove('active');
    
    // Gọi hiệu ứng ảnh bay khi đóng thiệp
    createBalloons();
}

// 3. HÀM TẠO 10 ẢNH BAY LÊN
// ... giữ nguyên logic click Intro ...

// Cập nhật hàm tạo bóng bay
function createBalloons() {
    const container = document.getElementById('balloon-container');
    const imageSources = [
        'anh1.jpg', 'anh2.jpg', 'anh3.jpg', 'anh4.jpg', 'anh5.jpg',
        'anh6.jpg', 'anh7.jpg', 'anh8.jpg', 'anh9.jpg', 'anh10.jpg'
    ];

    container.innerHTML = ''; // Xóa sạch để tạo mới

    imageSources.forEach((src) => {
        const img = document.createElement('img');
        img.src = src;
        img.className = 'floating-img';

        // TÍNH TOÁN VỊ TRÍ NGẪU NHIÊN:
        // Lấy từ 5% đến 85% chiều rộng màn hình để ảnh không bị "dính" vào mép phải
        const randomLeft = Math.floor(Math.random() * 80) + 5; 
        img.style.left = randomLeft + 'vw';

        // Tốc độ bay ngẫu nhiên (từ 6s đến 12s) để các ảnh không bay đều nhau
        const duration = (Math.random() * 6 + 6) + 's';
        img.style.animationDuration = duration;

        // ĐỘ TRỄ NGẪU NHIÊN: Rất quan trọng để ảnh lặp lại đuổi nhau
        // Giúp các tấm ảnh xuất hiện rải rác trong vòng 10 giây đầu tiên
        img.style.animationDelay = (Math.random() * 10) + 's';

        container.appendChild(img);
    });
}