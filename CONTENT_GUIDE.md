# Content Guide

## Đăng News
1. Tạo file mới trong `news/` theo mẫu `YYYY-MM-DD-slug.html`.
2. Mở `data/news.json` và thêm object mới lên đầu danh sách:
```json
{
  "title": "Tiêu đề",
  "date": "YYYY-MM-DD",
  "excerpt": "Mô tả ngắn",
  "url": "news/YYYY-MM-DD-slug.html"
}
```

## Đăng Blog
1. Tạo file mới trong `blogs/`.
2. Thêm object vào `data/blogs.json` theo cấu trúc giống news.
