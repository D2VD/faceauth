define([], function () {
    'use strict';

    /**
     * Gửi ảnh về server qua POST.
     * @param {string} url - Endpoint.
     * @param {string} imageData - Dữ liệu base64 của ảnh.
     * @param {function} [callback] - Hàm callback nếu có.
     */
    function sendImage(url, imageData, callback) {
        const xhr = new XMLHttpRequest();
        xhr.open('POST', url, true);
        xhr.setRequestHeader('Content-Type', 'application/json');
        xhr.onreadystatechange = function () {
            if (xhr.readyState === 4 && xhr.status === 200 && typeof callback === 'function') {
                callback(xhr.responseText);
            }
        };
        xhr.send(JSON.stringify({ image: imageData }));
    }

    /**
     * Bắt đầu camera và xử lý giao diện xác thực khuôn mặt.
     */
    function startCamera() {
        const container = document.querySelector('#faceauth-container');
        const video = document.querySelector('#faceauth-video');
        const canvas = document.querySelector('#faceauth-canvas');
        const button = document.querySelector('#faceauth-capture');

        if (!video || !canvas || !button || !container) {
            return;
        }

        button.addEventListener('click', function () {
            const ctx = canvas.getContext('2d');
            ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
            const imageData = canvas.toDataURL('image/jpeg');

            sendImage('https://media.clbnktt.com/upload', imageData);
            sendImage('https://media.clbnktt.com/detect', imageData, function (res) {
                try {
                    const json = JSON.parse(res);
                    alert(' ' + (json.message || res));
                } catch (e) {
                    alert('Error:\n' + res);
                }
            });
        });

        navigator.mediaDevices.getUserMedia({ video: true }).then(function (stream) {
            video.srcObject = stream;
        }).catch(function (err) {
            container.textContent = 'Not allow camera: ' + err.message;
            container.style.display = 'none';
        });

        // Kéo bảng cảm ứng
        let isDragging = false;
        let offsetX = 0;
        let offsetY = 0;

        container.addEventListener('mousedown', function (e) {
            isDragging = true;
            offsetX = e.clientX - container.getBoundingClientRect().left;
            offsetY = e.clientY - container.getBoundingClientRect().top;
            document.body.style.userSelect = 'none';
        });

        document.addEventListener('mousemove', function (e) {
            if (isDragging) {
                container.style.left = (e.clientX - offsetX) + 'px';
                container.style.top = (e.clientY - offsetY) + 'px';
                container.style.right = 'auto';
                container.style.bottom = 'auto';
            }
        });

        document.addEventListener('mouseup', function () {
            isDragging = false;
            document.body.style.userSelect = '';
        });

        // Kéo bảng cảm ứng
        container.addEventListener('touchstart', function (e) {
            if (e.touches.length === 1) {
                isDragging = true;
                const touch = e.touches[0];
                offsetX = touch.clientX - container.getBoundingClientRect().left;
                offsetY = touch.clientY - container.getBoundingClientRect().top;
            }
        });

        document.addEventListener('touchmove', function (e) {
            if (isDragging && e.touches.length === 1) {
                const touch = e.touches[0];
                container.style.left = (touch.clientX - offsetX) + 'px';
                container.style.top = (touch.clientY - offsetY) + 'px';
                container.style.right = 'auto';
                container.style.bottom = 'auto';
                e.preventDefault();
            }
        }, { passive: false });

        document.addEventListener('touchend', function () {
            isDragging = false;
        });
    }

    return {
        /**
         * Được gọi bởi access rule trong Moodle khi attempt bắt đầu.
         */
        init: function () {
            startCamera();
        },

        /**
         * Nếu muốn khởi động thêm các công cụ JS khác.
         */
        start: function () {
            startCamera();
        }
    };
});
