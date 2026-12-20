# Getting Closer · Emotion Claw Machine

Trò chơi tiếng Việt để nhận diện cảm xúc và thực hành EQ trong môi trường công sở. Gắp thẻ hằng ngày, thử hai cách thực hành trên mỗi thẻ, vào vai sáu tình huống Roleplay và đánh thức tám người bạn ở Góc bàn.

## Chạy trên máy

Từ thư mục repo, chạy lệnh dưới đây và mở [http://localhost:8000](http://localhost:8000). Website dùng HTML, CSS và JavaScript, có thể phục vụ bằng bất kỳ máy chủ tệp tĩnh nào.

```sh
python -m http.server 8000
```

Cảm xúc, ghi chú và tiến độ nằm trong bộ nhớ trình duyệt.

## Các phần chính

| Phần | Tệp |
| --- | --- |
| Máy gắp và trang chủ | `arcade.js`, `claw.js` |
| Roleplay, màn chọn vai và phần chơi | `lobby.js`, `scene.js` |
| Góc bàn 3D | `desk.js`, `desk3d.js` |
| Bộ thẻ và hành trình | `app.js`, `cards.js`, `assets/cards/` |
| Video mở đầu | `intro.js`, `video/`, `assets/intro-*.mp4` |

Video chỉ tự chạy ở lần vào đầu tiên. Muốn xem lại, mở Cách chơi rồi chọn Xem lại video. Cách dựng lại video nằm ở đầu tệp `video/build.py`.

## Công cụ bên ngoài

- [three.js](https://threejs.org) (MIT), bản rút gọn nằm ở `vendor/three-desk.min.js`, dựng Góc bàn.
- [HyperFrames](https://github.com/heygen-com/hyperframes) (Apache-2.0) và [GSAP](https://gsap.com), dựng video. Hiệu ứng âm thanh trong video lấy từ Pixabay, đi kèm HyperFrames.
